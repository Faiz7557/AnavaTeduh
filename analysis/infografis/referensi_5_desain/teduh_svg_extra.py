"""
Additional bespoke precision SVG diagrams & illustrations for TEDUH-ID's 5 visual styles.
Strictly adheres to the Tropical Vibes Palette and verified CLAIMS_REGISTER_CC1 data.
"""
from __future__ import annotations

import math
from teduh_svg_kit import PAL, TeduhData


def svg_formal_informal_bar(width: int = 440, height: int = 86, theme: str = "light") -> str:
    ink = PAL["lagoon"] if theme == "light" else PAL["white"]
    muted = PAL["ink_soft"] if theme == "light" else PAL["seafoam"]
    bw = width - 8
    w_inf = bw * 0.578
    w_for = bw - w_inf - 4
    return f'''<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg">
  <text x="4" y="14" fill="{PAL['coral'] if theme=='light' else PAL['blush']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="11">PEKERJA INFORMAL · 57,80% (&gt;80 Juta)</text>
  <text x="{width-4}" y="14" text-anchor="end" fill="{PAL['teal'] if theme=='light' else PAL['aqua']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="10.5">FORMAL · 42,20%</text>
  <rect x="4" y="22" width="{w_inf:.1f}" height="34" rx="8" fill="{PAL['coral']}"/>
  <rect x="{4 + w_inf + 4:.1f}" y="22" width="{w_for:.1f}" height="34" rx="8" fill="{PAL['teal']}"/>
  <text x="{4 + w_inf/2:.1f}" y="43.5" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="14">57,80%</text>
  <text x="{4 + w_inf + 4 + w_for/2:.1f}" y="43.5" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="13">42,20%</text>
  <!-- Worker silhouettes dot meter -->
  <text x="4" y="72" fill="{muted}" font-family="Poppins,sans-serif" font-size="9.2" font-weight="600">Dibayar harian &amp; terpapar terik langsung: konstruksi, tani, ojol, PKL (BPS Sakernas 2025)</text>
</svg>'''


def svg_deceptive_days_bar(width: int = 460, height: int = 104, theme: str = "light") -> str:
    ink = PAL["lagoon"] if theme == "light" else PAL["white"]
    muted = PAL["ink_soft"] if theme == "light" else PAL["seafoam"]
    track = "#DCEEEB" if theme == "light" else "rgba(255,255,255,0.12)"
    bw = width - 16
    w_tot = bw * (330.3 / 366.0)
    w_dec = bw * (319.7 / 366.0)
    return f'''<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg">
  <text x="4" y="13" fill="{ink}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.8">Total Hari Bahaya WBGT &gt; 27,5°C (2024)</text>
  <text x="{width-4}" y="13" text-anchor="end" fill="{PAL['teal'] if theme=='light' else PAL['aqua']}" font-family="PlexMono,monospace" font-weight="700" font-size="10">330,3 hr/thn</text>
  <rect x="4" y="19" width="{bw}" height="22" rx="6" fill="{track}"/>
  <rect x="4" y="19" width="{w_tot:.1f}" height="22" rx="6" fill="{PAL['teal']}"/>
  <text x="14" y="33.5" fill="#fff" font-family="Poppins,sans-serif" font-weight="700" font-size="8.8">Rata-rata 38 Prov (Kalbar, Jambi, Riau: 366 hr penuh)</text>

  <text x="4" y="59" fill="{PAL['magenta'] if theme=='light' else PAL['blush']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="9.8">“Hari Termometer Menipu” (Tmax ≤ 33°C tapi WBGT &gt; 27,5°C)</text>
  <text x="{width-4}" y="59" text-anchor="end" fill="{PAL['magenta'] if theme=='light' else PAL['blush']}" font-family="PlexMono,monospace" font-weight="700" font-size="10.5">319,7 hr (96,8%)</text>
  <rect x="4" y="65" width="{bw}" height="24" rx="6" fill="{track}"/>
  <rect x="4" y="65" width="{w_dec:.1f}" height="24" rx="6" fill="{PAL['magenta']}"/>
  <text x="14" y="80.5" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.2">96,8% LUPUT DARI PERINGATAN TERMOMETER BIASA!</text>
</svg>'''


def svg_concentration_bars(width: int = 440, height: int = 76, theme: str = "light") -> str:
    ink = PAL["lagoon"] if theme == "light" else PAL["white"]
    track = "#DCEEEB" if theme == "light" else "rgba(255,255,255,0.14)"
    bw = width - 175
    return f'''<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg">
  <rect x="2" y="8" width="{bw}" height="22" rx="6" fill="{track}"/>
  <rect x="2" y="8" width="{bw*0.50:.1f}" height="22" rx="6" fill="{PAL['mango']}"/>
  <text x="{bw*0.25:.1f}" y="22.5" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="10.5">50%</text>
  <text x="{bw+10}" y="23" fill="{ink}" font-family="Poppins,sans-serif" font-weight="700" font-size="9.6">19 Provinsi Klaster 2</text>

  <rect x="2" y="42" width="{bw}" height="24" rx="6" fill="{track}"/>
  <rect x="2" y="42" width="{bw*0.817:.1f}" height="24" rx="6" fill="{PAL['coral']}"/>
  <text x="{bw*0.41:.1f}" y="58" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="11.5">81,7%</text>
  <text x="{bw+10}" y="57.5" fill="{PAL['coral'] if theme=='light' else PAL['blush']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.6">Potensi Kerugian Upah</text>
</svg>'''


def svg_bpu_vs_loss_bar(width: int = 440, height: int = 88, theme: str = "light") -> str:
    ink = PAL["lagoon"] if theme == "light" else PAL["white"]
    muted = PAL["ink_soft"] if theme == "light" else PAL["seafoam"]
    track = "#DCEEEB" if theme == "light" else "rgba(255,255,255,0.14)"
    bw = width - 130
    w_bpu = max(16.0, bw * (6.73 / 201.8))
    w_sav = bw * (183.1 / 201.8)
    w_los = bw
    return f'''<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg">
  <text x="2" y="16" fill="{PAL['teal'] if theme=='light' else PAL['aqua']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.2">Subsidi BPU/thn</text>
  <rect x="122" y="5" width="{bw}" height="16" rx="5" fill="{track}"/>
  <rect x="122" y="5" width="{w_bpu:.1f}" height="16" rx="5" fill="{PAL['teal']}"/>
  <text x="{128 + w_bpu:.1f}" y="16.5" fill="{PAL['teal'] if theme=='light' else PAL['aqua']}" font-family="PlexMono,monospace" font-weight="700" font-size="9.5">Rp 6,73 T (Rp 16.800/bln)</text>

  <text x="2" y="45" fill="{PAL['olive'] if theme=='light' else PAL['seafoam']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.2">Hemat Produktiv.</text>
  <rect x="122" y="34" width="{bw}" height="16" rx="5" fill="{track}"/>
  <rect x="122" y="34" width="{w_sav:.1f}" height="16" rx="5" fill="{PAL['olive']}"/>
  <text x="{122 + w_sav - 8:.1f}" y="45.5" text-anchor="end" fill="#fff" font-family="PlexMono,monospace" font-weight="700" font-size="9.0">Rp 183,1 T/thn (27× BPU)</text>

  <text x="2" y="74" fill="{PAL['coral'] if theme=='light' else PAL['blush']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.2">Erosi Upah 2024</text>
  <rect x="122" y="63" width="{bw}" height="16" rx="5" fill="{track}"/>
  <rect x="122" y="63" width="{w_los:.1f}" height="16" rx="5" fill="{PAL['coral']}"/>
  <text x="{122 + w_los - 8:.1f}" y="74.5" text-anchor="end" fill="#fff" font-family="PlexMono,monospace" font-weight="700" font-size="9.0">Rp 201,8 T/thn (30× BPU)</text>
</svg>'''


def svg_cluster_donut_compact(size: int = 136, theme: str = "light") -> str:
    """Compact donut showing 38 provinces split across 4 GMM clusters (19, 14, 3, 2)."""
    cx = cy = size / 2
    r = size * 0.36
    circ = 2 * math.pi * r
    segs = [
        (19 / 38, PAL["coral"]),
        (14 / 38, PAL["mango"]),
        (3 / 38, PAL["teal"]),
        (2 / 38, PAL["seafoam"]),
    ]
    ink = PAL["lagoon"] if theme == "light" else "#FFFFFF"
    out = [f'<svg width="{size}" height="{size}" viewBox="0 0 {size} {size}" xmlns="http://www.w3.org/2000/svg">']
    offset = 0.0
    for frac, col in segs:
        dl = circ * frac - 2.2
        out.append(
            f'<circle cx="{cx}" cy="{cy}" r="{r:.1f}" fill="none" stroke="{col}" stroke-width="18" '
            f'stroke-dasharray="{dl:.2f} {circ:.2f}" stroke-dashoffset="{-offset:.2f}" transform="rotate(-90 {cx} {cy})"/>'
        )
        offset += circ * frac
    out.append(f'<text x="{cx}" y="{cy-2}" text-anchor="middle" fill="{ink}" font-family="Montserrat,sans-serif" font-weight="900" font-size="20">38</text>')
    out.append(f'<text x="{cx}" y="{cy+14}" text-anchor="middle" fill="{PAL["teal"] if theme=="light" else PAL["seafoam"]}" font-family="Poppins,sans-serif" font-weight="700" font-size="8.8">PROVINSI</text>')
    out.append('</svg>')
    return "".join(out)


def svg_cyclic_teduh_flow(width: int = 780, height: int = 345) -> str:
    """
    Poster 03 (High-Contrast Magazine) signature illustrated cyclic workflow diagram:
    Sun/Satellite WBGT -> TEDUH Engine -> Shift & Shelter -> BPJS BPU -> Calibration Loop.
    """
    return f'''<svg width="{width}" height="{height}" viewBox="0 0 780 345" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="cfBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#063B4D"/>
      <stop offset="55%" stop-color="#085368"/>
      <stop offset="100%" stop-color="#0A7686"/>
    </linearGradient>
    <linearGradient id="cfSun" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="{PAL['mango']}"/>
      <stop offset="100%" stop-color="{PAL['magenta']}"/>
    </linearGradient>
  </defs>
  <rect width="780" height="345" rx="16" fill="url(#cfBg)"/>
  <!-- Subtle palm silhouette watermark top-right -->
  <g opacity="0.12" fill="{PAL['seafoam']}">
    <path d="M740 12 C690 25 655 60 640 104 C676 75 706 60 740 52 Z"/>
    <path d="M760 28 C714 58 688 94 680 140 C708 106 734 86 764 74 Z"/>
  </g>

  <!-- LEFT ILLUSTRATED VERTICAL MODULE: Tropical City + Cooling Shelter Tower -->
  <g transform="translate(22, 24)">
    <!-- Satellite beam -->
    <circle cx="62" cy="24" r="16" fill="url(#cfSun)"/>
    <path d="M62 42 L34 94 M62 42 L62 94 M62 42 L90 94" stroke="{PAL['blush']}" stroke-width="1.6" stroke-dasharray="3,3" stroke-opacity="0.75"/>
    <rect x="16" y="4" width="92" height="15" rx="7" fill="{PAL['magenta']}"/>
    <text x="62" y="14.5" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="8">NASA + BMKG WBGT</text>

    <!-- Stylized Tropical Urban Block with Shaded Canopy -->
    <rect x="8" y="96" width="114" height="196" rx="12" fill="#042936" stroke="{PAL['aqua']}" stroke-width="1.8"/>
    <!-- Vertical thermal bar indicator -->
    <rect x="20" y="114" width="24" height="142" rx="12" fill="#0A4D61"/>
    <rect x="24" y="118" width="16" height="44" rx="8" fill="{PAL['magenta']}"/>
    <rect x="24" y="166" width="16" height="40" rx="8" fill="{PAL['mango']}"/>
    <rect x="24" y="210" width="16" height="42" rx="8" fill="{PAL['aqua']}"/>
    <text x="54" y="135" fill="{PAL['blush']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9">10–14 STOP</text>
    <text x="54" y="148" fill="#fff" font-family="Poppins,sans-serif" font-size="7.8">&gt;30,5°C WBGT</text>
    <text x="54" y="182" fill="{PAL['mango']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9">WASPADA</text>
    <text x="54" y="195" fill="#fff" font-family="Poppins,sans-serif" font-size="7.8">27,5–29,0°C</text>
    <text x="54" y="229" fill="{PAL['aqua']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9">AMAN PAGI</text>
    <text x="54" y="242" fill="{PAL['seafoam']}" font-family="Poppins,sans-serif" font-size="7.8">06–11 + 15–17</text>

    <rect x="18" y="264" width="94" height="18" rx="9" fill="{PAL['olive']}"/>
    <text x="65" y="276" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="8">-82,4% BAHAYA</text>
  </g>

  <!-- RIGHT: 5 Connected T.E.D.U.H. Flow Cards with Curved Arrows -->
  <!-- Step 1: TELUSURI -->
  <g transform="translate(178, 22)">
    <rect width="276" height="68" rx="12" fill="#FFFFFF" fill-opacity="0.96"/>
    <rect width="46" height="68" rx="12" fill="{PAL['magenta']}"/>
    <text x="23" y="41" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="22">T</text>
    <text x="58" y="22" fill="{PAL['lagoon']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="11.5">TELUSURI · Sensor &amp; TEDUH-Map</text>
    <text x="58" y="38" fill="{PAL['ink_soft']}" font-family="Poppins,sans-serif" font-size="9.2">Pantau WBGT harian (bukan suhu kering)</text>
    <text x="58" y="52" fill="{PAL['magenta']}" font-family="Poppins,sans-serif" font-weight="700" font-size="8.8">Tangkap 96,8% hari bahaya yang luput</text>
  </g>

  <!-- Step 2: EVALUASI -->
  <g transform="translate(476, 22)">
    <rect width="280" height="68" rx="12" fill="#FFFFFF" fill-opacity="0.96"/>
    <rect width="46" height="68" rx="12" fill="{PAL['coral']}"/>
    <text x="23" y="41" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="22">E</text>
    <text x="58" y="22" fill="{PAL['lagoon']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="11.5">EVALUASI · Permenaker 5/2018</text>
    <text x="58" y="38" fill="{PAL['ink_soft']}" font-family="Poppins,sans-serif" font-size="9.2">Cocokkan beban kerja 300W/400W + elevasi</text>
    <text x="58" y="52" fill="{PAL['coral']}" font-family="Poppins,sans-serif" font-weight="700" font-size="8.8">Quality Gate cegah salah sasaran anggaran</text>
  </g>

  <!-- Step 3: DORONG SHIFT & SHELTER -->
  <g transform="translate(178, 126)">
    <rect width="578" height="74" rx="12" fill="#E9F8F7" stroke="{PAL['aqua']}" stroke-width="2"/>
    <rect width="50" height="74" rx="12" fill="{PAL['teal']}"/>
    <text x="25" y="45" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="24">D</text>
    <text x="64" y="24" fill="{PAL['lagoon']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="12">DORONG SHIFT PAGI &amp; SHELTER TEDUH (Inti Aksi Lapangan)</text>
    <text x="64" y="42" fill="{PAL['ink_soft']}" font-family="Poppins,sans-serif" font-size="8.7">Kerja pagi 06.00–11.00 + 15.00–17.00 · Pasang shelter penahan 80% radiasi + air minum (ojol, pasar, proyek).</text>
    <text x="64" y="59" fill="{PAL['teal']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.5">Backtest 2024: Pangkas -82,4% jam bahaya nasional · -93,8% di Yogyakarta/Sleman (UGM)!</text>
  </g>

  <!-- Step 4: UPGRADE BPU -->
  <g transform="translate(178, 236)">
    <rect width="276" height="78" rx="12" fill="#FFFFFF" fill-opacity="0.96"/>
    <rect width="46" height="78" rx="12" fill="{PAL['mango']}"/>
    <text x="23" y="46" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="22">U</text>
    <text x="58" y="22" fill="{PAL['lagoon']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="11.5">UPGRADE PROTEKSI BPU</text>
    <text x="58" y="39" fill="{PAL['ink_soft']}" font-family="Poppins,sans-serif" font-size="9.2">Subsidi APBD/CSR BPJS TK BPU Klaster 1–2</text>
    <text x="58" y="55" fill="{PAL['mango']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.5">Rp 16.800/bln (setara seporsi makan siang)</text>
    <text x="58" y="68" fill="{PAL['ink_soft']}" font-family="Poppins,sans-serif" font-size="8.4">Total Rp 6,73 T/thn vs hemat Rp 183,1 T/thn</text>
  </g>

  <!-- Step 5: HITUNG ULANG -->
  <g transform="translate(476, 236)">
    <rect width="280" height="78" rx="12" fill="#FFFFFF" fill-opacity="0.96"/>
    <rect width="46" height="78" rx="12" fill="{PAL['olive']}"/>
    <text x="23" y="46" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="22">H</text>
    <text x="58" y="22" fill="{PAL['lagoon']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="11.5">HITUNG ULANG · Kalibrasi</text>
    <text x="58" y="39" fill="{PAL['ink_soft']}" font-family="Poppins,sans-serif" font-size="9.2">Kalibrasi lokal stasiun BMKG &amp; puskesmas</text>
    <text x="58" y="55" fill="{PAL['olive']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.2">Validasi fisik r = 0,981 · RMSE 0,50°C</text>
    <text x="58" y="68" fill="{PAL['ink_soft']}" font-family="Poppins,sans-serif" font-size="8.4">Siap uji pilot koridor Sleman/Yogyakarta</text>
  </g>

  <!-- Connecting flow arrows -->
  <g stroke="{PAL['aqua']}" stroke-width="2.4" fill="none" stroke-linecap="round">
    <path d="M144 194 H172"/><path d="M454 56 H472"/>
    <path d="M616 90 V120"/><path d="M316 200 V230"/><path d="M454 275 H472"/>
  </g>
  <g fill="{PAL['aqua']}">
    <polygon points="177,194 169,189 169,199"/>
    <polygon points="476,56 468,51 468,61"/>
    <polygon points="616,125 611,117 621,117"/>
    <polygon points="316,235 311,227 321,227"/>
    <polygon points="476,275 468,270 468,280"/>
  </g>
</svg>'''


def svg_isometric_staircase_4step(width: int = 560, height: int = 278) -> str:
    """Poster 04 (Dual-Tone Systems Atlas) 3D stepped staircase showing how TEDUH-ID determines priority & protection."""
    steps = [
        ("01", "TELUSURI WBGT", "NASA POWER + BMKG + BPS\n38 Prov & 8 Kota Jam-Jaman", 40, 210, PAL["lagoon"], PAL["teal"]),
        ("02", "EVALUASI FISIKA", "Stull+Liljegren (r=0,981)\n& Quality Gate Elevasi", 132, 162, PAL["teal"], PAL["aqua"]),
        ("03", "SHIFT & SHELTER", "Kerja Pagi 06–11 + 15–17\n-82,4% jam bahaya (Yogya -93,8%)", 224, 114, PAL["olive"], "#89B056"),
        ("04", "PROTEKSI BPU", "Subsidi Rp 16.800/bln\nKlaster 1 & 2 + Radar CMIP6", 316, 66, PAL["coral"], PAL["peach"]),
    ]
    out = [f'<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg">']
    # Draw from bottom-left (01) to top-right (04)
    for num, title, desc, x, y, dark_c, top_c in steps:
        lines = desc.split("\n")
        # Isometric block
        out.append(f'<polygon points="{x},{y} {x+98},{y-26} {x+164},{y-4} {x+66},{y+22}" fill="{top_c}" stroke="#fff" stroke-width="1.2"/>')
        out.append(f'<polygon points="{x},{y} {x+66},{y+22} {x+66},{y+54} {x},{y+32}" fill="{dark_c}" stroke="#fff" stroke-width="1"/>')
        out.append(f'<polygon points="{x+66},{y+22} {x+164},{y-4} {x+164},{y+28} {x+66},{y+54}" fill="{dark_c}" fill-opacity="0.82" stroke="#fff" stroke-width="1"/>')
        out.append(f'<text x="{x+82}" y="{y+1}" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="18">{num}</text>')

    # Crisp annotated callout boxes around the staircase (zero overlap, clean right margin!)
    callouts = [
        (6,   8,  "01 · Data Aggregation", "636.120 baris (1981–2026) & 404.064 jam 2024.", PAL["lagoon"]),
        (6,   62, "02 · WBGT & Quality Gate", "Validasi r=0,981 · Papua Peg. (0 hr) dipisahkan.", PAL["teal"]),
        (316, 174,"03 · Shift Pagi + Shelter", "Pangkas -82,4% jam bahaya (Yogya -93,8%).", PAL["olive"]),
        (316, 224,"04 · Proteksi APBD BPU", "Subsidi Rp 16.800/bln (6,73 T vs hemat 183,1 T).", PAL["coral"]),
    ]
    for cx, cy, ct, cd, acc in callouts:
        out.append(f'<rect x="{cx}" y="{cy}" width="242" height="44" rx="8" fill="#FFFFFF" stroke="{acc}" stroke-width="1.6"/>')
        out.append(f'<rect x="{cx}" y="{cy}" width="6" height="44" rx="3" fill="{acc}"/>')
        out.append(f'<text x="{cx+13}" y="{cy+16}" fill="{acc}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.4">{ct}</text>')
        out.append(f'<text x="{cx+13}" y="{cy+31}" fill="{PAL["lagoon"]}" font-family="Poppins,sans-serif" font-size="7.9">{cd}</text>')
    out.append('</svg>')
    return "".join(out)


def svg_preprocessing_cycle(width: int = 430, height: int = 195) -> str:
    """Poster 04 crisp 4-node circular WBGT physics & modeling pipeline."""
    cx, cy = 215, 98
    return f'''<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg">
  <circle cx="{cx}" cy="{cy}" r="50" fill="none" stroke="{PAL['aqua']}" stroke-width="5" stroke-dasharray="14,6"/>
  <circle cx="{cx}" cy="{cy}" r="30" fill="{PAL['lagoon']}"/>
  <text x="{cx}" y="{cy-3}" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="11">WBGT</text>
  <text x="{cx}" y="{cy+11}" text-anchor="middle" fill="{PAL['seafoam']}" font-family="PlexMono,monospace" font-weight="600" font-size="8.2">r = 0,981</text>

  <!-- 4 outer cards -->
  <rect x="4" y="10" width="148" height="72" rx="9" fill="#FFFFFF" stroke="{PAL['teal']}" stroke-width="1.4"/>
  <text x="14" y="27" fill="{PAL['teal']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="9.5">1. COLLECT</text>
  <text x="14" y="41" fill="{PAL['lagoon']}" font-family="Poppins,sans-serif" font-size="8.1">NASA POWER 42 thn,</text>
  <text x="14" y="53" fill="{PAL['lagoon']}" font-family="Poppins,sans-serif" font-size="8.1">BPS Sakernas, UMP,</text>
  <text x="14" y="65" fill="{PAL['lagoon']}" font-family="Poppins,sans-serif" font-size="8.1">CMIP6 &amp; BMKG.</text>

  <rect x="278" y="10" width="148" height="72" rx="9" fill="#FFFFFF" stroke="{PAL['coral']}" stroke-width="1.4"/>
  <text x="288" y="27" fill="{PAL['coral']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="9.5">2. PHYSICS WBGT</text>
  <text x="288" y="41" fill="{PAL['lagoon']}" font-family="Poppins,sans-serif" font-size="8.1">Stull (2011) + Liljegren</text>
  <text x="288" y="53" fill="{PAL['lagoon']}" font-family="Poppins,sans-serif" font-size="8.1">RMSE 0,50°C vs jam-jaman</text>
  <text x="288" y="65" fill="{PAL['lagoon']}" font-family="Poppins,sans-serif" font-size="8.1">(n = 13.908 prov-hari).</text>

  <rect x="4" y="112" width="148" height="72" rx="9" fill="#FFFFFF" stroke="{PAL['olive']}" stroke-width="1.4"/>
  <text x="14" y="129" fill="{PAL['olive']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="9.5">4. ACTIONIZE</text>
  <text x="14" y="143" fill="{PAL['lagoon']}" font-family="Poppins,sans-serif" font-size="8.1">Permenaker 5/2018:</text>
  <text x="14" y="155" fill="{PAL['lagoon']}" font-family="Poppins,sans-serif" font-size="8.1">27,5° Berat · 29° Bahaya</text>
  <text x="14" y="167" fill="{PAL['lagoon']}" font-family="Poppins,sans-serif" font-size="8.1">30,5° Stop-Work Kritis.</text>

  <rect x="278" y="112" width="148" height="72" rx="9" fill="#FFFFFF" stroke="{PAL['mango']}" stroke-width="1.4"/>
  <text x="288" y="129" fill="{PAL['mango']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="9.5">3. CLUSTER &amp; GATE</text>
  <text x="288" y="143" fill="{PAL['lagoon']}" font-family="Poppins,sans-serif" font-size="8.1">GMM k=4 (BIC=230,06)</text>
  <text x="288" y="155" fill="{PAL['lagoon']}" font-family="Poppins,sans-serif" font-size="8.1">+ Quality Gate Elevasi</text>
  <text x="288" y="167" fill="{PAL['lagoon']}" font-family="Poppins,sans-serif" font-size="8.1">(Wamena 1.650 m = 0 hr).</text>

  <!-- Connector ticks -->
  <line x1="152" y1="54" x2="174" y2="68" stroke="{PAL['teal']}" stroke-width="2"/>
  <line x1="278" y1="54" x2="256" y2="68" stroke="{PAL['coral']}" stroke-width="2"/>
  <line x1="152" y1="142" x2="174" y2="128" stroke="{PAL['olive']}" stroke-width="2"/>
  <line x1="278" y1="142" x2="256" y2="128" stroke="{PAL['mango']}" stroke-width="2"/>
</svg>'''


def svg_top_vs_bottom_pillars(data: TeduhData, width: int = 530, height: int = 232) -> str:
    """Poster 04 vertical pillar chart comparing Top 4 Extreme Exposure vs Bottom 2 Quality Gate Elevation provinces."""
    items = [
        ("Kalbar", 366, "Klaster 2", PAL["magenta"]),
        ("Riau", 366, "Klaster 2", PAL["coral"]),
        ("Jambi", 366, "Klaster 2", PAL["coral"]),
        ("Jatim", 363, "Rp 27,1 T", PAL["mango"]),
        ("Jabar*", 128, "710 m", PAL["teal"]),
        ("Papua Brt", 50, "Gate", PAL["aqua"]),
        ("Papua Peg.", 0, "1.650 m", PAL["lagoon"]),
    ]
    pl, pr, pt, pb = 22, 16, 36, 48
    cw, ch = width - pl - pr, height - pt - pb
    step = cw / len(items)
    bw = step * 0.62

    out = [f'<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg">']
    # Top split indicator pills
    out.append(f'<rect x="{pl}" y="4" width="{step*4 - 8:.1f}" height="20" rx="10" fill="{PAL["coral"]}"/>')
    out.append(f'<text x="{pl + step*2 - 4:.1f}" y="17.5" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="9">4 PROVINSI PAPARAN TERTINGGI (HARI &gt;27,5°C)</text>')
    out.append(f'<rect x="{pl + step*4 + 4:.1f}" y="4" width="{step*3 - 4:.1f}" height="20" rx="10" fill="{PAL["lagoon"]}"/>')
    out.append(f'<text x="{pl + step*5.5 + 2:.1f}" y="17.5" text-anchor="middle" fill="{PAL["seafoam"]}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9">TRANSISI &amp; QUALITY GATE</text>')

    for i, (lbl, val, tag, col) in enumerate(items):
        x = pl + i * step + (step - bw) / 2
        bh = max(6.0, val / 380.0 * ch)
        by = pt + ch - bh
        out.append(f'<rect x="{x:.1f}" y="{by:.1f}" width="{bw:.1f}" height="{bh:.1f}" rx="6" fill="{col}"/>')
        out.append(f'<text x="{x+bw/2:.1f}" y="{by-6:.1f}" text-anchor="middle" fill="{col}" font-family="Montserrat,sans-serif" font-weight="900" font-size="11">{val} hr</text>')
        out.append(f'<text x="{x+bw/2:.1f}" y="{pt+ch+15:.1f}" text-anchor="middle" fill="{PAL["lagoon"]}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.5">{lbl}</text>')
        out.append(f'<text x="{x+bw/2:.1f}" y="{pt+ch+28:.1f}" text-anchor="middle" fill="{PAL["ink_soft"]}" font-family="Poppins,sans-serif" font-weight="600" font-size="8.0">{tag}</text>')

    out.append(f'<text x="{pl}" y="{height-4}" fill="{PAL["ink_soft"]}" font-family="Poppins,sans-serif" font-size="8.0">*Grid NASA POWER ibukota Bandung 710 m; pesisir Pantura/Bodebek jauh lebih panas.</text>')
    out.append('</svg>')
    return "".join(out)


def svg_4cluster_dot_cards(width: int = 1660, height: int = 152, theme: str = "light") -> str:
    """Precision 4-cluster percentile dot-matrix typology strip matching Rancangan_Isi_Infografis_CC1_TEDUH_ID.md."""
    cards = [
        ("KLASTER 2 · PRIORITAS EKONOMI", "Dataran Rendah Padat", "19 prov · 81,7% kerugian · 65,4% informal", PAL["coral"],
         [("Hari >27,5°C", 4, "359 hr"), ("WLF 400W", 4, "24,8%"), ("Informal", 2, "57,3%"), ("Reduksi", 3, "-80%")]),
        ("KLASTER 1 · KRITIS GANDA", "Panas + Rentan Sosial", "14 prov · 12,6% kerugian · P0 12,8%", PAL["mango"],
         [("Hari >27,5°C", 3, "339 hr"), ("WLF 400W", 3, "19,6%"), ("Informal", 3, "64,2%"), ("Reduksi", 4, "-94%")]),
        ("KLASTER 3 · TRANSISI", "Transisi Tropis", "3 prov (Jabar, Sumbar, Sulut) · 5,7%", PAL["teal"],
         [("Hari >27,5°C", 2, "260 hr"), ("WLF 400W", 2, "12,8%"), ("Informal", 1, "55,0%"), ("Reduksi", 4, "-100%")]),
        ("KLASTER 4 · QUALITY GATE", "Dataran Tinggi Sejuk", "2 prov (Papua Peg. 1.650m & P. Barat)", PAL["lagoon"],
         [("Hari >27,5°C", 1, "19 hr"), ("WLF 400W", 1, "2,4%"), ("Informal", 4, "79,2%"), ("Kemiskinan", 4, "25,3%")]),
    ]
    gap = 16
    cw = (width - gap * 3) / 4
    card_bg = "#FFFFFF" if theme == "light" else "#0A4A5E"
    ink = PAL["lagoon"] if theme == "light" else "#FFFFFF"
    muted = PAL["ink_soft"] if theme == "light" else PAL["seafoam"]
    dot_off = "#D8ECEB" if theme == "light" else "rgba(255,255,255,0.20)"

    out = [f'<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg">']
    for i, (tag, title, sub, col, metrics) in enumerate(cards):
        x = i * (cw + gap)
        out.append(f'<rect x="{x:.1f}" y="2" width="{cw:.1f}" height="{height-4}" rx="12" fill="{card_bg}" stroke="{col}" stroke-width="1.8"/>')
        out.append(f'<rect x="{x:.1f}" y="2" width="8" height="{height-4}" rx="4" fill="{col}"/>')
        out.append(f'<text x="{x+18:.1f}" y="22" fill="{col if theme=="light" else PAL["seafoam"]}" font-family="Montserrat,sans-serif" font-weight="900" font-size="9.5">{tag}</text>')
        out.append(f'<text x="{x+18:.1f}" y="40" fill="{ink}" font-family="Montserrat,sans-serif" font-weight="900" font-size="13.5">{title}</text>')
        out.append(f'<text x="{x+18:.1f}" y="55" fill="{muted}" font-family="Poppins,sans-serif" font-weight="600" font-size="9.0">{sub}</text>')
        out.append(f'<line x1="{x+18:.1f}" y1="64" x2="{x+cw-14:.1f}" y2="64" stroke="{dot_off}" stroke-width="1"/>')
        for j, (ml, dots, val) in enumerate(metrics):
            my = 81 + j * 18
            out.append(f'<text x="{x+18:.1f}" y="{my}" fill="{ink}" font-family="Poppins,sans-serif" font-weight="600" font-size="9.5">{ml}</text>')
            for d_i in range(4):
                dc = col if d_i < dots else dot_off
                out.append(f'<circle cx="{x + cw*0.54 + d_i*16:.1f}" cy="{my-3.5}" r="5.2" fill="{dc}"/>')
            out.append(f'<text x="{x+cw-14:.1f}" y="{my}" text-anchor="end" fill="{ink}" font-family="PlexMono,monospace" font-weight="700" font-size="9.8">{val}</text>')
    out.append('</svg>')
    return "".join(out)
