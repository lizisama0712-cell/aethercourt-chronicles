"""重现 5 个 CC0 服饰网格。只使用本地 NumPy 数组，不导入第三方引擎。"""
from argparse import ArgumentParser
from hashlib import sha256
from io import StringIO
import json
from pathlib import Path
import shutil

import numpy as np

ROOT = Path(__file__).resolve().parent
MANIFEST = json.loads((ROOT / "sources.json").read_text(encoding="utf-8"))
TARGETS = ("macrodetails/caucasian-female-young",
           "macrodetails/universal-female-young-averagemuscle-averageweight")


def verify_file(file, expected):
    if sha256(file.read_bytes()).hexdigest() != expected:
        raise ValueError(f"文件与锁定的 GitHub 版本不符 {file}")


def pack_inputs(assets, directory):
    """从完整资产库筛选基准身形及两组形态差，避免打包整套形态数据。"""
    for path, expected in MANIFEST["upstream_sha256"].items():
        verify_file(assets / path, expected)
    directory.mkdir(parents=True, exist_ok=True)
    with np.load(assets / "core.npz", allow_pickle=False) as data:
        arrays = {"base_v": data["base_v"], "body_src": data["body_src"]}
    with np.load(assets / "targets.npz", allow_pickle=False) as data:
        for name in TARGETS:
            for suffix in (".i", ".d"):
                key = name + suffix
                arrays[key] = data[key]
    np.savez_compressed(directory / "reference.npz", **arrays)
    for n in MANIFEST["items"]:
        shutil.copyfile(assets / "parts" / f"{n}.npz", directory / f"{n}.npz")


def body_template(directory):
    with np.load(directory / "reference.npz", allow_pickle=False) as data:
        body = data["base_v"].astype(np.float64)
        for name in TARGETS:
            body[data[name + ".i"]] += data[name + ".d"].reshape(-1, 3)
        return body, float(body[data["body_src"], 1].min())


def convert(directory, name, info, body, ground):
    """按对应体表三角形重心插值，按局部量尺补偿法向偏移。"""
    path = directory / f"{name}.npz"
    verify_file(path, MANIFEST["upstream_sha256"]["parts/" + path.name])
    with np.load(path, allow_pickle=False) as data:
        refs = data["ref"].astype(int)
        weights = data["w"].astype(np.float64)
        offset = data["off"].astype(np.float64)
        for axis in np.flatnonzero(data["has_scale"]):
            lo, hi, width = data["scale"][axis]
            if width > 0:
                offset[:, axis] *= abs(body[int(hi), axis] - body[int(lo), axis]) / width
        fitted = np.einsum("ijk,ij->ik", body[refs], weights) + offset
        pos = (fitted[data["src"]] - [0., ground, 0.]) * .1
        uv = data["uv"].astype(np.float64)
        faces = data["tris"].astype(int)

    if (not np.isfinite(pos).all() or len(pos) != len(uv) or len(pos) != info["vertices"]
            or len(faces) != info["triangles"] or faces.min() < 0 or faces.max() >= len(pos)):
        raise ValueError(f"坐标或索引异常 {name}")

    out = StringIO()
    out.write("# CC0-1.0, made from MakeHuman Community data and Heaven3D asset package\n")
    out.write("# Source " + info["github"] + "\n")
    out.write("# Fitted to MakeHuman default adult female proportions. "
              "Metres. +Y up, +Z front. No rig or textures.\n")
    out.write("o " + name + "\n")
    np.savetxt(out, pos, fmt="v %.7f %.7f %.7f")
    np.savetxt(out, uv, fmt="vt %.6f %.6f")
    out.write("s 1\n")
    np.savetxt(out, (faces + 1).repeat(2, axis=1), fmt="f %d/%d %d/%d %d/%d")
    return out.getvalue()


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--assets", type=Path, help="锁定版本的 packages/mh_characters/assets 目录")
    parser.add_argument("--inputs", type=Path, help="精简输入目录；与 --assets 配合使用时写入该处")
    parser.add_argument("--out", type=Path, help="额外输出 OBJ 到指定目录，默认仅做离线校验")
    opts = parser.parse_args()
    if opts.assets and not opts.inputs:
        parser.error("重建精简输入需指定 --inputs 输出目录")
    directory = opts.inputs or ROOT / "inputs"
    if opts.assets:
        pack_inputs(opts.assets, directory)
    if opts.out:
        opts.out.mkdir(parents=True, exist_ok=True)
    body, ground = body_template(directory)
    for name, info in MANIFEST["items"].items():
        text = convert(directory, name, info, body, ground)
        digest = sha256(text.encode("ascii")).hexdigest()
        if digest != info["obj_lf_sha256"]:
            raise ValueError(f"拟合结果与基准不符 {name}")
        if opts.out:
            (opts.out / f"{name}.obj").write_text(text, encoding="ascii", newline="\n")
        elif (ROOT / f"{name}.obj").read_text(encoding="ascii") != text:
            raise ValueError(f"交付 OBJ 内容不符 {name}")
        print(name, info["vertices"], info["triangles"], "OK")


if __name__ == "__main__":
    main()

