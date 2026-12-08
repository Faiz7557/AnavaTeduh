# Teduh — Ekosistem 4-Peran Adaptasi Stres Panas & Proteksi Pekerja Informal Indonesia

> **Kompetisi**: Kompetisi Infografis Statistika (KIS) ANAVA #21 — FMIPA Universitas Gadjah Mada  
> **Subtema**: Perubahan Iklim (*Climate Change*) · SDG 1, SDG 8, SDG 13  
> **Stack**: Vite + React 19 + TypeScript + Tailwind CSS v4 + `shadcn/ui` (`@/components/ui`) + D3-Geo + Apache ECharts + Recharts

## Arsitektur 1 Gerbang Ekosistem + 4 Peran Eksklusif (0% Duplikasi)

Seluruh fitur dikelompokkan sesuai kewenangan regulasi Indonesia (**UU No. 23/2014**, **Permenaker RI No. 5/2018**, **Permen PUPR No. 10/2021 SMKK**, **Permenkes No. 100/2015 Pos UKK**, **Inpres No. 2/2021**, & **Perbup Sleman No. 45/2022**) tanpa login dan dengan **0 data sintetis**:

1. **Beranda Ekosistem (`EcosystemHub` · `/`)**
   - **3D Interactive WebGL Depth-Map Hero (`ForestPassageHero`)**: 8-step parallax occlusion raymarching pada foto udara tropis Indonesia + depth-map, *mouse tilt* 3D, *ground-only heat shimmer*, 5 babak cerita data, & *Thermal Contrast HUD* dengan tombol pintas 4-Role.
   - **Parallax Role Hub**: Transisi mulus ke sticky 5-tab navigation bar, 4 KPI terverifikasi, pemilih wilayah konteks aktif, **4 Kartu Role dengan scroll-parallax**, dan *Closed-Loop Protection Cycle*.
2. **Role 1 — Pembuat Kebijakan & Perencana Daerah (`PolicyWorkspace` · `/?role=kebijakan`)**
   - **2D Editorial Tropical Hero Khusus Kebijakan** (profil prioritas provinsi + 4 KPI dinamis).
   - **Ringkasan Eksekutif (`TeduhExecutiveOverview`)**: Profil nasional 38 provinsi vs provinsi aktif.
   - **Peta Kontras 38 Provinsi (`TeduhMap`)**: Saklar 5 detik (*Termometer Biasa Tmax* ⇄ *WBGT Menipu 96,8%* ⇄ *4 Klaster GMM*), *Time-Machine* 42 tahun (`1984–2025 → 2026 YTD → CMIP6 2050`), dan arsir *Quality Gate Elevasi*.
   - **Matriks Prioritas & Resep Kewenangan (`PolicyPriorityMatrix`)**: Triase 38 provinsi dengan pemisahan mandat **Disnaker Provinsi (K3)** vs **Pemda Kab/Kota & PPK (SMKK & Subsidi BPU)**.
   - **Simulator & Bauran Pendanaan BPU (`TeduhSimulator`)**: *Backtest* 2024 (Shift + Shelter) + pilihan tarif **Reguler Rp 16.800/bln** vs **Diskon 50% Ojol/Informal Rp 8.400/bln** + bauran 4 kanal (**APBD / DBHCHT / Dana Desa / CSR SERTAKAN**) + cetak **Policy Brief PDF 1 Halaman** (`PolicyBriefPrint`).
3. **Role 2 — Koordinator Lapangan & Penggerak Ekosistem (`CoordinatorWorkspace` · `/?role=koordinator`)**
   - **3 Sub-Peran (*The Missing Middle*)**: *Mandor & Petugas SMKK Proyek (400W)* · *Komunitas Ojol, Aplikator & CSR (300W)* · *Gapoktan, PPL & Kader Pos UKK (400W)*.
   - **Crew Ops & Hydration Planner**: Menghitung kebutuhan liter air, jumlah galon 19L, sachet oralit/elektrolit, dampak naungan pada WLF, checklist apel pagi interaktif, dan salin **Lembar Toolbox Briefing K3**.
   - **Kalender Shift Musiman 12×12 Permenaker 5/2018**: Peta risiko jam × bulan dengan toggle *Shelter -80% Radiasi*.
   - **Studio Broadcast WA & Kartu PNG 1080×1350**: 3 gaya bahasa (*Indonesia / Basa Jawa / Formal K3*) yang otomatis menyertakan *deep-link* ke Mode Pekerja.
   - **Kalkulator BPU Kolektif / SERTAKAN CSR**: Biaya bulanan & tahunan perlindungan kolektif untuk `N` kru/anggota binaan.
4. **Role 3 — Pekerja Informal Luar Ruang (`TeduhClockMobile` · `/?role=pekerja`)**
   - Antarmuka *mobile-first* berbeban kognitif rendah (*3-Second Glance*): GPS 1-ketuk, pilih profesi (*Ojol/PKL 300W · Proyek 400W · Petani 400W*), saklar **Di Terik ⇄ Di Bawah Teduh**, strip 12 jam aman, dan 3 saran sektor anti-penalti nafkah.
   - **Triase Cek Kondisi Tubuh 30 Detik Interaktif**: Checklist gejala deterministik dengan langkah P3K spesifik & rujukan cepat **Darurat 119 / 112** dan Puskesmas/Pos UKK.
   - **Kartu Hak Proteksi & Dampak Upah Pribadi**: Estimasi erosi upah di provinsi pekerja dibanding iuran BPU mulai Rp 280–560/hari + jalur daftar mandiri (JMO) atau subsidi gratis Pemda/Desa.
5. **Role 4 — Lab Sains, Validasi & Audit K3 (`ScienceAuditWorkspace` · `/?role=riset`)**
   - **Validasi 2024 & Grafik Ilmiah**: `n = 13.908` (`r = 0,981`, `RMSE = 0,50°C` vs Naif `1,56°C`), Kurva **GEV Non-Stasioner (1984 vs 2025)**, **Tren 42 Tahun Hamed–Rao Mann–Kendall**, Kurva Teknis 24 Jam, dan parameter mentah (`μ₀, μ₁, σ, ξ, LISA`).
   - **Sandbox Fisika WBGT Stull–Liljegren Interaktif**: Slider meteorologi + pemuat kasus uji referensi Python dengan bukti paritas `< 10⁻⁶ °C`.
   - **Audit Quality Gate Elevasi, 11 Claims Register Interaktif, Peta Kompetitor Jujur, Batasan Pilot Sleman–UGM**, & tombol **Ekspor CSV 38 Provinsi / JSON Audit**.

## Menjalankan Lokal

```bash
cd prototype
npm install
npm test        # Verifikasi paritas fisika Liljegren/Stull TS vs Python + helper 4-Role
npm run dev     # Jalankan dev server lokal (default http://localhost:5173)
npm run build   # Kompilasi produksi TypeScript + Vite ke dist/
```

### Deep-Link Berguna (QR Code / Demo Final)
- `/` — Beranda Ekosistem (*Role Hub*)
- `/?role=kebijakan&prov=DI+Yogyakarta&city=yogya` — Role 1 Kebijakan DIY (Tuan Rumah UGM)
- `/?role=koordinator&prov=DI+Yogyakarta&city=yogya&job=konstruksi` — Role 2 Mandor / Koordinator Lapangan
- `/?role=pekerja&prov=DI+Yogyakarta&city=yogya&job=ojol` — Role 3 TEDUH-Clock 3 Detik (Mobile Pekerja)
- `/?role=riset&prov=DI+Yogyakarta&city=yogya` — Role 4 Lab Sains, Sandbox Fisika & Audit
