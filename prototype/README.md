# TEDUH-ID — Prototipe Web Interaktif (Dual-Mode PWA)

> **Kompetisi**: Kompetisi Infografis Statistika (KIS) ANAVA #21 — FMIPA Universitas Gadjah Mada  
> **Subtema**: Perubahan Iklim (*Climate Change*) · SDG 1, SDG 8, SDG 13  
> **Stack**: Vite + React 19 + TypeScript + Tailwind CSS v4 + `shadcn/ui` (`@/components/ui`) + Framer Motion + D3-Geo + Apache ECharts

## Fitur Utama

1. **Opening WebGL Depth-Map Scroll Hero (`src/components/ui/forest-passage-hero.tsx`)**
   - Aset lokal kustom *Opsi A: Dari Terik ke Teduh* (`public/assets/hero/teduh-aerial.webp` + `teduh-aerial-depth.webp` selaras piksel) — berjalan 100% offline.
   - 5 babak narasi data terverifikasi dari `CLAIMS_REGISTER_CC1.md`, `TrailLine` progres WBGT, tombol *liquid-goo* `TrailButton`, dan tombol lompat instan di `TopBar`.
2. **Lensa 1 — TEDUH Atlas & Policy Lab (Desktop / Pemda / Juri)**
   - **PETAKAN (`TeduhMap`)**: Peta 38 provinsi D3-Geo dengan saklar 5 detik (*Termometer Biasa Tmax* ⇄ *WBGT Menipu 96,8%* ⇄ *4 Klaster GMM*), *Time-Machine Scrubber* 42 tahun (1984–2025 + 2026 YTD + CMIP6 2050), 8 pin kota studi kasus, dan *Quality Gate Elevasi* (arsir biru).
   - **DIAGNOSA (`TeduhDiagnostics`)**: Kalender Heatmap 12×12 Permenaker RI No. 5/2018 (400W Berat vs 300W Sedang, Terik vs Shelter), Tren 42 tahun + Theil–Sen, Kurva Non-Stationary GEV Return Period, dan Kurva 24 Jam Hari Ini (*Live Open-Meteo × Liljegren* dengan fallback otomatis NASA POWER 2024).
   - **SIMULASI (`TeduhSimulator`)**: Simulator *zero-latency* bergaya En-ROADS untuk *Backtest* Rekor Panas 2024 (Shift + Shelter) + Kalkulator APBD BPJS TK BPU Rp 16.800/bln (merujuk preseden *Perbup Sleman No. 45/2022*) + Radar CMIP6 2050.
   - **TINDAK & AUDIT (`AuditModal` + `PolicyBriefPrint`)**: Modal *"Buka Hitungannya"* (rumus, validasi `n = 13.908`, `CLAIMS_REGISTER_CC1`, kompetitor jujur, batasan) + cetak **Policy Brief & Draf SE Disnaker 1 Halaman (PDF)**.
3. **Lensa 2 — TEDUH-Clock Lapangan (`/?mode=clock`)**
   - Antarmuka mobile 375px untuk Ojol/PKL (300W), Konstruksi (400W), dan Petani (400W) + toggle *Terik Langsung* ⇄ *Di Bawah Tenda*.
   - Panggilan opsional gratis ke **Open-Meteo** (tanpa API key) + *auto-GPS* + fallback offline otomatis.
   - **1-Tap Share Grup WhatsApp** (pilihan gaya *Indonesia / Basa Jawa / Formal K3*) + **Unduh Kartu PNG 1080×1350** (HTML5 Canvas) + panduan pertolongan pertama *heatstroke* 30 detik.

## Menjalankan Lokal

```bash
cd prototype
npm install
npm test        # Verifikasi paritas fisika Liljegren/Stull TS vs Python (< 1e-6 °C)
npm run dev     # Jalankan dev server lokal (default http://localhost:5173)
npm run build   # Kompilasi produksi TypeScript + Vite ke dist/
```

### Deep-Link Berguna (Untuk QR Code / Demo Final)
- `/` — Full WebGL Scrollytelling Hero + Atlas Kebijakan
- `/?mode=atlas&prov=DI+Yogyakarta` — Langsung masuk Atlas DIY (Tuan Rumah UGM)
- `/?mode=clock&city=yogya` — Langsung buka **TEDUH-Clock Lapangan** (ideal untuk pekerja/HP)
