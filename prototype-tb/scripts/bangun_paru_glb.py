"""Bangun public/3d/paru.glb dari model organ acuan HuBMAP (pria, v1.4, CC BY 4.0).

Pakai: python scripts/bangun_paru_glb.py <folder_masukan> [keluaran.glb]
Folder masukan berisi empat berkas dari
https://cdn.humanatlas.io/digital-objects/ref-organ/<organ>-male/v1.4/assets/ :
  3d-vh-m-lung.glb, 3d-vh-m-trachea.glb, 3d-vh-m-main-bronchus.glb, 3d-vh-m-blood-vasculature.glb

Langkah: gabung segmen menjadi 5 lobus, haluskan (Loop 1x, normal dari Loop 2x), panggang
AO, ketebalan, dan jarak fisura ke COLOR_0, lalu kuantisasi (KHR_mesh_quantization).
Setiap lobus diperiksa: pergeseran bentuk dan perubahan volume harus kecil.
"""
import json
import struct
import sys
from pathlib import Path

import numpy as np
from scipy.ndimage import gaussian_filter, map_coordinates
from scipy.spatial import cKDTree

JENIS = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
LEBAR = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4}
TINGGI = 1.87  # tinggi paru dalam satuan adegan
RENTANG = 1.35  # rentang posisi int16


def muat(path):
    """{nama: (titik, segitiga, nama induk)}"""
    b = Path(path).read_bytes()
    n = struct.unpack_from("<I", b, 12)[0]
    j = json.loads(b[20 : 20 + n])
    awal = 28 + n

    def ambil(i):
        a = j["accessors"][i]
        v = j["bufferViews"][a["bufferView"]]
        d, c = np.dtype(JENIS[a["componentType"]]), LEBAR[a["type"]]
        o, langkah = awal + v.get("byteOffset", 0) + a.get("byteOffset", 0), v.get("byteStride", 0)
        if langkah and langkah != d.itemsize * c:
            return np.stack([np.frombuffer(b, d, c, o + k * langkah) for k in range(a["count"])])
        return np.frombuffer(b, d, a["count"] * c, o).reshape(-1, c)

    induk = {c: i for i, x in enumerate(j["nodes"]) for c in x.get("children", [])}
    hasil = {}
    for i, x in enumerate(j["nodes"]):
        if "mesh" in x:
            bagian = [(ambil(p["attributes"]["POSITION"]).astype(float), ambil(p["indices"]).reshape(-1, 3).astype(int)) for p in j["meshes"][x["mesh"]]["primitives"]]
            hasil[x["name"]] = (*gabung(bagian), j["nodes"][induk[i]]["name"] if i in induk else "")
    return hasil


def gabung(bagian):
    V, F, k = [], [], 0
    for v, f, *_ in bagian:
        V.append(v)
        F.append(f + k)
        k += len(v)
    return np.vstack(V), np.vstack(F)


def las(V, F, tol):
    _, i, inv = np.unique(np.round(V / tol).astype(np.int64), axis=0, return_index=True, return_inverse=True)
    F = inv.ravel()[F]
    return V[i], F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]


def loop(V, F):
    n, m = len(V), len(F)
    e = np.sort(np.vstack([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1)
    E, inv, c = np.unique(e, axis=0, return_inverse=True, return_counts=True)
    inv = inv.ravel()
    seberang = np.zeros((len(E), 3))
    np.add.at(seberang, inv, V[np.concatenate([F[:, 2], F[:, 0], F[:, 1]])])
    tengah = (V[E[:, 0]] + V[E[:, 1]]) / 2
    P = np.where((c == 2)[:, None], 0.75 * tengah + seberang / 8, tengah)
    tetangga, k = np.zeros((n, 3)), np.zeros(n)
    for a, b in ((0, 1), (1, 0)):
        np.add.at(tetangga, E[:, a], V[E[:, b]])
        np.add.at(k, E[:, a], 1)
    k = np.maximum(k, 3)
    beta = (5 / 8 - (3 / 8 + np.cos(2 * np.pi / k) / 4) ** 2) / k
    Q = V * (1 - k * beta)[:, None] + tetangga * beta[:, None]
    tepi = np.unique(E[c != 2])
    Q[tepi] = V[tepi]
    ab, bc, ca = n + inv[:m], n + inv[m : 2 * m], n + inv[2 * m :]
    return np.vstack([Q, P]), np.vstack([np.stack(x, 1) for x in ((F[:, 0], ab, ca), (F[:, 1], bc, ab), (F[:, 2], ca, bc), (ab, bc, ca))])


def normal(V, F):
    fn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])
    N = np.zeros_like(V)
    for i in range(3):
        np.add.at(N, F[:, i], fn)
    return N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-20)


def volume_ml(V, F):
    return np.einsum("ij,ij->i", V[F[:, 0]], np.cross(V[F[:, 1]], V[F[:, 2]])).sum() / 6 * 1e6


def panggang(rendah, rapat):
    """AO, ketebalan jaringan, dan kedekatan fisura per titik (0..1)."""
    semua = np.vstack([v for v, _, _ in rapat.values()])
    lo, hi, h = semua.min(0) - 0.05, semua.max(0) + 0.05, 0.002
    dim = np.ceil((hi - lo) / h).astype(int)
    isi = np.zeros(dim, bool)
    g = np.stack(np.meshgrid(*[np.arange(d) for d in dim], indexing="ij"), -1).reshape(-1, 3) * h + lo
    for V, _, N in rapat.values():
        idx = np.where(np.all((g > V.min(0) - h) & (g < V.max(0) + h), 1))[0]
        _, q = cKDTree(V).query(g[idx], workers=-1)
        isi.ravel()[idx[np.einsum("ij,ij->i", g[idx] - V[q], N[q]) < 0]] = True
    kabur = {r: gaussian_filter(isi.astype(np.float32), r / h * 0.6) for r in (0.006, 0.014, 0.030)}
    baca = lambda r, P: map_coordinates(kabur[r], ((P - lo) / h).T, order=1, mode="constant")
    hasil = {}
    for k, (V, _, N) in rendah.items():
        ao = 1 - np.clip(sum(w * baca(r, V + N * r) for r, w in ((0.006, 0.35), (0.014, 0.35), (0.030, 0.3))) * 1.7, 0, 1)
        tebal = np.clip(sum(baca(r, V - N * r) for r in (0.014, 0.030)) / 2 * 1.25 - 0.15, 0, 1)
        d = np.min([cKDTree(o[0]).query(V, workers=-1)[0] for j, o in rendah.items() if j != k and j[5] == k[5]], 0)
        hasil[k] = np.stack([ao, tebal, np.exp(-((d / 0.0028) ** 1.3))], 1)
    return hasil


def main(masuk, keluar):
    paru, trakea, bronkus, pembuluh = (muat(Path(masuk) / f"3d-vh-m-{n}.glb") for n in ("lung", "trachea", "main-bronchus", "blood-vasculature"))
    kelompok = {}
    for v, f, induk in paru.values():
        if induk.startswith("VH_M_lungs") and "lobe" in induk:
            kelompok.setdefault(induk.replace("VH_M_lungs_", "lobe_").replace("_lobe", ""), []).append((v, f))
    assert len(kelompok) == 5, f"harus 5 lobus, ditemukan {sorted(kelompok)}"
    rendah, rapat = {}, {}
    for k, bagian in kelompok.items():
        V0, F0 = las(*gabung(bagian), 2e-5)
        V1, F1 = loop(V0, F0)
        V2, F2 = loop(V1, F1)
        N2 = normal(V2, F2)
        rapat[k] = (V2, F2, N2)
        rendah[k] = (V2[: len(V1)], F1, N2[: len(V1)])
        geser = cKDTree(V2).query(V0)[0].max() * 1000
        rasio = volume_ml(V2, F2) / volume_ml(V0, F0)
        print(f"{k}: {volume_ml(V2, F2):.0f} mL, geser maks {geser:.1f} mm")
        assert geser < 4 and abs(rasio - 1) < 0.02, f"{k} berubah terlalu jauh dari sumber"
    bakar = panggang(rendah, rapat)
    keluaran = [(k, *rendah[k], bakar[k]) for k in rendah]

    def tambah(nama, bagian):
        V, F = las(*gabung(bagian), 1e-5)
        keluaran.append((nama, V, F, normal(V, F), None))

    tambah("trachea", [trakea["VH_M_trachea"], trakea["VH_M_carina"]])
    tambah("trachea_cartilage", [trakea["VH_M_tracheal_cartilage"], bronkus["VH_M_cartilage_of_the_main_bronchus_L"], bronkus["VH_M_cartilage_of_the_main_bronchus_R"]])
    tambah("main_bronchi", [bronkus["VH_M_left_main_bronchus"], bronkus["VH_M_right_main_bronchus"]])
    lobar = ("VH_M_lobar_bronchi_R", "VH_M_lobar_bronchus_L")
    tambah("bronchi_lobar", [x for n, x in paru.items() if x[2] in lobar or n in ("VH_M_right_lower_lobar_bronchus", "VH_M_left_lingular_bronchus")])
    tambah("artery", [x for n, x in pembuluh.items() if "pulmonary_artery" in n or "pulmonary_trunk" in n])
    tambah("vein", [x for n, x in pembuluh.items() if "pulmonary_vein" in n])

    semua = np.vstack([v for v, _, _ in rapat.values()])
    pusat, skala = (semua.min(0) + semua.max(0)) / 2, TINGGI / np.ptp(semua[:, 1])
    buf, views, accs, meshes, nodes = bytearray(), [], [], [], []

    def taruh(a, jenis, tipe, target, langkah=None, normal_=False, batas=None):
        buf.extend(b"\0" * (-len(buf) % 4))
        views.append(dict(buffer=0, byteOffset=len(buf), byteLength=a.nbytes, target=target, **({"byteStride": langkah} if langkah else {})))
        buf.extend(a.tobytes())
        accs.append(dict(bufferView=len(views) - 1, componentType=jenis, count=len(a), type=tipe, **({"normalized": True} if normal_ else {}), **(batas or {})))
        return len(accs) - 1

    isi4 = lambda A, dt: np.hstack([A, np.zeros((len(A), 1), A.dtype)]).astype(dt)
    for nama, V, F, N, warna in keluaran:
        P = (V - pusat) * skala
        assert np.abs(P).max() < RENTANG, f"{nama} melewati rentang kuantisasi"
        P = np.round(P / RENTANG * 32767)
        at = dict(
            POSITION=taruh(isi4(P, "<i2"), 5122, "VEC3", 34962, 8, True, dict(min=P.min(0).astype(int).tolist(), max=P.max(0).astype(int).tolist())),
            NORMAL=taruh(isi4(np.round(N * 127), "i1"), 5120, "VEC3", 34962, 4, True),
        )
        if warna is not None:
            at["COLOR_0"] = taruh(np.round(np.hstack([warna, np.ones((len(warna), 1))]) * 255).astype("u1"), 5121, "VEC4", 34962, 4, True)
        besar = len(V) > 65535
        meshes.append(dict(name=nama, primitives=[dict(attributes=at, indices=taruh(F.astype("<u4" if besar else "<u2").ravel(), 5125 if besar else 5123, "SCALAR", 34963))]))
        nodes.append(dict(name=nama, mesh=len(meshes) - 1, scale=[RENTANG] * 3))
    buf.extend(b"\0" * (-len(buf) % 4))
    j = dict(
        asset=dict(version="2.0", generator="TB Catch", copyright="HuBMAP HRA 3D Reference Organs (lung, trachea, main bronchus, blood vasculature; male) v1.4, CC BY 4.0. Digabung, dihaluskan, dan dikuantisasi."),
        extensionsUsed=["KHR_mesh_quantization"], extensionsRequired=["KHR_mesh_quantization"],
        scene=0, scenes=[dict(nodes=list(range(len(nodes))))], nodes=nodes, meshes=meshes, accessors=accs, bufferViews=views, buffers=[dict(byteLength=len(buf))],
    )
    teks = json.dumps(j).encode()
    teks += b" " * (-len(teks) % 4)
    data = struct.pack("<III", 0x46546C67, 2, 28 + len(teks) + len(buf)) + struct.pack("<II", len(teks), 0x4E4F534A) + teks + struct.pack("<II", len(buf), 0x4E4942) + buf
    Path(keluar).write_bytes(data)
    print(f"{keluar}: {len(data) / 1e6:.2f} MB")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else Path(__file__).parents[1] / "public/3d/paru.glb")
