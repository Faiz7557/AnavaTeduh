"""
Build & render TEDUH-ID Infographic Posters 03 & 04 (A3 Portrait, 3508x4960 px @ 300 DPI):
  - Poster 03: High-Contrast Tropical Magazine (Dark Ocean Header + Numbered 01-12 + Full-Bleed Dark Band + Cyclic Flow)
  - Poster 04: Dual-Tone Coral-Heat vs. Lagoon-Shade Systems Atlas (2 Mega-Frames + 3D Stepped Staircase + Strategy Matrix)
"""
from __future__ import annotations

from teduh_svg_kit import (
    OUT_DIR,
    PAL,
    TeduhData,
    font_face_css,
    render_html_to_a3_png,
    svg_42yr_trend,
    svg_anava21_footer,
    svg_cmip6_projection,
    svg_counterfactual_cities,
    svg_donut,
    svg_gev_shift,
    svg_hourly_wbgt_12h,
    svg_indonesia_map,
    svg_monthly_strip_12m,
    svg_palm_corner,
    svg_phone_mockup,
    svg_qr_code,
    svg_sdg_badges,
    svg_teduh_logo,
    svg_top_provinces_loss,
)
from teduh_svg_extra import (
    svg_bpu_vs_loss_bar,
    svg_concentration_bars,
    svg_cyclic_teduh_flow,
    svg_deceptive_days_bar,
    svg_formal_informal_bar,
    svg_isometric_staircase_4step,
    svg_preprocessing_cycle,
    svg_top_vs_bottom_pillars,
)


def build_poster_03(d: TeduhData) -> str:
    """Poster 03: High-Contrast Tropical Magazine (Dark Ocean Header + Numbered 01-12 + Dark Mid-Band + Cyclic Flow)."""
    qr = svg_qr_code("https://anavafest.com/kis21-teduh-id-data-notebook", size=104, fg=PAL["lagoon"], bg="#FFFFFF")
    footer = svg_anava21_footer(1754, 68, team_code="KIS21-TEDUH")
    sdgs = svg_sdg_badges(44, gap=6)

    top_prov = svg_top_provinces_loss(d, 488, 196, n=6, theme="light")
    tr42 = svg_42yr_trend(d, 588, 168, "light", "p3_tr")
    cmip = svg_cmip6_projection(d, 588, 158, "light", "p3_cm")
    dec_bar = svg_deceptive_days_bar(504, 88, "light")
    formal_bar = svg_formal_informal_bar(504, 76, "light")

    # Dark mid-band luminous charts (compact heights so zero table/text clipping!)
    map_dark = svg_indonesia_map(d, 668, 246, "dark", True, "p3_map")
    hr_dark = svg_hourly_wbgt_12h(d, 506, 178, "dark", "p3_hr")
    mo_dark = svg_monthly_strip_12m(d, 506, 58, "dark")
    d97_d = svg_donut(96.8, PAL["magenta"], 98, "97%", "Luput", "rgba(255,255,255,0.14)", "#FFFFFF", 12)
    d82_d = svg_donut(82.4, PAL["aqua"], 98, "82%", "Turun", "rgba(255,255,255,0.14)", "#FFFFFF", 12)
    d76_d = svg_donut(76.0, PAL["mango"], 98, "76%", "Non-BPU", "rgba(255,255,255,0.14)", "#FFFFFF", 12)

    cyclic = svg_cyclic_teduh_flow(786, 348)
    cf_cities = svg_counterfactual_cities(d, 446, 184, "light")
    bpu_bar = svg_bpu_vs_loss_bar(446, 86, "light")
    phone = svg_phone_mockup("clock", 168, 322, "Yogyakarta (UGM)")

    palm_r = svg_palm_corner(PAL["aqua"], 0.20, 210, True)

    return f'''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"/>
<title>TEDUH-ID — Poster 03 (High-Contrast Tropical Magazine)</title>
<style>
{font_face_css()}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
html, body {{
  width: 1754px; height: 2480px; overflow: hidden;
  background: #F4FAFA;
  font-family: 'Poppins', sans-serif;
  color: {PAL['lagoon']};
  -webkit-font-smoothing: antialiased;
}}
.page {{ width: 1754px; height: 2480px; display: flex; flex-direction: column; background: #F5FBFB; }}

/* DRAMATIC DARK OCEAN HEADER */
.hero {{
  position: relative; height: 274px; width: 100%; overflow: hidden;
  background: linear-gradient(122deg, #042836 0%, #063B4D 52%, #0B5E6F 82%, #7D2A5B 100%);
  padding: 24px 36px; color: #fff;
  display: flex; justify-content: space-between; align-items: center; gap: 24px;
}}
.hero-bg-img {{
  position: absolute; inset: 0; opacity: 0.16;
  background: url('{d.img_aerial}') right center/cover no-repeat;
  mix-blend-mode: screen;
}}
.hero-palm {{ position: absolute; right: -10px; top: -18px; z-index: 1; }}
.hero-left {{ position: relative; z-index: 3; max-width: 1120px; }}
.eyebrow {{
  display: inline-flex; align-items: center; gap: 10px;
  background: rgba(76,198,195,0.18); border: 1.4px solid {PAL['aqua']};
  color: {PAL['seafoam']}; border-radius: 999px; padding: 4px 16px;
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 11.5px; letter-spacing: 1px;
  margin-bottom: 10px;
}}
.hero-title {{
  font-family: 'Lexend', 'Montserrat', sans-serif; font-weight: 700; font-size: 48px; line-height: 1.04;
  letter-spacing: -0.8px; color: #FFFFFF;
}}
.hero-title span {{ color: {PAL['aqua']}; }}
.hero-sub {{
  font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 18px;
  color: {PAL['blush']}; margin-top: 8px;
}}
.hero-right {{
  position: relative; z-index: 3; width: 470px;
  display: flex; flex-direction: column; align-items: flex-end; gap: 10px;
}}
.team-badge {{
  background: {PAL['olive']}; color: #fff; padding: 6px 18px; border-radius: 999px;
  font-family: 'PlexMono', monospace; font-weight: 600; font-size: 13px; letter-spacing: 0.8px;
  box-shadow: 0 4px 14px rgba(0,0,0,0.28);
}}
.sdg-panel {{
  background: rgba(255,255,255,0.11); border: 1.2px solid rgba(166,227,224,0.4);
  border-radius: 14px; padding: 10px 14px; display: flex; align-items: center; gap: 12px;
  backdrop-filter: blur(6px);
}}
.sdg-panel p {{ font-size: 10.6px; line-height: 1.36; color: #EAF9F8; }}

/* HOOK INTRO STRIP */
.hook-strip {{
  background: linear-gradient(90deg, #FDF2EE 0%, #FFFFFF 50%, #EAF7F6 100%);
  border-bottom: 2px solid #CBE4E3; padding: 10px 34px;
  display: flex; align-items: center; justify-content: space-between; gap: 18px;
  font-size: 12.2px; line-height: 1.4;
}}
.hook-strip strong {{ color: {PAL['magenta']}; }}

/* NUMBERED PILL HEADER (Signature 01..12) */
.num-bar {{
  display: flex; align-items: center; gap: 9px;
  border-radius: 999px; padding: 5px 14px 5px 6px; margin-bottom: 9px;
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 12.4px; color: #fff;
}}
.num-dot {{
  width: 24px; height: 24px; border-radius: 50%; background: #fff; color: {PAL['lagoon']};
  display: inline-flex; align-items: center; justify-content: center;
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 11.5px; flex-shrink: 0;
}}
.nb-coral {{ background: linear-gradient(90deg, {PAL['coral']}, {PAL['peach']}); }}
.nb-teal {{ background: linear-gradient(90deg, {PAL['teal']}, {PAL['aqua']}); }}
.nb-olive {{ background: linear-gradient(90deg, {PAL['olive']}, #82A84E); }}
.nb-mag {{ background: linear-gradient(90deg, {PAL['magenta']}, {PAL['coral']}); }}
.nb-lagoon {{ background: linear-gradient(90deg, {PAL['lagoon']}, {PAL['teal']}); }}
.nb-mango {{ background: linear-gradient(90deg, {PAL['mango']}, {PAL['coral']}); }}

/* UPPER LIGHT SECTION (01-04) */
.upper-sec {{
  padding: 12px 28px 12px;
  display: grid; grid-template-columns: 516px 616px 1fr; gap: 13px; height: 452px;
}}
.l-card {{
  background: #FFFFFF; border: 1.5px solid #CBE4E3; border-radius: 15px; padding: 11px 13px;
  box-shadow: 0 4px 14px rgba(6,59,77,0.05); display: flex; flex-direction: column; justify-content: space-between;
}}

/* FULL-BLEED DARK OCEAN FEATURE BAND (05-07) */
.dark-band {{
  width: 100%; height: 500px; padding: 14px 28px;
  background: linear-gradient(118deg, #042B39 0%, #063B4D 45%, #0A5366 100%);
  color: #fff; position: relative;
  border-top: 4px solid {PAL['aqua']}; border-bottom: 4px solid {PAL['coral']};
  display: grid; grid-template-columns: 696px 534px 1fr; gap: 13px;
}}
.d-card {{
  background: rgba(255,255,255,0.06); border: 1.4px solid rgba(166,227,224,0.28);
  border-radius: 15px; padding: 12px 13px; display: flex; flex-direction: column; justify-content: space-between;
}}
.d-tbl {{ width: 100%; border-collapse: collapse; font-size: 9.8px; margin-top: 5px; }}
.d-tbl th {{ color: {PAL['seafoam']}; text-align: left; padding: 4px 6px; border-bottom: 1px solid rgba(166,227,224,0.3); font-family: 'Montserrat', sans-serif; font-weight: 800; }}
.d-tbl td {{ padding: 4px 6px; border-bottom: 1px solid rgba(255,255,255,0.10); color: #EEF9F8; }}

/* LOWER SOLUTION SECTION (08-12) */
.lower-sec {{
  flex: 1; padding: 14px 28px 12px; display: flex; flex-direction: column; gap: 11px;
}}
.sol-banner {{
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
  background: #FFFFFF; border: 2px solid {PAL['lagoon']}; border-radius: 15px; padding: 10px 16px;
}}
.sol-logo-grp {{ display: flex; align-items: center; gap: 12px; }}
.sol-logo-grp h2 {{
  font-family: 'Lexend', 'Montserrat', sans-serif; font-weight: 700; font-size: 32px;
  color: {PAL['lagoon']}; letter-spacing: -0.5px; line-height: 1;
}}
.sol-logo-grp h2 span {{ color: {PAL['teal']}; }}
.sol-feat-row {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; flex: 1; max-width: 1120px; }}
.sf-chip {{
  border-radius: 10px; padding: 7px 10px; font-size: 9.8px; line-height: 1.28;
  background: #F4FAFA; border: 1.3px solid #C4E4E2;
}}
.sf-chip b {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 10.8px; display: block; margin-bottom: 1.5px; }}

.lower-grid {{ display: grid; grid-template-columns: 814px 1fr; gap: 14px; flex: 1; }}
.chevron-row {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 9px; }}
.chev-card {{
  color: #fff; border-radius: 12px; padding: 10px 12px; position: relative;
  display: flex; flex-direction: column; justify-content: center;
}}
.chev-card .cn {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 26px; line-height: 1; }}
.chev-card .ct {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10.2px; margin-top: 3px; }}
.chev-card .cd {{ font-size: 9.2px; opacity: 0.94; line-height: 1.25; margin-top: 2px; }}

.swot-4 {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; }}
.sw-c {{ background: #F5FBFB; border: 1.2px solid #CBE4E3; border-radius: 9px; padding: 7px 9px; font-size: 9.3px; line-height: 1.28; }}
.sw-c b {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 9.8px; display: block; margin-bottom: 2px; }}
</style>
</head>
<body>
<div class="page">
  <!-- DARK HERO HEADER -->
  <header class="hero">
    <div class="hero-bg-img"></div>
    <div class="hero-palm">{palm_r}</div>
    <div class="hero-left">
      <div class="eyebrow">{svg_teduh_logo(24)} ATLAS STRES PANAS KERJA · KIS ANAVA #21 · FMIPA UGM</div>
      <h1 class="hero-title">PANAS YANG TAK TERBACA <span>TERMOMETER</span></h1>
      <div class="hero-sub">Memetakan Stres Panas Kerja (WBGT) &amp; Menentukan Prioritas Proteksi Pekerja Informal</div>
    </div>
    <div class="hero-right">
      <div class="team-badge">SUBTEMA: CLIMATE CHANGE · KIS21-TEDUH</div>
      <div class="sdg-panel">
        <div style="flex-shrink:0;">{sdgs}</div>
        <p>Selaras <b>SDG 13</b> (Iklim), <b>SDG 8.8</b> (Lingkungan Kerja Aman), &amp; <b>SDG 1</b> (Proteksi Pekerja Rentan) berbasis <b>636.120</b> baris NASA POWER &amp; BPS 38 Provinsi.</p>
      </div>
    </div>
  </header>

  <!-- HOOK INTRO -->
  <div class="hook-strip">
    <div>
      Pernahkah keluar rumah saat termometer <b>32°C</b> dan merasa hari biasa saja? Padahal di bawah terik lembap tropis, <strong>96,8% hari bahaya kerja (WBGT &gt;27,5°C)</strong> luput dari termometer biasa—menggerus <strong>Rp 201,8 T/thn</strong> upah pekerja informal!
    </div>
    <div style="white-space:nowrap;background:{PAL['lagoon']};color:{PAL['seafoam']};padding:5px 14px;border-radius:999px;font-family:'PlexMono',monospace;font-size:11px;font-weight:600;">
      BMKG 2024: 27,50°C (+0,80°) · Agu 2026: 37,9°C
    </div>
  </div>

  <!-- UPPER LIGHT GRID (01-04) -->
  <section class="upper-sec">
    <!-- 01: Top 6 Provinces -->
    <div class="l-card">
      <div>
        <div class="num-bar nb-coral"><span class="num-dot">1</span> Top 6 Provinsi Erosi Upah (Rp 201,8 T/thn)</div>
        {top_prov}
      </div>
      <div style="background:#FDF4F2;border-left:4px solid {PAL['coral']};border-radius:9px;padding:8px 11px;font-size:10.3px;line-height:1.36;">
        Top 5 provinsi memuat <b>44,0%</b> &amp; Top 10 memuat <b>66,0%</b> erosi upah informal (Jatim <b>Rp 27,1 T</b>, Jateng <b>Rp 23,8 T</b>, Sumut <b>Rp 13,8 T</b>). Selaras <i>Lancet Countdown</i> USD 21,7 M/thn.
      </div>
    </div>

    <!-- 02: 42-Yr Trend + CMIP6 2050 -->
    <div class="l-card">
      <div class="num-bar nb-teal"><span class="num-dot">2</span> Tren 42 Thn (1984–2025) &amp; Proyeksi CMIP6 2050</div>
      {tr42}
      <div style="margin-top:3px;">{cmip}</div>
      <div style="display:flex;justify-content:space-between;background:#EAF7F6;border-radius:8px;padding:5px 10px;font-size:9.8px;">
        <span><b>GEV Non-Stasioner:</b> 1-dlm-20-thn (1984) → <b>~1,1 thn (2025)</b> (LRT=25,66)</span>
        <span style="color:{PAL['magenta']};font-weight:800;">r = 0,981 · RMSE 0,50°C</span>
      </div>
    </div>

    <!-- 03 & 04 Stacked -->
    <div style="display:flex;flex-direction:column;gap:12px;">
      <div class="l-card" style="flex:1;justify-content:flex-start;gap:6px;">
        <div class="num-bar nb-mag" style="margin-bottom:4px;"><span class="num-dot">3</span> Hari Termometer Menipu (96,8%)</div>
        {dec_bar}
        <p style="font-size:9.6px;line-height:1.30;color:{PAL['ink_soft']};">
          Rata-rata <b>319,7 hr/thn</b> melewati NAB Permenaker (27,5°C) saat Tmax ≤33°C. Kalbar, Jambi, &amp; Riau tembus <b>366 hari penuh</b> pada 2024!
        </p>
      </div>
      <div class="l-card" style="flex:1;justify-content:flex-start;gap:6px;">
        <div class="num-bar nb-olive" style="margin-bottom:4px;"><span class="num-dot">4</span> &gt;80 Juta Informal &amp; Erosi Upah -20%</div>
        {formal_bar}
        <div style="background:{PAL['lagoon']};color:#fff;border-radius:9px;padding:6px 10px;font-size:9.6px;line-height:1.30;">
          Riset <b style="color:{PAL['seafoam']};">FEB UGM:</b> tiap <b style="color:{PAL['mango']};">+1°C</b> pangkas omzet UMKM <b>13–14%</b> &amp; upah hingga <b style="color:{PAL['blush']};">20%</b> (1 dari 5 rupiah harian hilang).
        </div>
      </div>
    </div>
  </section>

  <!-- FULL-BLEED DEEP OCEAN DARK BAND (05-07) -->
  <section class="dark-band">
    <!-- 05: 38-Prov Map -->
    <div class="d-card">
      <div class="num-bar nb-coral" style="margin-bottom:6px;"><span class="num-dot">5</span> Klasterisasi 38 Provinsi (GMM k=4) &amp; Quality Gate Elevasi</div>
      {map_dark}
      <table class="d-tbl">
        <thead><tr><th>Klaster Tipologi (BIC=230,06)</th><th>Prov</th><th>Kerugian</th><th>Median Hr</th><th>Karakter Utama</th></tr></thead>
        <tbody>
          <tr><td><b style="color:{PAL['peach']};">● K2: Dataran Rendah Padat</b></td><td>19</td><td><b>81,7%</b></td><td>359 hr</td><td>65,4% informal · WLF 24,8%</td></tr>
          <tr><td><b style="color:{PAL['mango']};">● K1: Kritis Ganda (Sosial)</b></td><td>14</td><td>12,6%</td><td>339 hr</td><td>Kemiskinan 12,8% · Inf 64,2%</td></tr>
          <tr><td><b style="color:{PAL['aqua']};">● K3: Transisi Tropis</b></td><td>3</td><td>5,7%</td><td>260 hr</td><td>Jabar*, Sumbar, Sulut</td></tr>
          <tr><td><b style="color:{PAL['seafoam']};">▨ K4: Quality Gate Elevasi</b></td><td>2</td><td>0,1%</td><td><b>19 hr</b></td><td>Papua Peg. (1.650m) = 0,0 hr</td></tr>
        </tbody>
      </table>
    </div>

    <!-- 06: 12-Hour & 12-Month Profile -->
    <div class="d-card">
      <div class="num-bar nb-mango" style="margin-bottom:6px;"><span class="num-dot">6</span> Jam Kritis 10–14 (89,9%) &amp; Dua Puncak Musim</div>
      {hr_dark}
      {mo_dark}
      <div style="background:rgba(255,255,255,0.09);border-left:4px solid {PAL['aqua']};border-radius:9px;padding:8px 11px;font-size:10.0px;line-height:1.36;color:#E6F7F6;">
        <b>9 dari 10 jam stop-work (&gt;30,5°C)</b> jatuh di <b>10.00–14.00</b>. Puncak nasional muncul <b>Feb–Mei &amp; Okt–Nov</b>; kota ekuatorial (<b>Pekanbaru 2.857 jam</b> &amp; Palembang) merah <b>12 bulan penuh</b>. Global Moran's I = -0,021 (panas sistemik lintas pulau).
      </div>
    </div>

    <!-- 07: 3 Celah Lapangan + Permenaker -->
    <div class="d-card">
      <div class="num-bar nb-mag" style="margin-bottom:6px;"><span class="num-dot">7</span> Tiga Celah Proteksi Lapangan</div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;align-items:center;gap:11px;background:rgba(255,255,255,0.07);border-radius:11px;padding:7px 10px;">
          {d97_d}
          <div style="font-size:10.1px;line-height:1.34;"><b style="color:{PAL['blush']};font-size:11px;">Buta Kelembapan</b><br/>96,8% hari bahaya WBGT &gt;27,5°C terjadi saat Tmax ≤33°C sehingga lolos alarm suhu kering.</div>
        </div>
        <div style="display:flex;align-items:center;gap:11px;background:rgba(255,255,255,0.07);border-radius:11px;padding:7px 10px;">
          {d82_d}
          <div style="font-size:10.1px;line-height:1.34;"><b style="color:{PAL['aqua']};font-size:11px;">Jadwal &amp; Naungan Adaptif</b><br/>Geser shift pagi 06–11 + 15–17 + shelter teduh memangkas <b>82,4%</b> jam bahaya (Yogya <b>93,8%</b>).</div>
        </div>
        <div style="display:flex;align-items:center;gap:11px;background:rgba(255,255,255,0.07);border-radius:11px;padding:7px 10px;">
          {d76_d}
          <div style="font-size:10.1px;line-height:1.34;"><b style="color:{PAL['mango']};font-size:11px;">Belum Ber-BPJS TK BPU</b><br/>76–84% (&gt;70 juta) belum terlindungi—padahal iuran hanya <b>Rp 16.800/bln</b> (seporsi makan siang).</div>
        </div>
      </div>
      <div style="background:{PAL['coral']};color:#fff;border-radius:9px;padding:7px 10px;font-size:9.7px;line-height:1.32;text-align:center;">
        <b>Jangkar Hukum:</b> Permenaker RI No. 5/2018 menetapkan NAB kerja berat 27,5°C WBGT!
      </div>
    </div>
  </section>

  <!-- LOWER SOLUTION SECTION (08-12) -->
  <section class="lower-sec">
    <!-- 08: TEDUH-ID Intro & 4 Features -->
    <div class="sol-banner">
      <div class="sol-logo-grp">
        {svg_teduh_logo(50)}
        <div>
          <h2>TEDUH<span>-ID</span></h2>
          <div style="font-size:10.8px;font-weight:700;color:{PAL['coral']};">8. Beda Jam, Beda Perlindungan · Solusi Adaptif Pekerja Informal</div>
        </div>
      </div>
      <div class="sol-feat-row">
        <div class="sf-chip" style="border-left:4px solid {PAL['coral']};"><b style="color:{PAL['coral']};">TEDUH-Map</b>Peta WBGT 38 prov + Quality Gate elevasi anti salah sasaran.</div>
        <div class="sf-chip" style="border-left:4px solid {PAL['magenta']};"><b style="color:{PAL['magenta']};">TEDUH-Clock</b>Kalender 12×12 + kartu status HP Permenaker 5/2018.</div>
        <div class="sf-chip" style="border-left:4px solid {PAL['teal']};"><b style="color:{PAL['teal']};">TEDUH-Shift</b>Simulator kerja 06–11 + 15–17 &amp; shelter -80% radiasi.</div>
        <div class="sf-chip" style="border-left:4px solid {PAL['olive']};"><b style="color:{PAL['olive']};">TEDUH-BPU</b>Kalkulator APBD Rp 16.800/bln + radar CMIP6 2050.</div>
      </div>
    </div>

    <div class="lower-grid">
      <!-- Left: 09 Cara Kerja Cyclic Flow + Stakeholder + SWOT -->
      <div class="l-card" style="gap:9px;">
        <div>
          <div class="num-bar nb-lagoon"><span class="num-dot">9</span> Cara Kerja TEDUH-ID (Siklus T · E · D · U · H)</div>
          {cyclic}
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;">
          <div style="background:#F4FAFA;border:1.3px solid #CBE4E3;border-radius:10px;padding:8px 11px;font-size:9.8px;line-height:1.34;">
            <b style="color:{PAL['teal']};font-family:'Montserrat',sans-serif;font-size:10.6px;">SINERGI 4 STAKEHOLDER</b><br/>
            • <b>BMKG &amp; Dinkes:</b> Peringatan WBGT &amp; pantau keluhan panas puskesmas.<br/>
            • <b>Kemnaker &amp; Kontraktor:</b> Klausul shift &amp; shelter proyek publik.<br/>
            • <b>Pemda &amp; BPJS TK:</b> Subsidi BPU Rp 16.800/bln Klaster 1–2.<br/>
            • <b>Ojol, Tani &amp; UGM:</b> Validasi mikro &amp; pilot Sleman/Yogyakarta.
          </div>
          <div style="background:#FDF6F4;border:1.3px solid #F0D2CB;border-radius:10px;padding:8px 11px;font-size:9.8px;line-height:1.34;">
            <b style="color:{PAL['coral']};font-family:'Montserrat',sans-serif;font-size:10.6px;">MITIGASI RISIKO LAPANGAN</b><br/>
            • <b>Ojol/PKL terikat jam ramai:</b> Prioritaskan shelter, hidrasi &amp; rotasi.<br/>
            • <b>Salah sasaran BPU:</b> Padankan DTKS/P3KE &amp; verifikasi komunitas.<br/>
            • <b>Elevasi intra-prov:</b> Pisahkan zona pesisir vs pegunungan.<br/>
            • <b>Klaim realistis:</b> Angka simulasi diverifikasi lewat uji pilot.
          </div>
        </div>

        <div class="swot-4">
          <div class="sw-c" style="border-top:3px solid {PAL['teal']};"><b style="color:{PAL['teal']};">STRENGTHS</b>Fisika r=0,981, sah Permenaker 5/2018, adaptasi murah.</div>
          <div class="sw-c" style="border-top:3px solid {PAL['mango']};"><b style="color:{PAL['mango']};">WEAKNESSES</b>Grid 55 km butuh stasiun BMKG; pilot belum diukur.</div>
          <div class="sw-c" style="border-top:3px solid {PAL['olive']};"><b style="color:{PAL['olive']};">OPPORTUNITIES</b>Rekor 2024–26 &amp; pilot kampus–pemda UGM (-93,8%).</div>
          <div class="sw-c" style="border-top:3px solid {PAL['coral']};"><b style="color:{PAL['coral']};">THREATS</b>SSP5-8.5 (+1,48°C), fiskal K1 timpang, kepatuhan.</div>
        </div>
      </div>

      <!-- Right: 10 Komparasi + Phone, 11 Proyeksi Chevron, 12 Kesimpulan + QR -->
      <div style="display:flex;flex-direction:column;gap:10px;">
        <div class="l-card" style="flex:1;justify-content:flex-start;gap:10px;">
          <div class="num-bar nb-teal" style="margin-bottom:2px;"><span class="num-dot">10</span> Backtest 2024: Yogya (UGM) vs Pekanbaru &amp; Efisiensi BPU</div>
          <div style="display:flex;align-items:center;gap:12px;flex:1;">
            <div style="flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:8px;height:100%;">
              {cf_cities}
              {bpu_bar}
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;font-size:9.6px;line-height:1.30;">
                <div style="background:#EAF7F6;border-left:3.5px solid {PAL['teal']};border-radius:8px;padding:7px 9px;">
                  <b style="color:{PAL['teal']};">Yogya/Sleman (UGM):</b> 2.260 → 140 jam/thn (<b>-93,8%</b>). Ideal jadi pilot awal!
                </div>
                <div style="background:#FCECEB;border-left:3.5px solid {PAL['magenta']};border-radius:8px;padding:7px 9px;">
                  <b style="color:{PAL['magenta']};">Boven Digoel &amp; Pekanbaru:</b> 37,9°C &amp; 2.857 jam — butuh jaring BPJS BPU.
                </div>
              </div>
            </div>
            <div style="flex-shrink:0;">{phone}</div>
          </div>
        </div>

        <div class="l-card">
          <div class="num-bar nb-olive"><span class="num-dot">11</span> Proyeksi Dampak Terukur TEDUH-ID (2024–2050)</div>
          <div class="chevron-row">
            <div class="chev-card" style="background:linear-gradient(135deg,{PAL['teal']},{PAL['lagoon']});">
              <div class="cn">-82,4%</div>
              <div class="ct">Jam Bahaya Nasional</div>
              <div class="cd">Shift 06–11 + 15–17 &amp; shelter -80% radiasi (backtest 2024)</div>
            </div>
            <div class="chev-card" style="background:linear-gradient(135deg,{PAL['olive']},{PAL['teal']});">
              <div class="cn">-93,8%</div>
              <div class="ct">Pilot Yogyakarta (UGM)</div>
              <div class="cd">Turun dari 2.260 ke 140 jam/thn · siap kolaborasi pemda</div>
            </div>
            <div class="chev-card" style="background:linear-gradient(135deg,{PAL['coral']},{PAL['magenta']});">
              <div class="cn">27×</div>
              <div class="ct">Rasio Hemat vs Subsidi</div>
              <div class="cd">Hemat Rp 183,1 T/thn vs biaya BPU Rp 6,73 T (Rp 16.800/bln)</div>
            </div>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 164px;gap:10px;">
          <div class="l-card" style="background:linear-gradient(135deg,{PAL['lagoon']},#095668);color:#fff;border:none;">
            <div class="num-bar nb-mango" style="margin-bottom:6px;"><span class="num-dot">12</span> Kesimpulan</div>
            <p style="font-size:10.8px;line-height:1.44;color:#EDF9F8;">
              Panas yang menggerus hidup pekerja jarang tampak garang di termometer. Data 42 tahun membuktikan panas ekstrem kini hadir hampir tiap tahun dan <b style="color:{PAL['blush']};">96,8% hari bahayanya tak terbaca suhu kering</b>. <b style="color:{PAL['aqua']};">TEDUH-ID</b> mengajak bertindak nyata: baca WBGT-nya, geser kerja sebelum pukul 11.00, teduhkan ruang tunggunya, dan lindungi pekerjanya lewat BPJS BPU.
            </p>
          </div>
          <div class="l-card" style="align-items:center;justify-content:center;text-align:center;padding:8px;">
            <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:10px;color:{PAL['lagoon']};margin-bottom:4px;">SUMBER &amp; NOTEBOOK</div>
            {qr}
            <div style="font-size:8.4px;color:{PAL['ink_soft']};margin-top:3px;">Scan Data &amp; Audit</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  {footer}
</div>
</body>
</html>'''


def build_poster_04(d: TeduhData) -> str:
    """Poster 04: Dual-Tone Coral-Heat (Problem Atlas) vs. Lagoon-Shade (TEDUH-ID Decision Architecture)."""
    qr = svg_qr_code("https://anavafest.com/kis21-teduh-id-data-notebook", size=100, fg=PAL["lagoon"], bg="#FFFFFF")
    footer = svg_anava21_footer(1754, 68, team_code="KIS21-TEDUH")
    sdgs = svg_sdg_badges(44, gap=6)

    indo_map = svg_indonesia_map(d, 988, 286, "light", True, "p4_map")
    pillars = svg_top_vs_bottom_pillars(d, 588, 250)
    hr12 = svg_hourly_wbgt_12h(d, 514, 184, "light", "p4_hr")
    mo12 = svg_monthly_strip_12m(d, 514, 60, "light")
    dec_bar = svg_deceptive_days_bar(514, 92, "light")

    tr42 = svg_42yr_trend(d, 514, 174, "light", "p4_tr")
    gev = svg_gev_shift(514, 148, "light")
    top_prov = svg_top_provinces_loss(d, 514, 186, n=5, theme="light")
    formal_bar = svg_formal_informal_bar(514, 78, "light")
    d97 = svg_donut(96.8, PAL["magenta"], 76, "97%", "", "#F3DCE7", PAL["lagoon"], 9)
    d82 = svg_donut(82.4, PAL["teal"], 76, "82%", "", "#D8F0EE", PAL["lagoon"], 9)
    d76 = svg_donut(76.0, PAL["coral"], 76, "76%", "", "#F7DDD9", PAL["lagoon"], 9)

    staircase = svg_isometric_staircase_4step(568, 278)
    cycle = svg_preprocessing_cycle(440, 194)
    cf_cities = svg_counterfactual_cities(d, 536, 152, "light")
    bpu_bar = svg_bpu_vs_loss_bar(488, 82, "light")

    palm_l = svg_palm_corner(PAL["coral"], 0.14, 160, False)
    palm_r = svg_palm_corner(PAL["teal"], 0.16, 160, True)

    return f'''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"/>
<title>TEDUH-ID — Poster 04 (Dual-Tone Systems Atlas)</title>
<style>
{font_face_css()}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
html, body {{
  width: 1754px; height: 2480px; overflow: hidden;
  background: #F9F5F2;
  font-family: 'Poppins', sans-serif;
  color: {PAL['lagoon']};
  -webkit-font-smoothing: antialiased;
}}
.page {{
  width: 1754px; height: 2480px; display: flex; flex-direction: column;
  background: linear-gradient(180deg, #FBF0EB 0%, #FDF7F4 47%, #E9F7F6 52%, #E2F4F3 100%);
}}

/* HEADER */
.hero {{
  position: relative; height: 204px; padding: 18px 34px 10px;
  display: flex; align-items: center; justify-content: space-between; gap: 20px; overflow: hidden;
}}
.hero-palm-l {{ position: absolute; left: -24px; top: -22px; }}
.hero-palm-r {{ position: absolute; right: 120px; top: -22px; }}
.hero-title-wrap {{ position: relative; z-index: 2; max-width: 1380px; }}
.hero-kicker {{
  display: inline-flex; align-items: center; gap: 8px;
  background: {PAL['lagoon']}; color: {PAL['seafoam']}; border-radius: 999px;
  padding: 4px 14px; font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 11px; letter-spacing: 0.7px;
  margin-bottom: 6px;
}}
.hero-h1 {{
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 46px; line-height: 1.03;
  letter-spacing: -0.6px; color: {PAL['coral']};
  text-shadow: 0 2px 0 #FFFFFF;
}}
.hero-h1 span {{ color: {PAL['lagoon']}; }}
.hero-h2 {{
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 18px;
  color: {PAL['lagoon']}; margin-top: 5px;
}}
.hero-qr {{
  position: relative; z-index: 2;
  background: {PAL['lagoon']}; color: #fff; border-radius: 14px; padding: 8px 11px;
  text-align: center; box-shadow: 0 6px 16px rgba(6,59,77,0.18);
}}
.hero-qr div {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 9.2px; color: {PAL['seafoam']}; margin-bottom: 4px; }}

/* TWO MEGA-FRAMES */
.frames-wrap {{ flex: 1; padding: 0 28px 12px; display: flex; flex-direction: column; gap: 14px; }}

/* MEGA-FRAME 1: WARM CORAL-SAND (PROBLEM & SPATIAL ANALYTICS) */
.mega-warm {{
  background: #FDF5F1; border: 3px solid {PAL['coral']}; border-radius: 20px;
  padding: 13px 16px; display: flex; flex-direction: column; gap: 11px; height: 1030px;
  box-shadow: 0 6px 18px rgba(198,90,75,0.09);
}}
.prelude-bar {{
  background: linear-gradient(90deg, {PAL['coral']} 0%, #D47662 100%);
  color: #fff; border-radius: 13px; padding: 10px 18px; font-size: 12.0px; line-height: 1.42;
  box-shadow: 0 3px 10px rgba(198,90,75,0.20);
}}
.prelude-bar strong {{ color: #FFF2C9; }}

.w-card {{
  background: #FFFFFF; border: 1.8px solid {PAL['peach']}; border-radius: 14px;
  padding: 10px 13px; display: flex; flex-direction: column; justify-content: space-between;
}}
.w-hdr {{
  background: {PAL['coral']}; color: #fff; border-radius: 8px; padding: 5px 12px;
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 11.8px; letter-spacing: 0.4px;
  display: flex; justify-content: space-between; align-items: center; margin-bottom: 7px;
}}
.w-hdr.mag {{ background: {PAL['magenta']}; }}
.w-hdr.mango {{ background: {PAL['mango']}; }}

.warm-r1 {{ display: grid; grid-template-columns: 1020px 1fr; gap: 12px; height: 394px; }}
.warm-r2 {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; flex: 1; }}

/* MEGA-FRAME 2: COOL LAGOON-TEAL (TEDUH-ID SYSTEMS ARCHITECTURE) */
.mega-cool {{
  flex: 1; background: #EAF7F6; border: 3px solid {PAL['lagoon']}; border-radius: 20px;
  padding: 13px 16px; display: flex; flex-direction: column; gap: 10px;
  box-shadow: 0 6px 18px rgba(6,59,77,0.10);
}}
.c-card {{
  background: #FFFFFF; border: 1.8px solid #9BD4D2; border-radius: 14px;
  padding: 10px 13px; position: relative;
}}
.c-hdr {{
  background: {PAL['lagoon']}; color: #fff; border-radius: 8px; padding: 5px 12px;
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 11.8px; letter-spacing: 0.4px;
  display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;
}}
.c-hdr.teal {{ background: {PAL['teal']}; }}
.c-hdr.olive {{ background: {PAL['olive']}; }}
.sec-num {{
  background: {PAL['mango']}; color: #fff; font-family: 'Montserrat', sans-serif; font-weight: 900;
  font-size: 11px; padding: 2px 8px; border-radius: 6px;
}}

.cool-r1 {{ display: grid; grid-template-columns: 642px 1fr; gap: 12px; height: 222px; }}
.cool-r2 {{ display: grid; grid-template-columns: 604px 1fr; gap: 12px; height: 598px; }}

.var-3 {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 9px; }}
.var-tile {{
  background: #F4FAFA; border: 1.5px solid #B7E2E0; border-radius: 11px; padding: 9px 10px; text-align: center;
}}
.var-ico {{
  width: 34px; height: 34px; border-radius: 9px; margin: 0 auto 5px;
  display: flex; align-items: center; justify-content: center; color: #fff;
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 15px;
}}

.quad-2x2 {{ display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }}
.q-box {{ border-radius: 9px; padding: 7px 9px; font-size: 9.4px; line-height: 1.28; background: #F6FCFB; border: 1.4px solid #CBE4E3; }}
.q-box b {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 10px; display: block; margin-bottom: 1.5px; }}

.strat-tbl {{ width: 100%; border-collapse: separate; border-spacing: 6px 0; }}
.strat-tbl th {{
  color: #fff; padding: 6px 8px; border-radius: 8px 8px 0 0;
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 10.5px; text-align: center;
}}
.strat-tbl td {{
  background: #F6FBFB; border: 1.3px solid #CBE4E3; border-top: none; border-radius: 0 0 8px 8px;
  padding: 7px 9px; font-size: 9.5px; line-height: 1.34; vertical-align: top;
}}

.cool-r3 {{
  flex: 1; display: grid; grid-template-columns: 562px 514px 1fr; gap: 12px;
}}
</style>
</head>
<body>
<div class="page">
  <!-- HEADER -->
  <header class="hero">
    <div class="hero-palm-l">{palm_l}</div>
    <div class="hero-palm-r">{palm_r}</div>
    <div class="hero-title-wrap">
      <div class="hero-kicker">{svg_teduh_logo(22)} TEDUH-ID · DECISION SUPPORT ATLAS · KIS ANAVA #21 · CLIMATE CHANGE</div>
      <h1 class="hero-h1">PANAS YANG TAK TERBACA <span>TERMOMETER</span></h1>
      <div class="hero-h2">Memetakan Stres Panas Kerja (WBGT) &amp; Menentukan Prioritas Proteksi Pekerja Informal Indonesia</div>
    </div>
    <div class="hero-qr">
      <div>SUMBER DATA &amp; AUDIT</div>
      {qr}
    </div>
  </header>

  <main class="frames-wrap">
    <!-- MEGA-FRAME 1: WARM CORAL-SAND (PROBLEM & SPATIAL ANALYTICS) -->
    <section class="mega-warm">
      <div class="prelude-bar">
        <b>LATAR BELAKANG:</b> Sebanyak <strong>57,80% tenaga kerja Indonesia (&gt;80 juta orang, BPS 2025)</strong> bekerja di sektor informal luar ruang—dibayar harian di bawah terik lembap. BMKG mencatat <strong>2024 tahun terpanas (27,50°C; +0,80°C)</strong> dan <strong>Agu 2026 melonjak +0,95°C (rekor 37,9°C di Boven Digoel)</strong>. Riset <strong>FEB UGM</strong> membuktikan tiap <strong>+1°C</strong> menggerus omzet usaha kecil <strong>13–14%</strong> &amp; upah pekerja hingga <strong>20%</strong>—memicu estimasi erosi upah <strong>Rp 201,8 T/thn</strong> (rentang Rp 98,2–335,9 T) yang <strong>96,8% hari bahayanya tak terbaca termometer biasa!</strong>
      </div>

      <!-- Warm Row 1: Map + Top vs Bottom Pillars -->
      <div class="warm-r1">
        <div class="w-card">
          <div class="w-hdr">PETA 38 PROVINSI TIPOLOGI STRES PANAS (GMM k=4) &amp; QUALITY GATE ELEVASI <span style="font-family:'PlexMono',monospace;font-size:10px;">MORAN'S I = -0,021 (p=0,412)</span></div>
          {indo_map}
          <div style="display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:8px;margin-top:4px;font-size:9.6px;line-height:1.3;">
            <div style="background:#FDF4F2;border-radius:8px;padding:6px 8px;border-left:4px solid {PAL['coral']};">
              <b>50% Prov (19 Prov Klaster 2)</b> menampung <b>65,4%</b> pekerja informal &amp; <b>81,7%</b> kerugian ekonomi!
            </div>
            <div style="background:#EAF7F6;border-radius:8px;padding:6px 8px;border-left:4px solid {PAL['teal']};">
              <b>Kasus Yogya/UGM:</b> Shift+Shelter pangkas <b>-93,8%</b> jam bahaya (2.260→140 jam).
            </div>
            <div style="background:#FCE8F2;border-radius:8px;padding:6px 8px;border-left:4px solid {PAL['magenta']};">
              <b>Kasus Pekanbaru/B. Digoel:</b> 2.857 jam &amp; 37,9°C — wajib ditopang BPJS BPU.
            </div>
          </div>
        </div>

        <div class="w-card">
          <div class="w-hdr mag">KONTRAS PAPARAN EKSTREM VS QUALITY GATE</div>
          {pillars}
          <div style="background:#FFF6EB;border:1.2px solid {PAL['mango']};border-radius:9px;padding:7px 10px;font-size:9.9px;line-height:1.34;">
            <b>34 dari 38 provinsi</b> menembus &gt;300 hari panas/thn—<b>kecuali dataran tinggi</b>. <i>Quality Gate Elevasi</i> memastikan <b>Papua Pegunungan (Wamena 1.650 m = 0,0 hr/thn)</b> tidak keliru diberi anggaran panas ekstrem.
          </div>
        </div>
      </div>

      <!-- Warm Row 2: 3 Analytical Pillars -->
      <div class="warm-r2">
        <div class="w-card">
          <div class="w-hdr">PROFIL 12 JAM, 12 BULAN &amp; TERMOMETER MENIPU</div>
          {hr12}
          {mo12}
          {dec_bar}
        </div>

        <div class="w-card">
          <div class="w-hdr mango">TREN 42 THN, PERGESERAN GEV &amp; CMIP6 2050</div>
          {tr42}
          {gev}
          <div style="background:#FDF4F2;border-radius:9px;padding:7px 10px;font-size:9.8px;line-height:1.32;">
            <b>35/38 prov</b> memanas signifikan (+0,139°C/dek; +3,9 hr/dek). Di bawah <b>CMIP6 SSP5-8.5 2050 (+1,48°C)</b>, jam kerja berbahaya melonjak dari <b>2.362 → 2.613 jam/thn</b> (stop-work +73%!).
          </div>
        </div>

        <div class="w-card">
          <div class="w-hdr mag">TOP PROVINSI EROSI UPAH &amp; TIGA CELAH</div>
          {top_prov}
          {formal_bar}
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center;background:#FDF6F4;border-radius:10px;padding:6px;">
            <div>{d97}<div style="font-size:8.8px;font-weight:800;color:{PAL['magenta']};">Luput Suhu</div></div>
            <div>{d82}<div style="font-size:8.8px;font-weight:800;color:{PAL['teal']};">Reduksi 2024</div></div>
            <div>{d76}<div style="font-size:8.8px;font-weight:800;color:{PAL['coral']};">Tanpa BPU</div></div>
          </div>
        </div>
      </div>
    </section>

    <!-- MEGA-FRAME 2: COOL LAGOON-TEAL (TEDUH-ID SYSTEMS ARCHITECTURE) -->
    <section class="mega-cool">
      <!-- Cool Row 1: What is TEDUH-ID + 01 3 Main Variables -->
      <div class="cool-r1">
        <div class="c-card" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div class="c-hdr">SISTEM TEDUH-ID — BEDA JAM, BEDA PERLINDUNGAN</div>
          <div style="display:flex;gap:12px;align-items:center;">
            <div style="flex:1;font-size:10.7px;line-height:1.42;">
              <b>TEDUH-ID</b> menerjemahkan fisika <b>WBGT</b> menjadi kalender jam aman <b>Permenaker No. 5/2018</b> (<code>27,5° / 29,0° / 30,5°C</code>), pergeseran kerja <b>06–11 + 15–17</b>, <i>shelter</i> penahan 80% radiasi, dan subsidi <b>BPJS TK BPU Rp 16.800/bln</b> berbasis prioritas klaster.
            </div>
            <div style="background:#F2FAFA;border:1.3px solid #B5E1DF;border-radius:11px;padding:8px 10px;text-align:center;width:190px;flex-shrink:0;">
              {sdgs}
              <div style="font-family:'Montserrat',sans-serif;font-weight:800;font-size:9px;color:{PAL['lagoon']};margin-top:4px;">SDG 13 · SDG 8.8 · SDG 1</div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:6px;">
            <div style="background:{PAL['coral']};color:#fff;border-radius:7px;padding:4px 7px;font-size:9px;font-weight:800;text-align:center;">TEDUH-Map</div>
            <div style="background:{PAL['magenta']};color:#fff;border-radius:7px;padding:4px 7px;font-size:9px;font-weight:800;text-align:center;">TEDUH-Clock</div>
            <div style="background:{PAL['teal']};color:#fff;border-radius:7px;padding:4px 7px;font-size:9px;font-weight:800;text-align:center;">TEDUH-Shift</div>
            <div style="background:{PAL['olive']};color:#fff;border-radius:7px;padding:4px 7px;font-size:9px;font-weight:800;text-align:center;">TEDUH-BPU</div>
          </div>
        </div>

        <div class="c-card">
          <div class="c-hdr teal"><span>3 VARIABEL UTAMA INDEKS RISIKO TEDUH-ID</span><span class="sec-num">01</span></div>
          <div class="var-3">
            <div class="var-tile" style="border-top:4px solid {PAL['coral']};">
              <div class="var-ico" style="background:{PAL['coral']};">H</div>
              <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:11px;color:{PAL['lagoon']};">HAZARD (WBGT)</div>
              <div style="font-size:9.3px;line-height:1.3;color:{PAL['ink_soft']};margin-top:2px;">NASA POWER 42 thn + 2024 jam-jaman; hari &gt;27,5°C, tren Theil-Sen, GEV &amp; CMIP6.</div>
            </div>
            <div class="var-tile" style="border-top:4px solid {PAL['mango']};">
              <div class="var-ico" style="background:{PAL['mango']};">E</div>
              <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:11px;color:{PAL['lagoon']};">EXPOSURE (INFORMAL)</div>
              <div style="font-size:9.3px;line-height:1.3;color:{PAL['ink_soft']};margin-top:2px;">BPS Sakernas 2025 (57,8% informal), UMP 2026, &amp; estimasi erosi upah ILO (WLF 350–400W).</div>
            </div>
            <div class="var-tile" style="border-top:4px solid {PAL['teal']};">
              <div class="var-ico" style="background:{PAL['teal']};">V</div>
              <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:11px;color:{PAL['lagoon']};">VULNERABILITY &amp; GATE</div>
              <div style="font-size:9.3px;line-height:1.3;color:{PAL['ink_soft']};margin-top:2px;">Kemiskinan P0, cakupan BPJS BPU (16–24%), &amp; <b>Quality Gate Elevasi</b> dataran tinggi.</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Cool Row 2: Left Staircase + SWOT | Right 02 Cycle + 03 4-Cluster + 04 Strategy Matrix -->
      <div class="cool-r2">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div class="c-card" style="flex:1.15;">
            <div class="c-hdr">BAGAIMANA TEDUH-ID MENENTUKAN PRIORITAS &amp; AKSI?</div>
            {staircase}
          </div>
          <div class="c-card" style="flex:0.85;display:flex;flex-direction:column;justify-content:space-between;">
            <div class="c-hdr olive">KEUNGGULAN &amp; ANALISIS S.W.O.T TEDUH-ID</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;font-size:9.4px;line-height:1.3;">
              <div style="background:#EAF7F6;border-left:4px solid {PAL['teal']};border-radius:8px;padding:6px 8px;">
                <b style="color:{PAL['teal']};">STRENGTHS:</b> Fisika r=0,981 (RMSE 0,50°C), sah Permenaker 5/2018, biaya adaptasi &amp; BPU sangat rendah.
              </div>
              <div style="background:#FFF6EB;border-left:4px solid {PAL['mango']};border-radius:8px;padding:6px 8px;">
                <b style="color:{PAL['mango']};">WEAKNESSES:</b> Grid satelit 55 km belum tangkap UHI lokal tanpa stasiun BMKG; pilot lapangan belum diukur.
              </div>
              <div style="background:#EEF5E6;border-left:4px solid {PAL['olive']};border-radius:8px;padding:6px 8px;">
                <b style="color:{PAL['olive']};">OPPORTUNITIES:</b> Rekor 2024–2026, pilot kampus–pemda UGM/Sleman (-93,8%), pipeline kalibrasi BMKG otomatis.
              </div>
              <div style="background:#FCECEB;border-left:4px solid {PAL['coral']};border-radius:8px;padding:6px 8px;">
                <b style="color:{PAL['coral']};">THREATS:</b> SSP5-8.5 (+1,48°C 2050), ruang fiskal APBD Klaster 1 timpang, risiko kepatuhan proyek rendah.
              </div>
            </div>
            <div style="background:{PAL['lagoon']};color:#fff;border-radius:8px;padding:6px 10px;font-size:9.5px;text-align:center;margin-top:5px;">
              <b>Alur T·E·D·U·H:</b> Telusuri → Evaluasi → Dorong Shift &amp; Shelter → Upgrade BPU → Hitung Ulang
            </div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:grid;grid-template-columns:466px 1fr;gap:10px;height:252px;">
            <div class="c-card">
              <div class="c-hdr teal"><span>DATA &amp; FISIKA PRE-PROCESSING</span><span class="sec-num">02</span></div>
              {cycle}
            </div>
            <div class="c-card">
              <div class="c-hdr"><span>SPATIAL &amp; RISK MATRIX (GMM k=4)</span><span class="sec-num">03</span></div>
              <div class="quad-2x2">
                <div class="q-box" style="border-left:4px solid {PAL['coral']};">
                  <b style="color:{PAL['coral']};">KLASTER 2 · Prioritas Ekonomi</b>19 prov (Jatim, Jateng, Sumsel, Riau) · <b>81,7% rugi</b> · 359 hr · WLF 24,8%.
                </div>
                <div class="q-box" style="border-left:4px solid {PAL['mango']};">
                  <b style="color:{PAL['mango']};">KLASTER 1 · Kritis Ganda</b>14 prov (Papua Tgh 79,4, NTT, Maluku) · 12,6% rugi · <b>P0 12,8%</b> · Inf 64,2%.
                </div>
                <div class="q-box" style="border-left:4px solid {PAL['teal']};">
                  <b style="color:{PAL['teal']};">KLASTER 3 · Transisi Tropis</b>3 prov (Jabar*, Sumbar, Sulut) · 260 hr · pisahkan pesisir vs pegunungan.
                </div>
                <div class="q-box" style="border-left:4px solid {PAL['lagoon']};">
                  <b style="color:{PAL['lagoon']};">KLASTER 4 · Quality Gate</b>2 prov (Papua Peg. 1.650m = 0 hr &amp; P. Barat) · jangan salah alokasi!
                </div>
              </div>
              <div style="font-size:9px;color:{PAL['ink_soft']};margin-top:5px;">Evaluasi GMM k=2..6 mencapai BIC minimum eksak pada k=4 (BIC=230,06).</div>
            </div>
          </div>

          <div class="c-card" style="flex:1;">
            <div class="c-hdr olive"><span>MATRIKS STRATEGI PRIORITAS WILAYAH &amp; SINERGI STAKEHOLDER</span><span class="sec-num">04</span></div>
            <table class="strat-tbl">
              <thead>
                <tr>
                  <th style="background:{PAL['coral']};width:33.3%;">PRIORITAS EKONOMI (KLASTER 2 · 19 PROV)</th>
                  <th style="background:{PAL['mango']};width:33.3%;">KRITIS GANDA (KLASTER 1 · 14 PROV)</th>
                  <th style="background:{PAL['teal']};width:33.3%;">TRANSISI &amp; QUALITY GATE (KLASTER 3–4)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <b>Tujuan:</b> Pangkas puncak erosi Rp 164,9 T/thn.<br/>
                    <b>1.</b> Klausul wajib shift pagi (06–11 + 15–17) di proyek publik (Disnakerda &amp; Kontraktor).<br/>
                    <b>2.</b> Shelter teduh + hidrasi di pangkalan ojol, pasar, &amp; pelabuhan (Kurangi -80% radiasi).<br/>
                    <b>3.</b> Subsidi APBD/CSR BPU Rp 16.800/bln terpadan DTKS/P3KE (Pemda &amp; BPJS TK).
                  </td>
                  <td>
                    <b>Tujuan:</b> Lindungi pekerja miskin (P0 12,8%) &amp; informal (64,2%).<br/>
                    <b>1.</b> Subsidi BPU dukungan pusat/DAK karena ruang fiskal APBD terbatas.<br/>
                    <b>2.</b> Kalender TEDUH-Clock di puskesmas &amp; kelompok tani/nelayan (BMKG &amp; Dinkes).<br/>
                    <b>3.</b> Mitigasi panas ekstrem ekuatorial (Boven Digoel 37,9°C) via shelter desa.
                  </td>
                  <td>
                    <b>Tujuan:</b> Hindari salah sasaran &amp; siapkan adaptasi 2050.<br/>
                    <b>1.</b> Pertahankan <b>Quality Gate Elevasi</b> (Wamena 1.650m = 0 hr) agar anggaran tepat.<br/>
                    <b>2.</b> Pisahkan zona pesisir Pantura/Bodebek vs dataran tinggi Bandung (Jabar).<br/>
                    <b>3.</b> Pilot kalibrasi sensor mikro BMKG &amp; kampus (koridor Sleman/UGM -93,8%).
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Cool Row 3: Backtest + Efficiency + Conclusion -->
      <div class="cool-r3">
        <div class="c-card" style="padding:8px 12px;">
          <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:10.5px;color:{PAL['teal']};margin-bottom:2px;">BACKTEST 2024: SHIFT PAGI + SHELTER (-82,4% NASIONAL)</div>
          {cf_cities}
        </div>
        <div class="c-card" style="padding:9px 12px;display:flex;flex-direction:column;justify-content:space-between;">
          <div style="display:flex;justify-content:space-between;align-items:baseline;">
            <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:10.5px;color:{PAL['coral']};">EFISIENSI SUBSIDI BPU VS EROSI UPAH</div>
            <span style="background:{PAL['olive']};color:#fff;font-family:'Montserrat',sans-serif;font-weight:900;font-size:9.5px;padding:2px 8px;border-radius:999px;">RASIO HEMAT 27×</span>
          </div>
          {bpu_bar}
          <div style="font-size:9.4px;color:{PAL['ink_soft']};line-height:1.32;background:#F5FBFB;border-radius:8px;padding:5px 8px;">
            <b>Mitigasi Lapangan:</b> Ojol/PKL fokus shelter &amp; hidrasi tanpa larangan kerja; padankan DTKS/P3KE; angka simulasi divalidasi lewat uji pilot sensor WBGT.
          </div>
        </div>
        <div class="c-card" style="background:linear-gradient(135deg,{PAL['lagoon']},#095668);color:#fff;border:none;display:flex;flex-direction:column;justify-content:center;">
          <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:12px;color:{PAL['seafoam']};margin-bottom:4px;">KESIMPULAN</div>
          <p style="font-size:10.3px;line-height:1.42;color:#EDF9F8;">
            Data 42 tahun membuktikan panas ekstrem hadir hampir tiap tahun dan <b style="color:{PAL['blush']};">96,8% hari bahayanya tak terbaca termometer</b>. <b style="color:{PAL['aqua']};">TEDUH-ID</b> menerjemahkan WBGT menjadi shift pagi, shelter teduh, &amp; proteksi BPJS BPU secara tepat sasaran.
          </p>
        </div>
      </div>
    </section>
  </main>

  {footer}
</div>
</body>
</html>'''


if __name__ == "__main__":
    d = TeduhData()
    for name, fn in [
        ("03_TEDUH_HighContrast_Magazine_DarkBand", build_poster_03),
        ("04_TEDUH_DualTone_Systems_Atlas", build_poster_04),
    ]:
        html_p = OUT_DIR / f"{name}.html"
        png_p = OUT_DIR / f"{name}.png"
        html_p.write_text(fn(d), encoding="utf-8")
        sz, dims = render_html_to_a3_png(html_p, png_p)
        print(f"[OK] {name}: {dims[0]}x{dims[1]} px, {sz/1024/1024:.2f} MB -> {png_p}")
