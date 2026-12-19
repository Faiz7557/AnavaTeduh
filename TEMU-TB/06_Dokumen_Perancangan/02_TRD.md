# 02 · TRD — Technical Requirements Document TEMU-TB

> Seri dokumen: [01 PRD](01_PRD.md) · **02 TRD** · [03 Design Brief](03_Design_Brief.md) · [04 App Flow](04_App_Flow.md) · [05 Backend Schema](05_Backend_Schema.md) · [06 Implementation Plan](06_Implementation_Plan.md)
> Versi 1.0 · 19 Desember 2026.

---

## 1. Arsitektur demo

```mermaid
flowchart LR
  subgraph Build["Waktu build (laptop tim)"]
    NB[Notebook TB<br/>Seksi 0-23] --> EX[scripts/export_temu_tb.py]
    PT[resnet18_tbx11k.pt] --> OX[scripts/export_onnx.py]
    PT --> GC[scripts/gradcam_sampel.py]
    PAR[parameter_literatur_tb.csv] --> SD[scripts/seed_sintetis.py]
  end
  EX --> J[(public/data/temu_tb.json)]
  OX --> M[(public/cad/model_fp16.onnx<br/>+ meta.json)]
  GC --> G[(public/cad/sampel/*.png)]
  SD --> SQL[(supabase/seed.sql)]
  subgraph Klien["Browser (Vercel, statis)"]
    APP[React SPA] --> J
    APP --> W[Web Worker<br/>onnxruntime-web WASM] --> M
    APP --> G
  end
  APP <-- anon key + RLS + RPC --> SB[(Supabase Postgres<br/>skema demo)]
  SQL --> SB
```

Prinsip:
1. **Statis lebih dulu.** Semua agregat dan hasil analitik adalah JSON yang diprakomputasi notebook. Supabase hanya untuk data operasional sintetis (jadwal, peserta, tindak lanjut) yang perlu baca/tulis.
2. **AI di klien.** Citra unggahan tidak pernah meninggalkan browser.
3. **Satu sumber kebenaran angka:** `temu_tb.json` dibangun dari keluaran notebook dan diperiksa terhadap register klaim saat build (§6).

## 2. Stack & dependensi

Stack mengikuti `prototype/` Teduh agar komponen bisa dipakai ulang.

| Lapisan | Pilihan | Versi | Catatan |
|---|---|---|---|
| Build | Vite | ^6.3 | `prototype-tb/` terpisah dari `prototype/` |
| UI | React + TypeScript | ^19.1 / ~5.8 | `strict: true` |
| Gaya | Tailwind CSS v4 + shadcn/ui (`@/components/ui` disalin dari Teduh) | ^4.1 | Token di §3 dok. 03 |
| Grafik | **Apache ECharts** | ^5.6 | Wajib untuk semua grafik (aturan tim); impor modular `echarts/core` |
| Peta | d3-geo + `indo_38_simple.geojson` (pakai ulang dari Teduh) | ^3.1 | SVG, bukan WebGL |
| Animasi | framer-motion | ^12 | Hormati `prefers-reduced-motion` |
| Ikon | lucide-react | ^0.511 | |
| Data operasional | @supabase/supabase-js | ^2 | Hanya anon key di klien |
| Inferensi AI | onnxruntime-web (WASM) | ^1.20 | Di dalam Web Worker; tanpa *multithreading* (menghindari COOP/COEP) |
| Uji | Vitest + Playwright | ^3.1 / ^1.4x | Unit, paritas, e2e *smoke* |
| Skrip data | Python 3.13 (pandas, torch, onnx, onnxconverter-common, onnxruntime, Pillow) | — | Di luar bundel app |

## 3. Struktur folder

```
prototype-tb/
  index.html
  package.json · vite.config.ts · tsconfig.json · vercel.json · .env.example
  public/
    data/temu_tb.json            # agregat + analitik (dibangun skrip)
    data/indo_38_simple.geojson  # disalin dari prototype/public/data
    data/lacak_cadangan.json     # salinan statis data sintetis (fallback Supabase)
    cad/model_fp16.onnx          # ±22 MB, dimuat malas
    cad/meta.json                # pra-proses, ambang, kurva ROC validasi
    cad/sampel/*.png             # 20 citra contoh + overlay Grad-CAM
  scripts/
    export_temu_tb.py · export_onnx.py · gradcam_sampel.py · seed_sintetis.py · cek_klaim.py
  supabase/
    migrations/0001_skema_demo.sql · migrations/0002_rpc.sql · migrations/0003_rls.sql · seed.sql
  src/
    main.tsx · App.tsx (router peran via query `?peran=`)
    lib/  data.ts (loader + tipe) · alokasi.ts (greedy) · biaya.ts · roc.ts · supabase.ts · sesi.ts · label.ts
    workers/cad.worker.ts
    components/ui/ (shadcn dari Teduh) · components/label-asal.tsx · components/peta-38.tsx
    features/beranda/ · features/dinkes/{petakan,prioritaskan,jadwalkan,lapor}/
    features/lapangan/{baca,lacak}/ · features/lab/{validasi,klaim,parameter,skenario,cea,kausal}/
    types/temu.ts
  tests/ unit/*.test.ts · e2e/*.spec.ts
```

## 4. Kontrak data statis

### 4.1 `public/data/temu_tb.json`

```ts
// src/types/temu.ts (ringkas)
type Label = "DATA RESMI" | "HASIL HITUNG TIM" | "SIMULASI" | "PROTOTIPE" | "ASUMSI";
interface Nilai<T = number> { v: T; label: Label; sumber: string; seksi?: string; lo?: number; hi?: number }

interface TemuTB {
  meta: { versi: string; dibuat: string /* ISO 8601 */; notebook_sha: string; klaim_sha: string };
  nasional: { kpi: Record<"estimasi_2024" | "notifikasi_2024" | "celah_2024" | "kematian_2024" | "tc_2025", Nilai>;
              who_seri: { tahun: number; estimasi: number; lo: number; hi: number; notifikasi: number }[];
              proyeksi: { indikator: "Insidensi" | "Kematian"; tahun: number[]; fc: number[]; lo: number[]; hi: number[]; target: number }[] };
  provinsi: ProvinsiTB[];          // 38 baris
  montecarlo_2022: { provinsi: string; median: number; p5: number; p95: number; p_top5: number }[];
  triangulasi: { provinsi: string; tc_2022: number; rasio_dx_notif: number; tipe_celah: string }[]; // 34
  jateng: KabKotaTB[];             // 35 baris
  alokasi_default: { unit: number; hari: number; c: number; eps: number };
  biaya: { cxr_per_orang: number; cad_per_bacaan: number; tcm_per_tes: number; tes_per_disaring: number };
  skenario: { skenario: string; tahun: number[]; insidensi: number[]; kematian: number[] }[];
  sweep_cdr: { cdr: number; insidensi_2030: number }[];
  cea: { tabel: object[]; ceac: { wtp_x_pdb: number[]; seri: Record<string, number[]> }; tornado: object[] };
  hipotesis: object[]; parameter: object[]; klaim: { klaim: string; nilai: string; label: Label; seksi: string }[];
  larangan_klaim: string[];
}
interface ProvinsiTB { provinsi: string; kode_bps: string; wilayah: string; tc_2024: number; tc_2025: number; tsr_2025: number;
  hilang_pct_2025: number; ipm: number; p0: number; tipologi: string; lisa: string; lisa_fdr: boolean; kaya_tapi_hilang: boolean;
  tipe_celah?: string; rasio_dx_notif?: number; paf_dm: number; paf_rokok: number; tahun_tc90_A: number | null; tahun_tc90_B: number | null }
interface KabKotaTB { kab_kota: string; estimasi: number; penemuan: number; penduduk: number; tc_mentah: number;
  tc_post: number; tc_lo: number; tc_hi: number; p_tc_lt70: number; artefak_kota: boolean; kawasan?: "Solo Raya" }
```

Aturan:
- Angka `Infinity` di notebook ditulis `null` ("tidak tercapai").
- Ukuran target < 400 KB (gzip < 90 KB).
- `meta.klaim_sha` = SHA-256 `CLAIMS_REGISTER_TB.md` saat ekspor.

### 4.2 Data yang perlu ditambahkan ke ekspor notebook

Seksi 23 saat ini belum mengekspor: seri proyeksi lengkap, seri skenario per tahun, `sweep_cdr`, `ceac`, `tornado`, dan titik ROC validasi. Tugas I-1 di dokumen 06: tambahkan semuanya ke `bundle["lanjutan"]`, atau biarkan `export_temu_tb.py` membaca CSV/variabel dari `data/processed`. Opsi yang dipilih: **tambah CSV kecil di Seksi 23** agar skrip tetap murni membaca berkas.

### 4.3 `public/cad/meta.json`

```json
{ "model": "ResNet-18 TBX11K (CC BY 4.0)", "label": "PROTOTIPE", "onnx": "model_fp16.onnx", "opset": 17,
  "input": { "nama": "citra", "bentuk": [1, 3, 224, 224], "grayscale_ulang_3": true,
             "mean": [0.485, 0.456, 0.406], "std": [0.229, 0.224, 0.225], "resize": "bilinear" },
  "output": { "nama": "logit", "aktivasi": "sigmoid" },
  "ambang_tpp": 0.981, "auc_val": 0.998, "n_val": 1800,
  "roc": [{ "ambang": 0.99, "se": 0.87, "sp": 0.999 }],
  "paritas": { "auc_onnx": null, "delta_auc": null } }
```

Nilai `ambang_tpp` dan `roc` dihitung ulang dari **keluaran ONNX** (bukan PyTorch) oleh `export_onnx.py`.

## 5. Logika di klien

### 5.1 Alokasi rontgen keliling (`lib/alokasi.ts`)

Port dari Seksi 11 notebook:
- Kasus ditemukan di kab *k* setelah *d* hari-unit: `F_k(d) = M_k · (1 − exp(−c·ε·d / N_k))`, dengan `M_k = max(estimasi − penemuan, 0)` dan `N_k` = penduduk.
- *Greedy* dengan *max-heap* pada manfaat marjinal per hari-unit. Optimal untuk fungsi cekung terpisah.
- Pembanding: proporsional penduduk, rata.
- Biaya program (`lib/biaya.ts`): `D·c·(cxr_per_orang + cad_per_bacaan) + D·c·tes_per_disaring·tcm_per_tes`; biaya per kasus = biaya ÷ kasus ditemukan.
- **Uji paritas:** untuk parameter dasar (4 unit, 220 hari, c = 150, ε = 10), keluaran TS harus sama dengan `tb_jateng_alokasi_rontgen.csv` (hari per kab identik; total kasus selisih < 0,5%).
- Kinerja: D ≤ 8 × 240 = 1.920 iterasi × log 35. Dihitung ulang setiap penggeser bergeser, dengan *debounce* 100 ms.

### 5.2 CAD di browser (`workers/cad.worker.ts`)

1. Muat `model_fp16.onnx` hanya saat modul Baca dibuka. Tampilkan progres unduh. Simpan di Cache Storage.
2. Pra-proses **identik dengan pelatihan**: dekode → grayscale (luminansi) → resize 224×224 bilinear → ÷255 → ulang 3 kanal → normalisasi ImageNet. Bentuk NCHW float32 (model FP16 menerima masukan float32 lewat `keep_io_types`).
3. Eksekusi `wasm` (SIMD). `webgpu` dipakai bila tersedia, dengan *fallback* otomatis.
4. Keluaran: `skor = sigmoid(logit)`, keputusan `rujuk = skor ≥ ambang`. Ambang default = `ambang_tpp`; penggeser mengubahnya, dan Se/Sp perkiraan diinterpolasi dari `meta.roc`.
5. Batasan masukan: PNG/JPEG/WebP ≤ 10 MB, sisi ≥ 256 px. DICOM tidak didukung di demo (pilot: dekoder DICOM).
6. Peta panas hanya untuk galeri contoh (prakomputasi Grad-CAM, lapisan `layer4`). Unggahan pengguna tidak diberi peta panas di demo.
7. Target: inferensi < 2 s di laptop kelas menengah (ResNet-18 ±1,8 GFLOP).

### 5.3 Loader data & cadangan

- `lib/data.ts` memuat `temu_tb.json` sekali (SWR di memori), divalidasi ringan dengan pemeriksaan kunci wajib.
- `lib/supabase.ts`: bila env kosong atau *request* gagal (timeout 4 s), set `mode = "cadangan"` dan baca `lacak_cadangan.json`. Aksi tulis dinonaktifkan dengan pesan.

### 5.4 Sesi demo

- `session_id` = UUID v4 dibuat di klien, disimpan di `localStorage`, dikirim ke setiap RPC tulis.
- Data tulis milik sesi hanya terlihat oleh sesi itu (dok. 05 §5). Data dasar sintetis terlihat semua.

## 6. Integritas angka

- `scripts/cek_klaim.py` (dijalankan oleh `npm run export-data`) memastikan setiap nilai yang muncul di `temu_tb.json` dengan label `klaim:<id>` cocok dengan baris register klaim. Build gagal bila tidak cocok.
- Komponen `<LabelAsal label=… sumber=… />` wajib membungkus setiap angka KPI. Uji `label-coverage` (Vitest + Testing Library) memindai halaman utama: setiap elemen `[data-angka]` harus punya `[data-label]`.

## 7. Keamanan & privasi

| Ancaman | Kontrol |
|---|---|
| Kunci rahasia bocor | Klien hanya memegang `VITE_SUPABASE_ANON_KEY`; `service_role` hanya dipakai di CLI lokal saat *seed* |
| Tulis anonim disalahgunakan | Tidak ada GRANT INSERT/UPDATE/DELETE untuk `anon`; tulis hanya via RPC `SECURITY DEFINER` dengan validasi masukan, kuota per sesi, dan pembersihan otomatis (dok. 05 §5) |
| Data pribadi | Tidak ada PII; data peserta sintetis dengan kode acak |
| Citra rontgen pengguna | Diproses di Web Worker lokal; tidak ada `fetch` keluar dari worker (diuji) |
| XSS | React escaping; tidak ada `dangerouslySetInnerHTML`; CSP (§9) |
| Rantai pasok | `npm ci` dengan *lockfile*; dependensi minimal; `npm audit` sebelum rilis |
| Pelacakan | Tanpa analitik pihak ketiga di demo |

**Jalur pilot** (dirancang): Supabase Auth atau OIDC Kemenkes; RLS per wilayah dan peran; audit log; enkripsi kolom sensitif (pgcrypto); DPIA sesuai UU 27/2022; penyimpanan citra di PACS fasilitas, bukan di cloud aplikasi.

## 8. Jalur evolusi ke pilot

| Komponen | Demo | Pilot |
|---|---|---|
| Hosting | Vercel + Supabase free | Cloud pemerintah (PDN) atau penyedia tersertifikasi; Postgres terkelola |
| Data agregat | JSON statis dari notebook | Pipa ETL terjadwal (BPS, SITB agregat) + versi data |
| Data individu | Sintetis | SITB/SATUSEHAT via FHIR R4; IHS number; consent |
| CAD | ONNX TBX11K di browser | CAD berizin edar di laptop *edge* unit keliling; registry model + metrik *drift* |
| Aplikasi lapangan | Web responsif | PWA offline-first (IndexedDB + antrian sinkron), dukungan DICOM |
| Auth | Tanpa login | RBAC + wilayah kerja |
| Integrasi | Mock payload FHIR | Adaptor FHIR (Edge Function / layanan Node) + *bridging* SIMRS→SITB |

## 9. Deploy & konfigurasi

- Vercel: *root directory* `prototype-tb`, `buildCommand: npm run build`, `outputDirectory: dist`.
- Env: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (Production + Preview).
- `vercel.json` header:
  - `/cad/(.*)` → `Cache-Control: public, max-age=31536000, immutable` (nama file berversi).
  - `/data/(.*)` → `max-age=86400, stale-while-revalidate=604800`.
  - CSP: `default-src 'self'; connect-src 'self' https://*.supabase.co; img-src 'self' blob: data:; worker-src 'self' blob:; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'`.
- Supabase: migrasi via Supabase CLI (`supabase db push`) atau SQL Editor (urut 0001→0003, lalu `seed.sql`). Ekstensi `pg_cron` untuk pembersihan.
- Penjaga *free tier*: GitHub Action/cron mingguan memanggil RPC `ping_demo()` sampai penjurian selesai, agar proyek tidak dijeda.

## 10. Anggaran kinerja

| Aset | Anggaran |
|---|---|
| JS awal (beranda) | < 300 KB gzip (ECharts modular, peran dimuat malas) |
| `temu_tb.json` | < 90 KB gzip |
| GeoJSON 38 provinsi | ±200 KB (sudah disederhanakan di Teduh) |
| ONNX | ±22 MB FP16, hanya di Baca, di-*cache* |
| LCP beranda | < 2,5 s (4G lambat) |
| Interaksi penggeser Jadwalkan | < 100 ms per penghitungan ulang |

## 11. Strategi pengujian

| Jenis | Cakupan | Alat |
|---|---|---|
| Paritas algoritma | `alokasi.ts` vs CSV notebook; `roc.ts` interpolasi vs titik validasi | Vitest |
| Paritas model | ONNX vs PyTorch pada 1.800 citra val (|ΔAUC| ≤ 0,002; korelasi skor ≥ 0,999) | `export_onnx.py` (Python) |
| Pra-proses | Citra uji tetap → tensor TS identik dengan Python (maks. selisih < 1e-3) | Vitest + berkas *fixture* |
| Label | `label-coverage` | Vitest + Testing Library |
| Basis data | RLS: anon gagal INSERT langsung; RPC menolak masukan invalid & kuota | Skrip SQL uji (`supabase/tests/*.sql`, pgTAP opsional) |
| E2E | Beranda → 3 peran; Jadwalkan ubah penggeser; Baca unggah citra contoh; Lacak catat tindak lanjut; mode cadangan | Playwright |
| Aksesibilitas | axe-core di e2e; Lighthouse | Playwright + Lighthouse CI |
