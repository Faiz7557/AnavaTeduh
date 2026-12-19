# 04 · App Flow Document — TEMU-TB

> Seri dokumen: [01 PRD](01_PRD.md) · [02 TRD](02_TRD.md) · [03 Design Brief](03_Design_Brief.md) · **04 App Flow** · [05 Backend Schema](05_Backend_Schema.md) · [06 Implementation Plan](06_Implementation_Plan.md)

---

## 1. Peta situs

```mermaid
flowchart TB
  QR([QR poster A3]) --> B[Beranda]
  B --> D[Peran Dinkes]
  B --> L[Peran Lapangan]
  B --> R[Peran Lab Riset & Audit]
  B --> TD[Panel Tentang Data]
  D --> D1[Petakan] & D2[Prioritaskan] & D3[Jadwalkan] & D4[Lapor]
  L --> L1[Baca] & L2[Lacak]
  L2 --> L2a[Kaskade] & L2b[Daftar tertunda] & L2c[Jadwal minggu ini]
  R --> R1[Validasi CAD] & R2[Register klaim] & R3[Parameter] & R4[Skenario dampak] & R5[CEA] & R6[Kausal & hipotesis] & R7[Unduh audit]
```

## 2. Skema URL (*deep link*)

Satu halaman (SPA). Status disimpan di *query string* agar setiap tampilan bisa dibagikan atau dijadikan QR.

| Parameter | Nilai | Contoh |
|---|---|---|
| `peran` | `dinkes` · `lapangan` · `lab` (kosong = beranda) | `?peran=dinkes` |
| `modul` | Dinkes: `petakan` · `prioritaskan` · `jadwalkan` · `lapor`; Lapangan: `baca` · `lacak`; Lab: `validasi` · `klaim` · `parameter` · `skenario` · `cea` · `kausal` · `unduh` | `?peran=lapangan&modul=baca` |
| `lapisan` | `hilang` · `celah` · `tipologi` · `lisa` (Petakan) | `&lapisan=celah` |
| `prov` | Nama provinsi | `&prov=Kepulauan%20Riau` |
| `kab` | Nama kab/kota Jateng | `&kab=Kab.%20Klaten` |
| `u`, `h`, `c`, `e` | Parameter Jadwalkan (unit, hari, kapasitas, ε) | `&u=4&h=220&c=150&e=10` |

Aturan: parameter tidak valid diabaikan diam-diam dan diganti nilai bawaan. Default modul: Dinkes → `petakan`, Lapangan → `baca`, Lab → `validasi`.

## 3. Alur masuk & jalur demo juri (2 menit)

```mermaid
journey
  title Jalur demo juri dari QR poster
  section Beranda (20 dtk)
    Baca hero 241 ribu kasus hilang: 5: Juri
    Lihat strip Jalan ke 2030: 4: Juri
    Pilih peran Dinkes: 5: Juri
  section Dinkes (50 dtk)
    Petakan - ganti lapisan ke tipe celah: 5: Juri
    Klik Kepulauan Riau - kaya tapi hilang: 4: Juri
    Jadwalkan - geser unit 4 ke 6: 5: Juri
    Lihat biaya per kasus turun vs proporsional: 5: Juri
  section Lapangan (40 dtk)
    Baca - pilih citra contoh TB: 5: Juri
    Lihat skor, peta panas, keputusan rujuk: 5: Juri
    Lacak - lihat peserta tertunda, klik Catat: 4: Juri
  section Lab (10 dtk)
    Lihat validasi CAD + batasan jujur: 4: Juri
```

Tombol **"Tur 2 menit"** di beranda menjalankan urutan ini dengan sorotan langkah (*coach marks*), dan bisa dilewati.

## 4. Alur per peran

### 4.1 Beranda

```mermaid
flowchart LR
  A[Muat temu_tb.json] -->|sukses| H[Hero + 4 KPI + strip 2030]
  A -->|gagal| E[Layar galat: coba lagi]
  H --> P{Pilih peran}
  P -->|Dinkes| D[?peran=dinkes]
  P -->|Lapangan| L[?peran=lapangan]
  P -->|Lab| R[?peran=lab]
  H --> T[Tentang data: sumber, label, larangan klaim]
  H --> TUR[Tur 2 menit]
```

### 4.2 Dinkes — Petakan → Prioritaskan → Jadwalkan

```mermaid
flowchart TB
  P0[Petakan: peta 38 provinsi] --> P1{Ganti lapisan}
  P1 --> P2[hilang / celah / tipologi / lisa]
  P0 --> P3[Klik provinsi] --> P4[Panel provinsi: TC, TSR, tipe celah, PAF, tahun capai 90%]
  P4 -->|provinsi = Jawa Tengah| Q0[Tombol: Lihat kab/kota -> Prioritaskan]
  P4 -->|provinsi celah pelaporan| LP[Tombol: Lihat di Lapor]
  P4 -->|provinsi lain| N[Catatan: data kab/kota belum tersedia di demo]
  Q0 --> Q1[Prioritaskan: caterpillar posterior 35 kab/kota]
  Q1 --> Q2[Saklar baca per kawasan Solo Raya]
  Q1 --> Q3[Pilih kab] --> Q4[Kartu kab: TC mentah vs posterior, P TC<70%, artefak kota]
  Q4 --> J0[Tombol: Jadwalkan rontgen]
  J0 --> J1[Jadwalkan: penggeser unit, hari, kapasitas, eps]
  J1 --> J2[Hitung greedy di klien -> hari per kab, kasus, biaya per kasus]
  J2 --> J3{Simpan jadwal?}
  J3 -->|ya, Supabase aktif| J4[RPC rpc_simpan_jadwal -> konfirmasi + tautan ke Lapangan]
  J3 -->|Supabase mati| J5[Nonaktif: mode cadangan]
```

### 4.3 Dinkes — Lapor

```mermaid
flowchart LR
  A[Lapor: grafik rasio diagnosis SKI / notifikasi 34 provinsi] --> B[Sorot 8 provinsi celah pelaporan]
  B --> C[Pilih provinsi] --> D[Alur bridging SIMRS/klinik -> SITB/SATUSEHAT: 5 langkah]
  D --> E[Contoh payload FHIR Patient/Observation/EpisodeOfCare - mock, label PROTOTIPE]
  A --> F[Catatan: rasio = indikator, bukan angka under-reporting resmi]
```

### 4.4 Lapangan — Baca

```mermaid
sequenceDiagram
  actor U as Radiografer/juri
  participant UI as Layar Baca
  participant W as Web Worker
  participant C as Cache Storage
  U->>UI: Buka modul Baca
  UI->>UI: Tampilkan galeri 20 citra contoh (skor prakomputasi)
  U->>UI: Pilih citra contoh / unggah citra
  alt model belum dimuat
    UI->>W: init(model_fp16.onnx)
    W->>C: cek cache
    C-->>W: miss -> unduh ±22 MB (progres ke UI)
  end
  UI->>W: infer(ImageBitmap)
  W->>W: grayscale -> 224 -> normalisasi -> ONNX
  W-->>UI: skor (0-1), waktu inferensi
  UI->>UI: bandingkan ambang -> RUJUK TCM / TIDAK
  U->>UI: Geser ambang (kapasitas TCM)
  UI->>UI: Se/Sp perkiraan dari kurva ROC validasi
```

Status layar Baca:

| Status | Tampilan |
|---|---|
| Model belum dimuat | Galeri tetap bisa dipakai (skor prakomputasi); tombol "Muat model AI (22 MB)" |
| Memuat | Bilah progres + "Model disimpan di perangkat untuk kunjungan berikutnya" |
| Siap | Zona unggah aktif |
| Berkas ditolak | "Gunakan PNG/JPEG ≤ 10 MB, sisi ≥ 256 px" |
| WASM tidak didukung | "Peramban tidak mendukung AI lokal; gunakan galeri contoh" |

### 4.5 Lapangan — Lacak

```mermaid
flowchart TB
  A[Pilih kab/kota Jateng] --> B[Kaskade 6 tahap - SIMULASI]
  A --> C[Daftar tertunda > 7 hari, urut hari tertunda]
  C --> D[Pilih peserta SIM-JT-xxxx] --> E{Catat tindak lanjut}
  E -->|dihubungi + dahak diambil / mulai OAT / tidak dapat dihubungi| F[RPC rpc_catat_tindak_lanjut]
  F -->|ok| G[Status diperbarui, kaskade dihitung ulang]
  F -->|kuota sesi habis| H[Pesan: batas demo tercapai, muat ulang sesi]
  A --> J[Jadwal minggu ini - dari Jadwalkan]
```

**Mesin status peserta (sintetis):**

```mermaid
stateDiagram-v2
  [*] --> disaring
  disaring --> normal: skor < ambang
  disaring --> abnormal: skor >= ambang
  abnormal --> tertunda_tcm: > 7 hari tanpa dahak
  abnormal --> dites_tcm: dahak diambil
  tertunda_tcm --> dites_tcm: dihubungi + dahak diambil
  tertunda_tcm --> hilang: tidak dapat dihubungi
  dites_tcm --> tcm_negatif
  dites_tcm --> tcm_positif
  tcm_positif --> tertunda_oat: > 7 hari tanpa OAT
  tcm_positif --> mulai_oat
  tertunda_oat --> mulai_oat
  mulai_oat --> tuntas
  mulai_oat --> putus_berobat
  normal --> [*]
  tcm_negatif --> [*]
  tuntas --> [*]
```

Transisi yang boleh dipicu dari UI demo hanya: `tertunda_tcm → dites_tcm`, `tertunda_tcm → hilang`, `abnormal → dites_tcm`, `tcm_positif/tertunda_oat → mulai_oat`. Hasil TCM dibangkitkan oleh *seed* (bukan input pengguna).

### 4.6 Lab Riset & Audit

```mermaid
flowchart LR
  V[Validasi CAD: ROC + zona TPP, Se/Sp CI, kalibrasi, DCA, ukuran sampel] --> K[Register klaim: filter label/seksi]
  K --> PR[Parameter: 55 baris + sumber]
  PR --> S[Skenario dampak SQ-S4 vs target 2030]
  S --> CE[CEA: tabel, CEAC, tornado]
  CE --> KA[DAG + register hipotesis Holm/FDR]
  KA --> U[Unduh JSON audit + REPRO sha256]
  V -.-> BJ[Batasan jujur selalu terlihat di sisi kanan]
```

## 5. Alur lintas peran

```mermaid
sequenceDiagram
  actor Dk as Dinkes
  actor Lp as Lapangan
  participant SB as Supabase (sesi demo)
  Dk->>SB: rpc_simpan_jadwal(session_id, parameter, alokasi)
  SB-->>Dk: jadwal_id
  Lp->>SB: rpc_jadwal_sesi(session_id) + select jadwal_dasar
  SB-->>Lp: jadwal minggu ini (kab, hari)
  Lp->>SB: rpc_catat_tindak_lanjut(session_id, peserta_id, aksi)
  SB-->>Lp: status baru
  Dk->>SB: rpc_kaskade(session_id, kab)
  SB-->>Dk: kaskade terbaru (gabungan seed + aksi sesi)
```

Karena tanpa login, "lintas peran" terjadi **di perangkat yang sama** (satu `session_id`). Ini disebut eksplisit di UI: "Perubahan Anda hanya terlihat di perangkat ini dan dihapus otomatis setelah 24 jam."

## 6. Status kosong, galat, & cadangan

| Situasi | Perilaku |
|---|---|
| `temu_tb.json` gagal dimuat | Layar galat penuh + tombol coba lagi (aplikasi tidak bisa jalan tanpa data inti) |
| Supabase tidak terjangkau (timeout 4 s) | `BannerCadangan`; Lacak membaca `lacak_cadangan.json`; tombol tulis nonaktif |
| Provinsi tanpa data kab/kota | Panel menyebut "Data kab/kota baru tersedia untuk Jawa Tengah di demo" |
| Nilai `null` (tidak tercapai) | Tampil "Tidak tercapai dengan laju saat ini" |
| Kuota RPC sesi habis | Pesan + tombol "Mulai sesi baru" (membuat `session_id` baru) |
| Layar sempit di Dinkes | Peta diganti tabel terurut + tombol "Lihat peta" |

## 7. Navigasi & persistensi

- Bilah atas tetap: logo (→ beranda), pemilih peran (segmented control), "Tentang data", "Tur 2 menit".
- Tab modul di bawah bilah atas (desktop), atau tab bawah (Lapangan di ponsel).
- Tombol kembali peramban berfungsi (riwayat dari perubahan *query*).
- `localStorage`: `session_id`, preferensi lapisan peta, status tur (sudah/belum).
