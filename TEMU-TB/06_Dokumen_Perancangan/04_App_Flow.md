# 04 · App Flow Document — TEMU-TB v2.0

> Seri dokumen: [00 Statement of Intent v2](00_STATEMENT_OF_INTENT_V2.md) · [01 PRD v2](01_PRD.md) · [02 TRD](02_TRD.md) · [03 Design Brief](03_Design_Brief.md) · **04 App Flow v2** · [05 Backend Schema](05_Backend_Schema.md) · [06 Implementation Plan](06_Implementation_Plan.md)

---

## 1. Peta Situs v2.0 (2 Peran Operasional + 1 Halaman Lampiran Audit)

```mermaid
flowchart TB
  QR([QR Poster A3]) --> B[Beranda + HeroLungs3D Bersih]
  B --> D[Peran Dinkes]
  B --> L[Peran Lapangan]
  B -.-> A[Lampiran & Audit Data — 1 Halaman Tunggal]
  B --> TD[Dialog Tentang Data]
  D --> D1["Petakan (6 Segmen MATCH + DOB Papua Fix)"]
  D --> D2["Prioritaskan (Bayes + Gravitasi Lintas Batas + Audit TC>100%)"]
  D --> D3["Jadwalkan (MILP Adil v2b + NNS + Batas TCM)"]
  D --> D4["Lapor (Audit Rekonsiliasi DPPM 30 Faskes + FHIR)"]
  L --> L1["Baca (WHO Gates + Profil CAD-Agnostic + 3-Zona + OOD Browser)"]
  L --> L2["Lacak (Kaskade 6 Bln + Skor LTFU + TPT 3HP + Papua 3T)"]
  D1 -->|Segmen E Papua| L2
  D2 -->|Bridge Lintas Batas & Solo Raya| D3
  D3 -->|Simpan Jadwal Sesi| L2
  L1 -->|Kirim ke Antrean Lacak| L2
```

## 2. Skema URL (*deep link*)

| Parameter | Nilai | Contoh |
|---|---|---|
| `peran` | `dinkes` · `lapangan` · `audit` (alias kompatibel `lab` → `audit`; kosong = `beranda`) | `?peran=dinkes` |
| `modul` | Dinkes: `petakan` · `prioritaskan` · `jadwalkan` · `lapor`; Lapangan: `baca` · `lacak`; Audit (anchor seksi): `validasi` · `skenario` · `cea` · `kausal` · `milp_ltfu` · `klaim` · `parameter` · `unduh` | `?peran=lapangan&modul=baca` |
| `lapisan` | `match` (bawaan) · `hilang` · `celah` · `tipologi` · `lisa` (Petakan) | `&lapisan=match` |
| `prov` | Nama provinsi | `&prov=Papua%20Pegunungan` |
| `kab` | Nama kab/kota Jateng atau `9700` (Simulasi Papua Pegunungan 3T) | `&kab=9700` |
| `u`, `h`, `c` | Parameter armada Jadwalkan (unit, hari, kapasitas/hari) | `&u=4&h=220&c=150` |

## 3. Alur Lintas Modul Utama (End-to-End)

1. **Petakan → Lacak Papua 3T / Prioritaskan / Lapor**: memilih provinsi menampilkan Kartu Paket Intervensi MATCH (A–F). `Papua Pegunungan` (Segmen E, DOB 2022) langsung menawarkan tombol ke `Lacak` simulasi 3T (`?peran=lapangan&modul=lacak&kab=9700`), provinsi Segmen A ke `Lapor`, dan `Jawa Tengah` ke `Prioritaskan`.
2. **Prioritaskan → Jadwalkan**: saklar *Koreksi Lintas Batas (6 Kota Surplus)* dan *Solo Raya* disimpan di `localStorage` (`temu_tb_prioritas_bridge`) dan otomatis diterapkan saat berpindah ke `Jadwalkan`.
3. **Jadwalkan → Lacak (Tab Jadwal)**: klik *Simpan jadwal ke sesi Lapangan* menyimpan jadwal MILP ke Supabase (bila tersambung) sekaligus `localStorage` sesi perangkat sehingga langsung muncul di `Lapangan → Lacak → Jadwal`.
4. **Baca → Lacak (Handoff Pasien Anonim)**: setelah melewati Gerbang Klinis WHO (usia `≥15` atau blokir jalur anak `<15`), Gerbang OOD Browser (Canvas 2D), dan Triase 3-Zona berbasis skor kalibrasi Platt, petugas menekan *Kirim ke Antrean Lacak* untuk menambahkan kode anonim `SIM-BC-XXX` ke puncak antrean `Lacak`.
5. **TCM+ → Pemicu Investigasi Kontak & TPT 3HP**: pencatatan mulai OAT di `Lacak` memicu pengingat pendaftaran ±4 kontak serumah ke jalur klinis anak (`<15 th`) dan jalur CXR dewasa (`≥15 th`) menuju TPT 3HP.
