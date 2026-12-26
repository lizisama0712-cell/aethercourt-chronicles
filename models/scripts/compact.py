"""只处理本生成器输出的 GLB。保留位置与形态键精度，量化顶点属性并合并重复动画。"""
import json
import struct

import numpy as np


def aligned(b, fill=b"\x00"):
    return b + fill * (-len(b) % 4)


def optimize(path):
    original = path.read_bytes()
    length = struct.unpack_from("<I", original, 12)[0]
    doc = json.loads(original[20:20 + length])
    binary = original[28 + length:]
    views = doc["bufferViews"]
    accessors = doc["accessors"]
    compressed = {}
    for mat in doc.get("materials", ()):
        if mat["name"] == "FaceIris":
            mat["alphaMode"] = "MASK"
            mat["alphaCutoff"] = .45
        elif mat["name"] in ("FaceEyeline", "FaceEyelash", "FaceBrow", "FaceHighlight"):
            mat["alphaMode"] = "BLEND"

    def data(vi):
        desc = views[vi]
        start = desc.get("byteOffset", 0)
        return binary[start:start + desc["byteLength"]]

    def floats(ai):
        desc = accessors[ai]
        return np.frombuffer(data(desc["bufferView"]), dtype="<f4").reshape((desc["count"], -1))

    # 只删除与骨骼初始变换完全等价的轨道。独立动作切换仍可回归绑定姿势。
    for animation in doc["animations"]:
        channels = []
        samplers = []
        for channel in animation["channels"]:
            target = channel["target"]
            samp = animation["samplers"][channel["sampler"]]
            value = floats(samp["output"])
            pose = doc["nodes"][target["node"]]
            kind = target["path"]
            default = {
                "rotation": [0, 0, 0, 1], "translation": [0, 0, 0], "scale": [1, 1, 1],
            }[kind]
            rest = np.asarray(pose.get(kind, default))
            diff = np.max(np.abs(value - rest))
            if kind == "rotation":
                diff = min(diff, np.max(np.abs(value + rest)))
            if diff < .000008:
                continue
            channel["sampler"] = len(samplers)
            samplers.append(samp)
            channels.append(channel)
        animation["channels"] = channels
        animation["samplers"] = samplers

    def pack(ai, keyword):
        desc = accessors[ai]
        vi = desc["bufferView"]
        if desc["componentType"] != 5126:
            return
        assert desc.get("byteOffset", 0) == 0
        arr = floats(ai)
        if keyword == "NORMAL":
            q = np.rint(np.clip(arr, -1, 1) * 127).astype("i1")
            desc["componentType"] = 5120
        else:
            q = np.rint(np.clip(arr, 0, 1) * 255).astype("i4")
            if keyword == "WEIGHTS_0":
                # 最大权重承担舍入余数，四个分量的和严格保持为一。
                q[np.arange(len(arr)), np.argmax(q, axis=1)] += 255 - q.sum(axis=1)
            q = q.astype("u1")
            desc["componentType"] = 5121
        if q.shape[1] == 3:
            q = np.pad(q, [(0, 0), (0, 1)], constant_values=0)
        desc["normalized"] = True
        desc.pop("min", None)
        desc.pop("max", None)
        views[vi]["byteStride"] = 4
        compressed[vi] = q.tobytes()

    used = set()
    refs = []

    def remember(container, key):
        if key in container:
            used.add(container[key])
            refs.append((container, key))

    for mesh in doc["meshes"]:
        for p in mesh["primitives"]:
            remember(p, "indices")
            for key, ai in p["attributes"].items():
                remember(p["attributes"], key)
                if key in ("NORMAL", "COLOR_0", "WEIGHTS_0"):
                    pack(ai, key)
            for target in p.get("targets", []):
                for key in target:
                    remember(target, key)
    for skin in doc["skins"]:
        remember(skin, "inverseBindMatrices")
    for anim in doc["animations"]:
        for samp in anim["samplers"]:
            remember(samp, "input")
            remember(samp, "output")

    for key in ("extensionsUsed", "extensionsRequired"):
        if "KHR_mesh_quantization" not in doc.setdefault(key, []):
            doc[key].append("KHR_mesh_quantization")
    stream = bytearray()
    fresh = []
    lookup = {}
    new_views = []
    mapped = {}

    def rebase(desc):
        if "bufferView" not in desc:
            return
        vi = desc["bufferView"]
        payload = compressed[vi] if vi in compressed else data(vi)
        spec = dict(views[vi])
        spec.pop("byteOffset", None)
        spec["byteLength"] = len(payload)
        key = (payload, tuple(sorted(spec.items())))
        if key not in lookup:
            spec["byteOffset"] = len(stream)
            lookup[key] = len(new_views)
            new_views.append(spec)
            stream.extend(aligned(payload))
        desc["bufferView"] = lookup[key]

    for j in sorted(used):
        item = accessors[j]
        rebase(item)
        if "sparse" in item:
            rebase(item["sparse"]["indices"])
            rebase(item["sparse"]["values"])
        mapped[j] = len(fresh)
        fresh.append(item)
    for ref, key in refs:
        ref[key] = mapped[ref[key]]
    for image in doc.get("images", ()):
        if "bufferView" not in image:
            raise RuntimeError("材质贴图必须随 GLB 内嵌")
        rebase(image)
    doc["accessors"] = fresh
    doc["bufferViews"] = new_views
    doc["buffers"][0]["byteLength"] = len(stream)
    packed = aligned(json.dumps(doc, separators=(",", ":"), ensure_ascii=False).encode("utf8"), b" ")
    path.write_bytes(
        struct.pack("<4sIII4s", b"glTF", 2, 28 + len(packed) + len(stream), len(packed), b"JSON")
        + packed + struct.pack("<I4s", len(stream), b"BIN\x00") + stream
    )
    print(f"GLB 精简 {len(original):,} → {path.stat().st_size:,} 字节")
