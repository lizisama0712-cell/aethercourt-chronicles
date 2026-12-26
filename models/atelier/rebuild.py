"""用 Python 校验 CC0 原件，或在 Blender 4.5 后台重建八位角色。"""
from hashlib import sha1, sha256
import json
from pathlib import Path
import runpy
import struct
import sys


HERE = Path(__file__).resolve().parent
MODEL = HERE / "HairSample_Female.vrm"
COMMIT = "e16eb187100149a315ad92c3c9968f1d5baa6c7d"
BLOB = "0e5235f9a7972fbcbceb74960479b208c27a8707"
SHA256 = "adfd242317aaabc773f31f7fff7b013979fbb5baa47e97427a78913d9cb4e979"
ROOT = "https://github.com/madjin/vrm-samples/blob/" + COMMIT
LICENSE = ("https://vroid.pixiv.help/hc/en-us/articles/"
           "4402614652569-Do-VRoid-Studio-s-sample-models-come-with-conditions-of-use")


def verify():
    """每组 primitive 共享同一个位置数组，按访问器索引去重后计数。"""
    raw = MODEL.read_bytes()
    digest = sha256(raw).hexdigest()
    blob = sha1(b"blob " + str(len(raw)).encode() + b"\0" + raw).hexdigest()
    if digest != SHA256 or blob != BLOB:
        raise ValueError("VRM 原件与固定提交中的文件不同")
    magic, version, total, size, kind = struct.unpack_from("<4sIII4s", raw)
    if (magic, version, total, kind) != (b"glTF", 2, len(raw), b"JSON"):
        raise ValueError("VRM 文件头与预期不同")
    doc = json.loads(raw[20:20 + size].decode("utf-8"))
    vrm = doc["extensions"]["VRM"]
    meta = vrm["meta"]
    if (meta["title"], meta["licenseName"], meta["allowedUserName"],
            meta["commercialUssageName"]) != ("HairSample_Female", "CC0", "Everyone", "Allow"):
        raise ValueError("请重新核对样本名称与许可")
    geometry = []
    for mesh in doc["meshes"]:
        parts = mesh["primitives"]
        indices = {part["attributes"]["POSITION"] for part in parts}
        geometry.append({
            "name": mesh["name"],
            "primitives": len(parts),
            "vertices": sum(doc["accessors"][idx]["count"] for idx in indices),
            "triangles": sum(doc["accessors"][part["indices"]]["count"] for part in parts) // 3,
            "morphTargets": len(parts[0].get("targets", ())),
        })
    return {
        "file": MODEL.name,
        "source": ROOT + "/vroid/beta/" + MODEL.name,
        "commit": COMMIT,
        "gitBlob": blob,
        "bytes": len(raw),
        "sha256": digest,
        "license": "CC0-1.0",
        "licenseSource": LICENSE,
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "vrmVersion": vrm["specVersion"],
        "meta": meta,
        "humanoidBones": len(vrm["humanoid"]["humanBones"]),
        "images": len(doc["images"]),
        "vertices": sum(mesh["vertices"] for mesh in geometry),
        "triangles": sum(mesh["triangles"] for mesh in geometry),
        "meshes": geometry,
        "materials": [material["name"] for material in doc["materials"]],
    }


def main():
    summary = verify()
    print("原件校验通过", summary["file"], summary["license"], summary["sha256"])
    if "--write-summary" in sys.argv:
        target = HERE / (MODEL.name + ".summary.json")
        target.write_text(json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        return
    if "--check-only" in sys.argv or "bpy" not in sys.modules:
        return
    sys.dont_write_bytecode = True
    runpy.run_path(str(HERE.parent / "scripts" / "generate.py"), run_name="__main__")


if __name__ == "__main__":
    main()
