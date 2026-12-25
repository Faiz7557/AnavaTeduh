/**
 * Uji serangan logika prototipe TB Catch. Hanya membaca kode dan data prototipe, tidak mengubahnya.
 * Jalankan dari folder prototype-tb:
 *   npx vite-node scripts/uji_serangan.ts
 * Semua orang dan NIK di sini fiktif.
 */
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { CATATAN, miripNama, pasangkan, SITB, statusDari, tanpaGanda, urutkan, type Catatan, type EntriSitb } from "@/lib/cocokkan";
import { cekOodQualityGate, kalibrasiPlatt, triase } from "@/lib/roc";

const data = JSON.parse(readFileSync("public/data/temu_tb.json", "utf8"));
const judul = (s: string) => console.log(`\n=== ${s}`);
let benih = 20261225;
const acak = () => {
  benih = (benih + 0x6d2b79f5) | 0;
  let t = Math.imul(benih ^ (benih >>> 15), 1 | benih);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const pilih = <T,>(a: T[]) => a[Math.floor(acak() * a.length)];

judul("A1. Satu digit NIK salah ketik, identitas lain sama persis");
{
  const s = SITB[0];
  const c = { ...CATATAN[0], orang: s.orang, nama: s.nama, lahir: s.lahir, kec: s.kec, token: "aaaaaaaa" } as Catatan;
  const p = pasangkan([c], [{ ...s, token: "bbbbbbbb" }])[0];
  console.log({ skor: p.skor, hasil: p.hasil, status: statusDari(p, undefined) });
}

judul("A2. Entri SITB lama (2019) dianggap laporan episode sekarang");
{
  const s = { ...SITB[0], token: "cccccccc", notif: "2019-02-01" } as EntriSitb;
  const c = { ...CATATAN[0], nama: s.nama, lahir: s.lahir, kec: s.kec, token: s.token, hari: 20 } as Catatan;
  const p = pasangkan([c], [s])[0];
  console.log({ skor: p.skor, hasil: p.hasil, notif: p.kandidat?.notif });
}

judul("A3. Satu orang tercatat di dua faskes");
{
  const c = { ...CATATAN[0], nama: "Tokoh Fiktif", lahir: "1990-01-01", token: "dddddddd" } as Catatan;
  console.log(pasangkan(tanpaGanda([c, { ...c, id: "C999", jenis: "lab" }]), SITB).map((x) => x.hasil));
}

judul("A4. Urutan antrean 'Belum dilaporkan'");
{
  const belum = pasangkan(CATATAN, SITB).filter((p) => statusDari(p, undefined) === "belum").sort(urutkan("belum"));
  const bakt = belum.map((p, i) => [i + 1, p.catatan.dx, p.catatan.hari] as const).filter((x) => x[1] === "bakteriologis");
  console.log({ total: belum.length, posisi_bakteriologis: bakt.map((x) => x[0]), hari_tunggu: bakt.map((x) => x[2]) });
}

judul("A5. Tekan 'Orang yang sama' untuk semua catatan ragu");
{
  const semua = pasangkan(CATATAN, SITB);
  const ragu = semua.filter((p) => p.hasil === "ragu");
  console.log({ awal: semua.filter((p) => p.hasil === "cocok").length, ragu: ragu.length, salah_digabung: ragu.filter((p) => p.kandidat!.orang !== p.catatan.orang).length, angka_di_layar: semua.filter((p) => p.hasil !== "tak").length });
}

judul("A6. Data lebih mirip lapangan: 600 catatan x 2.000 entri SITB");
{
  const DP = [...new Set(CATATAN.map((c) => c.nama.split(" ")[0]))];
  const BL = [...new Set(CATATAN.map((c) => c.nama.split(" ")[1]))];
  const KEC = [...new Set(CATATAN.map((c) => c.kec))];
  const tgl = () => new Date(Date.UTC(1945, 0, 1) + Math.floor(acak() * 23000) * 864e5).toISOString().slice(0, 10);
  const token = (i: number) => createHash("sha256").update(`uji-${i}`).digest("hex").slice(0, 8);
  const ketik = (n: string) => { const i = 1 + Math.floor(acak() * (n.length - 2)); return n.slice(0, i) + n.slice(i + 1); };
  // Variasi nama yang lazim: nama tunggal, urutan tertukar, singkatan, gelar, salah ketik
  const variasi = (n: string) => { const [a, b] = n.split(" "); return pilih([a, `${b} ${a}`, `${a[0]}. ${b}`, `Hj. ${n}`, ketik(n)]); };
  const skenario = [
    { nama: "NIK 87%, nama rapi", nik: 0.87, salahNik: 0, varNama: 0, lahir01: 0 },
    { nama: "NIK 87%, 2% NIK salah, 20% nama bervariasi", nik: 0.87, salahNik: 0.02, varNama: 0.2, lahir01: 0.05 },
    { nama: "NIK 50%, sisanya sama", nik: 0.5, salahNik: 0.02, varNama: 0.2, lahir01: 0.05 },
    { nama: "NIK kosong semua", nik: 0, salahNik: 0, varNama: 0.2, lahir01: 0.05 },
  ];
  for (const k of skenario) {
    const S = Array.from({ length: 2000 }, (_, i) => ({ id: `S${i}`, orang: i, nama: `${pilih(DP)} ${pilih(BL)}`, lahir: tgl(), kec: pilih(KEC), token: token(i), notif: "2026-10-01" })) as EntriSitb[];
    const C = Array.from({ length: 600 }, (_, i) => {
      const o = i < 396 ? S[i] : { orang: 9000 + i, nama: `${pilih(DP)} ${pilih(BL)}`, lahir: tgl(), kec: pilih(KEC), token: token(9000 + i) }; // 66% sudah ada di SITB
      return { ...CATATAN[0], id: `C${i}`, orang: o.orang, nama: acak() < k.varNama ? variasi(o.nama) : o.nama, lahir: acak() < k.lahir01 ? `${o.lahir.slice(0, 4)}-01-01` : o.lahir, kec: o.kec, token: acak() < k.nik ? (acak() < k.salahNik ? "ffffffff" : o.token) : null } as Catatan;
    });
    const t0 = performance.now();
    const h = pasangkan(C, S);
    const ms = performance.now() - t0;
    const ada = (p: (typeof h)[number]) => p.catatan.orang < 9000;
    const tepat = (p: (typeof h)[number]) => p.kandidat?.orang === p.catatan.orang;
    console.log(k.nama, {
      cocok_salah_orang: h.filter((p) => p.hasil === "cocok" && !tepat(p)).length,
      dituduh_belum_lapor_padahal_ada: `${h.filter((p) => p.hasil === "tak" && ada(p)).length} dari 396`,
      perlu_dicek_manual: `${Math.round((100 * h.filter((p) => p.hasil === "ragu").length) / 600)}%`,
      ragu_kandidat_salah: h.filter((p) => p.hasil === "ragu" && !tepat(p)).length,
      belum_lapor_masuk_ragu: `${h.filter((p) => p.hasil === "ragu" && !ada(p)).length} dari 204`,
      ms: Math.round(ms),
    });
  }
}

judul("A7. Variasi nama yang lazim");
for (const [a, b] of [["Siti Nurjanah", "Nurjanah Siti"], ["Muhammad Fauzi", "Muh. Fauzi"], ["Muhammad Fauzi", "M Fauzi"], ["Sukma", "Sukma Lestari"], ["Asep Hidayat", "Asep Hidayah"], ["Dedi Kurnia", "Dewi Kurnia"]] as const) {
  const m = miripNama(a, b);
  console.log(`${a} | ${b}: ${m.toFixed(2)} -> ${m >= 0.95 ? 25 : m >= 0.88 ? 18 : m >= 0.8 ? 10 : 0} poin`);
}

judul("A8. 'NIK disamarkan satu arah': berapa tebakan untuk membukanya?");
{
  // Pola NIK: 6 digit wilayah + DDMMYY (perempuan DD+40) + 4 digit urut. Layar menampilkan kecamatan dan tanggal lahir di sebelah sidik.
  // Memakai cara sidik generator demo (SHA-256 tanpa garam, 8 heksadesimal) pada NIK fiktif berkode wilayah yang tidak ada.
  const sidik = (n: string) => createHash("sha256").update(n).digest("hex").slice(0, 8);
  const nik = "9999995203810007";
  const sasaran = sidik(nik);
  const t0 = performance.now();
  const temu: string[] = [];
  let n = 0;
  for (const hari of ["12", "52"]) for (let u = 0; u < 10000; u += 1) { n += 1; const k = `999999${hari}0381${String(u).padStart(4, "0")}`; if (sidik(k) === sasaran) temu.push(k); }
  console.log({ ruang_tebakan: n, terbuka: temu.length === 1 && temu[0] === nik, ms: Math.round(performance.now() - t0) });
  console.log("Tabrakan sidik 32-bit yang diharapkan pada 860.814 entri:", Math.round((860814 * 860813) / 2 / 2 ** 32), "pasang");
}

judul("C1. Triase 20 foto contoh, dengan dan tanpa gejala");
{
  const { sampel } = JSON.parse(readFileSync("public/cad/sampel/manifest.json", "utf8")) as { sampel: { kode: string; ground_truth: string; skor_onnx: number }[] };
  const cad = data.modeling_v2.cad_eksternal_ood;
  const { platt_a, platt_b } = cad.kalibrasi_onnx_tbx11k;
  const batas = { rendah: cad.validasi_multi_pusat[0].trizone_t_low, tinggi: cad.validasi_multi_pusat[0].trizone_t_high };
  for (const bergejala of [false, true]) {
    const z = sampel.map((s) => ({ ...s, z: triase({ usia: 38, riwayatTb: false, bergejala }, kalibrasiPlatt(s.skor_onnx, platt_a, platt_b), batas)!.zona }));
    const hitung = (tb: boolean) => ["rendah", "dokter", "tes"].map((n) => z.filter((s) => (s.ground_truth === "tb") === tb && s.z === n).length).join("/");
    console.log({ bergejala, "TB rendah/dokter/tes": hitung(true), "nonTB rendah/dokter/tes": hitung(false) });
  }
}

judul("C2. Gerbang mutu foto: gambar abu-abu yang jelas bukan rontgen");
{
  const n = 256;
  const buat = (f: (x: number, y: number) => number) => {
    const a = new Uint8ClampedArray(n * n * 4);
    for (let y = 0; y < n; y += 1) for (let x = 0; x < n; x += 1) { const i = 4 * (y * n + x); a[i] = a[i + 1] = a[i + 2] = Math.max(0, Math.min(1, f(x / n, y / n))) * 255; a[i + 3] = 255; }
    return a;
  };
  const uji: Record<string, (x: number, y: number) => number> = {
    "gradasi vertikal polos": (_x, y) => y,
    "bola abu-abu": (x, y) => 1 - 1.6 * Math.hypot(x - 0.5, y - 0.5),
    "wajah kartun abu-abu": (x, y) => {
      const r = Math.hypot((x - 0.5) / 0.36, (y - 0.5) / 0.45);
      if (r > 1) return 0.15 + 0.15 * y;
      if (Math.hypot(Math.abs(x - 0.5) - 0.14, y - 0.42) < 0.05) return 0.05;
      return Math.abs(y - 0.68) < 0.02 && Math.abs(x - 0.5) < 0.13 ? 0.1 : 0.9 - 0.45 * r;
    },
  };
  for (const [nama, f] of Object.entries(uji)) { const o = cekOodQualityGate(buat(f), n, n, data.modeling_v2.cad_eksternal_ood.ood_quality_gate.batas_browser); console.log(nama, { lolos: o.lolos, penalti: o.penalti }); }
}

judul("D1. Empat wajah: apakah alasan di layar benar untuk tiap provinsi?");
{
  const a = JSON.parse(readFileSync("src/lib/analisis-catch.json", "utf8")) as { klaster: { nama: string; anggota: string[] }[] };
  const tc: Record<string, number> = Object.fromEntries(data.provinsi.map((p: { provinsi: string; tc_2025: number }) => [p.provinsi, p.tc_2025]));
  const w = (nama: string) => a.klaster.find((k) => k.nama === nama)!.anggota.map((p) => [p, tc[p]] as const).sort((x, y) => x[1] - y[1]);
  const belum = w("Belum terjaring"), kawal = w("Terjaring, belum sembuh");
  console.log("'Sudah banyak ditemukan', padahal penemuan < 73%:", kawal.filter((x) => x[1] < 73));
  console.log("'Belum terjaring', padahal penemuan >= 75%:", belum.filter((x) => x[1] >= 75));
  console.log("Provinsi 'belum terjaring' dengan penemuan di atas Papua:", belum.filter((x) => x[1] > tc.Papua).length, "dari", belum.length);
}
