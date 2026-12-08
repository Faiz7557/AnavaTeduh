"""
Build & render TEDUH-ID Infographic Posters 01 & 02 (A3 Portrait, 3508x4960 px @ 300 DPI):
  - Poster 01: Tropical Panoramic Coastal + Analytical Dashboard + Architectural Cross-Section Corridor
  - Poster 02: Warm Editorial Section Ribbons + Framed Cards + 3-Phone Showcase & Vertical T.E.D.U.H. Acrostic
"""
from __future__ import annotations

from pathlib import Path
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
    svg_sunburst_wheel,
    svg_teduh_logo,
    svg_top_provinces_loss,
    svg_tropical_corridor_cross_section,
)
from teduh_svg_extra import (
    svg_bpu_vs_loss_bar,
    svg_cluster_donut_compact,
    svg_concentration_bars,
    svg_deceptive_days_bar,
    svg_formal_informal_bar,
)


def build_poster_01(d: TeduhData) -> str:
    """Poster 01: Tropical Panoramic Coastal + Analytical Bento + Cross-Section Corridor Architecture."""
    qr = svg_qr_code("https://anavafest.com/kis21-teduh-id-data-notebook", size=112, fg=PAL["lagoon"], bg="#FFFFFF")
    logo = svg_teduh_logo(58)
    sdgs = svg_sdg_badges(46, gap=6)
    footer = svg_anava21_footer(1754, 68, team_code="KIS21-TEDUH")

    formal_bar = svg_formal_informal_bar(488, 82, "light")
    sunburst = svg_sunburst_wheel(d, 304)
    d97 = svg_donut(96.8, PAL["magenta"], 86, "97%", "Luput", "#F3DCE7", PAL["lagoon"], 10)
    d82 = svg_donut(82.4, PAL["teal"], 86, "82%", "Turun", "#D8F0EE", PAL["lagoon"], 10)
    d76 = svg_donut(76.0, PAL["coral"], 86, "76%", "Non-BPU", "#F7DDD9", PAL["lagoon"], 10)

    top_prov = svg_top_provinces_loss(d, 412, 168, n=5, theme="light")
    hr12 = svg_hourly_wbgt_12h(d, 742, 186, "light", "p1_hr")
    mo12 = svg_monthly_strip_12m(d, 742, 62, "light")
    tr42 = svg_42yr_trend(d, 366, 174, "light", "p1_tr")
    cmip = svg_cmip6_projection(d, 366, 174, "light", "p1_cm")
    indo_map = svg_indonesia_map(d, 858, 286, "light", True, "p1_map")
    conc = svg_concentration_bars(428, 70, "light")

    corridor = svg_tropical_corridor_cross_section(962, 368)
    phone = svg_phone_mockup("clock", 188, 358, "Yogyakarta (UGM)")
    palm_l = svg_palm_corner(PAL["olive"], 0.16, 170, False)
    palm_r = svg_palm_corner(PAL["aqua"], 0.22, 170, True)

    return f'''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"/>
<title>TEDUH-ID — Poster 01 (Tropical Panoramic Architectural)</title>
<style>
{font_face_css()}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
html, body {{
  width: 1754px; height: 2480px; overflow: hidden;
  background: #EFF9F8;
  font-family: 'Poppins', sans-serif;
  color: {PAL['lagoon']};
  -webkit-font-smoothing: antialiased;
}}
.page {{
  width: 1754px; height: 2480px;
  display: flex; flex-direction: column;
  background:
    radial-gradient(650px 420px at 8% 18%, rgba(246,183,180,0.22), transparent 70%),
    radial-gradient(750px 500px at 92% 38%, rgba(166,227,224,0.34), transparent 70%),
    linear-gradient(180deg, #E8F7F6 0%, #F5FBFB 42%, #EEF8F7 100%);
  position: relative;
}}

/* HEADER: Panoramic Tropical Coastline & Sun-to-Shade Wave */
.hero {{
  position: relative; height: 326px; width: 100%; overflow: hidden;
  background: linear-gradient(112deg, #C65A4B 0%, #E38F7A 20%, #0A8F9D 54%, #063B4D 100%);
  padding: 20px 36px 0;
  color: #fff;
}}
.hero-photo {{
  position: absolute; inset: 0; opacity: 0.20;
  background: url('{d.img_hero}') center/cover no-repeat;
  mix-blend-mode: luminosity;
}}
.hero-palm-l {{ position: absolute; left: -16px; top: -14px; z-index: 1; }}
.hero-palm-r {{ position: absolute; right: -14px; top: -10px; z-index: 1; }}
.hero-top {{
  position: relative; z-index: 3;
  display: flex; align-items: center; justify-content: space-between;
}}
.brand-pill {{
  display: flex; align-items: center; gap: 12px;
  background: rgba(6,59,77,0.72); border: 1.5px solid rgba(166,227,224,0.55);
  border-radius: 999px; padding: 6px 18px 6px 8px;
  backdrop-filter: blur(6px);
}}
.brand-pill .b-title {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 18px; letter-spacing: 0.8px; color: #fff; }}
.brand-pill .b-sub {{ font-size: 10.5px; color: {PAL['seafoam']}; font-weight: 600; }}
.hero-meta {{ display: flex; align-items: center; gap: 12px; }}
.tag-chip {{
  background: rgba(255,255,255,0.16); border: 1.4px solid rgba(255,255,255,0.45);
  border-radius: 999px; padding: 6px 14px; font-size: 11px; font-weight: 700; letter-spacing: 0.5px;
}}
.hero-center {{
  position: relative; z-index: 3; text-align: center; margin-top: 8px;
}}
.hero-title {{
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 46px; line-height: 1.05;
  letter-spacing: -0.5px; color: #FFFFFF;
  text-shadow: 0 4px 18px rgba(6,59,77,0.42);
}}
.hero-title span {{ color: {PAL['seafoam']}; }}
.hero-subtitle {{
  display: inline-block; margin-top: 8px;
  background: {PAL['mango']}; color: #fff;
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 16.5px;
  padding: 5px 22px; border-radius: 999px; letter-spacing: 0.3px;
  box-shadow: 0 4px 12px rgba(6,59,77,0.28);
}}
.hero-prelude {{
  margin: 10px auto 0; max-width: 1280px;
  background: rgba(6,59,77,0.68); border: 1px solid rgba(166,227,224,0.4);
  border-radius: 12px; padding: 8px 18px;
  font-size: 12.2px; line-height: 1.42; color: #F2FAFA;
}}
.hero-prelude strong {{ color: {PAL['blush']}; }}
.hero-wave {{
  position: absolute; left: 0; right: 0; bottom: -1px; z-index: 2; width: 100%; height: 42px;
}}

/* BODY WORKSPACE */
.body-wrap {{
  flex: 1; padding: 12px 28px 12px; display: flex; flex-direction: column; gap: 12px;
}}

.card {{
  background: #FFFFFF; border-radius: 16px;
  border: 1.6px solid {PAL['border']};
  box-shadow: 0 5px 16px rgba(6,59,77,0.06);
  padding: 13px 15px; position: relative; overflow: hidden;
}}
.card-hdr {{
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  background: linear-gradient(90deg, {PAL['lagoon']} 0%, {PAL['teal']} 100%);
  color: #fff; border-radius: 10px; padding: 6px 13px; margin-bottom: 10px;
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 13px; letter-spacing: 0.4px;
}}
.card-hdr.warm {{ background: linear-gradient(90deg, {PAL['coral']} 0%, {PAL['mango']} 100%); }}
.card-hdr.magenta {{ background: linear-gradient(90deg, {PAL['magenta']} 0%, {PAL['coral']} 100%); }}
.card-hdr.olive {{ background: linear-gradient(90deg, {PAL['olive']} 0%, {PAL['teal']} 100%); }}
.hdr-pill {{
  font-family: 'PlexMono', monospace; font-size: 10px; font-weight: 600;
  background: rgba(255,255,255,0.20); padding: 2px 8px; border-radius: 999px;
}}

/* ROW 1: Latar Belakang (3 columns) */
.row1 {{ display: grid; grid-template-columns: 528px 448px 1fr; gap: 12px; height: 508px; }}

.tahukah-box {{
  background: linear-gradient(155deg, #FFF7F5 0%, #FFFFFF 65%, #EDF9F8 100%);
  border: 2px solid {PAL['peach']};
}}
.tahukah-title {{
  font-family: 'GochiHand', 'Montserrat', cursive; font-size: 33px; line-height: 1;
  color: {PAL['lagoon']}; margin-bottom: 6px;
  display: flex; align-items: center; gap: 8px;
}}
.tahukah-title span {{ color: {PAL['magenta']}; }}
.hook-ring {{
  background: linear-gradient(135deg, {PAL['bg_blush']} 0%, #FFF 100%);
  border-left: 5px solid {PAL['coral']}; border-radius: 10px; padding: 10px 12px;
  margin-bottom: 10px;
}}
.big-pct {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 32px; color: {PAL['coral']}; line-height: 1; }}
.feb-box {{
  background: {PAL['lagoon']}; color: #fff; border-radius: 12px; padding: 10px 13px;
  margin-top: 8px; font-size: 11.4px; line-height: 1.42;
}}
.feb-box strong {{ color: {PAL['seafoam']}; }}
.feb-box .hl {{ color: {PAL['mango']}; font-weight: 800; }}

.kpi-stack {{ display: flex; flex-direction: column; gap: 7px; margin-bottom: 9px; }}
.kpi-item {{
  display: flex; align-items: center; gap: 11px;
  background: #F6FBFB; border: 1.2px solid #D3EAE9; border-radius: 11px; padding: 7px 11px;
}}
.kpi-num {{
  min-width: 96px; font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 20px; line-height: 1;
  text-align: center; padding: 6px 6px; border-radius: 8px; color: #fff;
}}
.kpi-txt {{ font-size: 10.7px; line-height: 1.32; color: {PAL['lagoon']}; }}
.kpi-txt b {{ font-weight: 800; }}

/* ROW 2: Pembahasan (2 columns) */
.row2 {{ display: grid; grid-template-columns: 780px 1fr; gap: 12px; height: 672px; }}
.col-stack {{ display: flex; flex-direction: column; gap: 11px; }}
.dual-charts {{ display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }}
.mini-sub {{
  background: #F7FCFB; border: 1px solid #D5EAE9; border-radius: 10px; padding: 8px 9px;
}}
.mini-sub-t {{
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10.6px; color: {PAL['lagoon']};
  margin-bottom: 4px; display: flex; justify-content: space-between;
}}

.cluster-tbl {{
  width: 100%; border-collapse: collapse; font-size: 10.2px; margin-top: 6px;
}}
.cluster-tbl th {{
  background: {PAL['lagoon']}; color: #fff; padding: 5px 7px; text-align: left;
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 9.5px;
}}
.cluster-tbl td {{ padding: 4.8px 7px; border-bottom: 1px solid #DCEEEB; }}
.cluster-tbl tr:nth-child(even) td {{ background: #F4FAFA; }}
.c-dot {{ display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-right: 5px; vertical-align: middle; }}

.mini-cases {{ display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 7px; }}
.case-card {{
  border-radius: 10px; padding: 8px 10px; font-size: 10.3px; line-height: 1.34;
}}
.case-yogya {{ background: #EAF7F6; border-left: 4px solid {PAL['teal']}; }}
.case-pekan {{ background: #FCECEB; border-left: 4px solid {PAL['magenta']}; }}
.quote-bar {{
  margin-top: 7px; background: linear-gradient(90deg, #063B4D, #0A6373);
  color: #fff; border-radius: 10px; padding: 7px 12px; font-size: 10.4px; line-height: 1.36;
  display: flex; align-items: center; gap: 10px;
}}

/* ROW 3: Solusi TEDUH-ID Cross-Section + Workflow + Phone + Kesimpulan */
.row3 {{
  flex: 1;
  background: linear-gradient(180deg, #FFFFFF 0%, #EAF7F6 100%);
  border: 2.2px solid {PAL['teal']}; border-radius: 18px;
  padding: 13px 16px; display: flex; flex-direction: column; gap: 10px;
  box-shadow: 0 8px 22px rgba(6,59,77,0.09);
}}
.sol-top {{
  display: flex; align-items: center; justify-content: space-between; gap: 14px;
  border-bottom: 1.5px dashed #B5DFDD; padding-bottom: 8px;
}}
.sol-brand {{ display: flex; align-items: center; gap: 11px; }}
.sol-brand h2 {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 25px; color: {PAL['lagoon']}; line-height: 1; }}
.sol-brand p {{ font-size: 11.2px; color: {PAL['teal']}; font-weight: 700; margin-top: 2px; }}
.feat-strip {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; flex: 1; max-width: 1120px; }}
.feat-pill {{
  background: #F4FAFA; border: 1.3px solid #C2E4E2; border-radius: 10px; padding: 6px 10px;
  font-size: 9.8px; line-height: 1.28;
}}
.feat-pill b {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 10.8px; display: block; margin-bottom: 2px; }}

.sol-main {{ display: grid; grid-template-columns: 966px 468px 1fr; gap: 12px; flex: 1; }}
.sol-left {{ display: flex; flex-direction: column; gap: 9px; }}
.mat-grid {{ display: grid; grid-template-columns: 1fr 1fr; gap: 9px; flex: 1; }}
.mat-box {{
  background: #FFFFFF; border: 1.3px solid #CBE4E3; border-radius: 11px; padding: 9px 11px;
  font-size: 10.1px; line-height: 1.34;
}}
.mat-box h4 {{
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 10.8px;
  color: #fff; padding: 3px 9px; border-radius: 6px; display: inline-block; margin-bottom: 6px;
}}
.mat-box ul {{ padding-left: 14px; }}
.mat-box li {{ margin-bottom: 3.5px; }}

.sol-mid {{ display: flex; flex-direction: column; gap: 8px; }}
.teduh-steps {{ display: flex; flex-direction: column; gap: 5px; }}
.t-step {{
  display: flex; align-items: center; gap: 9px; background: #FFFFFF;
  border: 1.2px solid #CDE5E4; border-radius: 10px; padding: 6px 9px;
}}
.t-badge {{
  width: 28px; height: 28px; border-radius: 8px; color: #fff; flex-shrink: 0;
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 14px;
  display: flex; align-items: center; justify-content: center;
}}
.t-txt {{ font-size: 10.0px; line-height: 1.26; }}
.t-txt b {{ font-family: 'Montserrat', sans-serif; font-weight: 800; color: {PAL['lagoon']}; }}

.swot-grid {{ display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }}
.sw-box {{ border-radius: 8px; padding: 6px 8px; font-size: 9.2px; line-height: 1.26; background: #fff; border: 1.2px solid #CDE5E4; }}
.sw-box b {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 9.5px; display: block; margin-bottom: 1.5px; }}

.concl-box {{
  background: linear-gradient(135deg, {PAL['lagoon']} 0%, #09596A 100%);
  color: #fff; border-radius: 12px; padding: 10px 12px; font-size: 10.4px; line-height: 1.38;
  flex: 1;
}}
.concl-box h4 {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 12px; color: {PAL['seafoam']}; margin-bottom: 4px; letter-spacing: 0.4px; }}
.concl-box strong {{ color: {PAL['blush']}; }}

.sol-right {{ display: flex; flex-direction: column; align-items: center; justify-content: space-between; gap: 8px; }}
.qr-card {{
  width: 100%; background: {PAL['lagoon']}; color: #fff; border-radius: 13px;
  padding: 9px 10px; text-align: center;
  display: flex; flex-direction: column; align-items: center; gap: 5px;
}}
.qr-card .qt {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10.5px; color: {PAL['seafoam']}; }}
.qr-card .qs {{ font-size: 8.6px; color: #DDF3F2; line-height: 1.25; }}
</style>
</head>
<body>
<div class="page">
  <!-- HEADER -->
  <header class="hero">
    <div class="hero-photo"></div>
    <div class="hero-palm-l">{palm_l}</div>
    <div class="hero-palm-r">{palm_r}</div>
    <div class="hero-top">
      <div class="brand-pill">
        {logo}
        <div>
          <div class="b-title">TEDUH-ID</div>
          <div class="b-sub">ATLAS STRES PANAS KERJA · INDONESIA</div>
        </div>
      </div>
      <div class="hero-meta">
        <div class="tag-chip">SUBTEMA: CLIMATE CHANGE</div>
        <div class="tag-chip">KIS ANAVA #21 · FMIPA UGM</div>
        {sdgs}
      </div>
    </div>
    <div class="hero-center">
      <h1 class="hero-title">PANAS YANG TAK TERBACA <span>TERMOMETER</span></h1>
      <div class="hero-subtitle">Memetakan Stres Panas Kerja (WBGT), Menentukan Prioritas Proteksi Pekerja Informal</div>
      <div class="hero-prelude">
        Pernahkah kamu keluar rumah saat termometer menunjuk <strong>32°C</strong> dan merasa hari biasa saja? Padahal di bawah terik lembap tropis, tubuh pekerja luar ruang sudah melewati <strong>batas aman hukum Permenaker No. 5/2018</strong>. Melindungi mereka dimulai dari ukuran panas yang jujur.
      </div>
    </div>
    <svg class="hero-wave" viewBox="0 0 1754 42" preserveAspectRatio="none">
      <path d="M0 16 Q220 42 460 18 T940 20 T1420 14 T1754 24 L1754 42 L0 42 Z" fill="#EFF9F8"/>
      <path d="M0 24 Q260 2 540 24 T1100 18 T1754 28 L1754 42 L0 42 Z" fill="#EFF9F8" fill-opacity="0.55"/>
    </svg>
  </header>

  <main class="body-wrap">
    <!-- ROW 1: LATAR BELAKANG -->
    <section class="row1">
      <!-- Col 1: Tahukah Kamu? -->
      <div class="card tahukah-box">
        <div class="tahukah-title">Tahukah Kamu<span>?</span></div>
        <div class="hook-ring">
          <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:4px;">
            <span class="big-pct">57,80%</span>
            <span style="font-size:11.8px;font-weight:800;color:{PAL['lagoon']};">Tenaga Kerja Indonesia (&gt;80 Juta Orang)</span>
          </div>
          <p style="font-size:11.2px;line-height:1.4;">
            bekerja di <b>sektor informal</b> (BPS Sakernas 2025)—mayoritas di bawah terik matahari (petani, konstruksi, ojol, PKL) dan dibayar harian. BMKG mencatat <b>2024 tahun terpanas (27,50°C; +0,80°C)</b> dan <b>Agu 2026 kembali +0,95°C</b> (rekor <b>37,9°C</b> di Boven Digoel).
          </p>
        </div>
        {formal_bar}
        <div class="feb-box">
          Riset <strong>FEB UGM</strong> &amp; William &amp; Mary membuktikan tiap kenaikan <span class="hl">+1°C</span> menggerus omzet usaha kecil <span class="hl">13–14%</span> dan pendapatan pekerja hingga <span class="hl">20%</span> — artinya <strong>1 dari 5 rupiah penghasilan harian</strong> hilang hanya karena cuaca makin panas!
        </div>
        <div style="margin-top:9px;display:flex;align-items:center;justify-content:space-between;background:#EAF7F6;border-radius:10px;padding:7px 11px;font-size:10.3px;">
          <div><b>Target SDGs:</b> SDG 13 (Iklim) · SDG 8.8 (Kerja Aman) · SDG 1 (Proteksi Rentan)</div>
          <span style="font-family:'PlexMono',monospace;font-weight:700;color:{PAL['teal']};">636.120 baris</span>
        </div>
      </div>

      <!-- Col 2: Impact KPIs + Top 5 Provinces -->
      <div class="card">
        <div class="card-hdr warm">DAMPAK &amp; ESKALASI STRES PANAS <span class="hdr-pill">1984–2026</span></div>
        <div class="kpi-stack">
          <div class="kpi-item">
            <div class="kpi-num" style="background:{PAL['magenta']};">96,8%</div>
            <div class="kpi-txt"><b>Hari Termometer Menipu (2024):</b> 319,7 hr/thn WBGT &gt;27,5°C terjadi saat Tmax ≤33°C (Kalbar, Jambi, Riau: 366 hr).</div>
          </div>
          <div class="kpi-item">
            <div class="kpi-num" style="background:{PAL['coral']};">89,9%</div>
            <div class="kpi-txt"><b>Jam Stop-Work di 10.00–14.00:</b> 9 dari 10 jam kritis (&gt;30,5°C) menumpuk di lima jam tengah hari.</div>
          </div>
          <div class="kpi-item">
            <div class="kpi-num" style="background:{PAL['mango']};">~1,1 th</div>
            <div class="kpi-txt"><b>Lonjakan GEV (LRT=25,66):</b> Panas "1-dalam-20-tahun" era 1984 (32,16°C) kini datang hampir tiap tahun (32/38 prov sig.).</div>
          </div>
        </div>
        <div style="font-family:'Montserrat',sans-serif;font-weight:800;font-size:10.8px;color:{PAL['lagoon']};margin-bottom:2px;">Top 5 Provinsi Kerugian Upah Informal (44% Nasional)</div>
        {top_prov}
      </div>

      <!-- Col 3: Radial Sunburst + 3 Celah -->
      <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div class="card-hdr magenta">EROSI EKONOMI &amp; TIGA CELAH LAPANGAN <span class="hdr-pill">ILO × BPS</span></div>
        <div style="display:flex;align-items:center;gap:14px;">
          <div style="flex-shrink:0;">{sunburst}</div>
          <div style="flex:1;display:flex;flex-direction:column;gap:8px;">
            <div style="background:#FDF4F2;border-left:4px solid {PAL['coral']};border-radius:9px;padding:8px 10px;font-size:10.6px;line-height:1.38;">
              <b>Rp 201,8 T/thn</b> tergerus (rentang <b>Rp 98,2–335,9 T</b>; selaras <i>Lancet Countdown</i> USD 21,7 M/thn). Top 10 provinsi memuat <b>66,0%</b> kerugian.
            </div>
            <div style="background:#EEF8F7;border-left:4px solid {PAL['teal']};border-radius:9px;padding:8px 10px;font-size:10.4px;line-height:1.36;">
              <b>Peluang Efisien:</b> Subsidi BPJS TK BPU hanya <b>Rp 16.800/bln</b> (seporsi makan siang) → total <b>Rp 6,73 T/thn</b> vs potensi hemat <b>Rp 183,1 T/thn</b>!
            </div>
            <div style="background:#FFF6EB;border-left:4px solid {PAL['mango']};border-radius:9px;padding:8px 10px;font-size:10.2px;line-height:1.35;">
              <b>Validasi Fisika Ketat:</b> Stull (2011) + Liljegren (2008) vs jam-jaman 2024 (n=13.908): <b>r = 0,981</b>, RMSE <b>0,50°C</b>.
            </div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:6px;background:#F6FBFB;border-radius:11px;padding:7px 10px;border:1px solid #D5ECEB;">
          <div style="display:flex;align-items:center;gap:7px;">{d97}<div style="font-size:9.7px;line-height:1.25;"><b>Buta Lembap</b><br/>96,8% lolos alarm suhu biasa</div></div>
          <div style="display:flex;align-items:center;gap:7px;">{d82}<div style="font-size:9.7px;line-height:1.25;"><b>Shift+Shelter</b><br/>Pangkas 82,4% jam bahaya</div></div>
          <div style="display:flex;align-items:center;gap:7px;">{d76}<div style="font-size:9.7px;line-height:1.25;"><b>Belum Ber-BPU</b><br/>&gt;70 juta informal tanpa jaring</div></div>
        </div>
      </div>
    </section>

    <!-- ROW 2: PEMBAHASAN (WAKTU, TREN, PETA 38 PROVINSI) -->
    <section class="row2">
      <!-- Left: Temporal + Trend + CMIP6 -->
      <div class="col-stack">
        <div class="card" style="height:356px;">
          <div class="card-hdr">KAPAN PANAS MEMUKUL? PROFIL 12 JAM &amp; DUA PUNCAK MUSIM <span class="hdr-pill">404.064 JAM · 2024</span></div>
          {hr12}
          <div style="margin-top:4px;">{mo12}</div>
          <p style="font-size:10.3px;line-height:1.34;margin-top:5px;color:{PAL['ink_soft']};">
            <b style="color:{PAL['magenta']};">Dua puncak nasional (Feb–Mei &amp; Okt–Nov)</b>, sementara kota ekuatorial (<b>Pekanbaru &amp; Palembang</b>) berada di zona merah &gt;30,5°C <b>12 bulan penuh</b>. Menggeser kerja sebelum 11.00 langsung memotong jantung bahaya.
          </p>
        </div>

        <div class="card" style="flex:1;">
          <div class="card-hdr warm">TREN 42 TAHUN (1984–2025) &amp; PROYEKSI CMIP6 2050 <span class="hdr-pill">NASA + WORLD BANK CCKP</span></div>
          <div class="dual-charts">
            <div class="mini-sub">
              <div class="mini-sub-t"><span>Pemanasan 42 Thn WBGT</span><span style="color:{PAL['coral']};">+3,9 hr/dek</span></div>
              {tr42}
            </div>
            <div class="mini-sub">
              <div class="mini-sub-t"><span>Proyeksi Jam Bahaya 2050</span><span style="color:{PAL['magenta']};">+1,48°C SSP5-8.5</span></div>
              {cmip}
            </div>
          </div>
          <p style="font-size:10.2px;line-height:1.34;margin-top:6px;color:{PAL['ink_soft']};">
            <b>35/38 provinsi</b> memanas signifikan (Hamed–Rao MK p=3,9×10⁻⁶). Anomali 2026 YTD naik <b>+0,47°C</b> (+11,3 hr &gt;27,5°C). Pada 2050 (SSP5-8.5), jam bahaya naik ke <b>2.613 jam/thn</b> dan jam <i>stop-work</i> melonjak <b>+73%</b> (758 → 1.312 jam).
          </p>
        </div>
      </div>

      <!-- Right: 38-Province Map + GMM 4 Clusters + Mini-Cases -->
      <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div class="card-hdr">KLASTERISASI 38 PROVINSI &amp; QUALITY GATE ELEVASI <span class="hdr-pill">GMM k=4 · BIC 230,06</span></div>
        <div style="background:#F4FAFA;border-radius:12px;padding:4px 6px;border:1px solid #D3EAE9;">
          {indo_map}
        </div>

        <div style="display:grid;grid-template-columns:1.28fr 1fr;gap:10px;align-items:center;margin-top:4px;">
          <table class="cluster-tbl">
            <thead>
              <tr><th>Klaster Tipologi (38 Prov)</th><th>Prov</th><th>Rugi</th><th>Hr&gt;27,5°</th><th>WLF</th></tr>
            </thead>
            <tbody>
              <tr><td><span class="c-dot" style="background:{PAL['coral']};"></span><b>K2: Dataran Rendah Padat</b></td><td>19</td><td><b>81,7%</b></td><td>359 hr</td><td>24,8%</td></tr>
              <tr><td><span class="c-dot" style="background:{PAL['mango']};"></span><b>K1: Kritis Ganda (Sosial)</b></td><td>14</td><td>12,6%</td><td>339 hr</td><td>19,6%</td></tr>
              <tr><td><span class="c-dot" style="background:{PAL['teal']};"></span><b>K3: Transisi Tropis</b></td><td>3</td><td>5,7%</td><td>260 hr</td><td>12,8%</td></tr>
              <tr><td><span class="c-dot" style="background:{PAL['seafoam']};border:1.5px solid {PAL['lagoon']};"></span><b>K4: Quality Gate Elevasi</b></td><td>2</td><td>0,1%</td><td><b>19 hr</b></td><td>2,4%</td></tr>
            </tbody>
          </table>
          <div>
            <div style="font-size:10px;font-weight:700;color:{PAL['lagoon']};margin-bottom:2px;">Konsentrasi Beban (Moran's I = -0,021; p=0,412)</div>
            {conc}
            <div style="font-size:9.3px;color:{PAL['ink_soft']};line-height:1.28;">Panas merata lintas pulau—<b>Quality Gate</b> melindungi Papua Pegunungan (Wamena 1.650 m = <b>0,0 hr</b>) dari salah alokasi.</div>
          </div>
        </div>

        <div class="mini-cases">
          <div class="case-card case-yogya">
            <b style="color:{PAL['teal']};">KASUS 1 · YOGYAKARTA / SLEMAN (UGM):</b> Iklim monsun; kombinasi shift pagi + shelter pangkas <b>-93,8%</b> jam bahaya 2024 (<b>2.260 → 140 jam/thn</b>)! Siap jadi pilot kampus–pemda.
          </div>
          <div class="case-card case-pekan">
            <b style="color:{PAL['magenta']};">KASUS 2 · PEKANBARU &amp; BOVEN DIGOEL:</b> Panas ekuatorial sepanjang tahun (<b>2.857 jam</b> &amp; rekor <b>37,9°C</b>). Reduksi -65,7% s.d. -69,9% wajib ditopang subsidi BPJS BPU.
          </div>
        </div>

        <div class="quote-bar">
          <span style="background:{PAL['mango']};color:#fff;font-family:'Montserrat',sans-serif;font-weight:900;font-size:9.5px;padding:4px 9px;border-radius:7px;white-space:nowrap;">JANGKAR HUKUM</span>
          <span><i>"Permenaker RI No. 5/2018 Lampiran I menetapkan NAB kerja berat <b>27,5°C WBGT</b>—tinggal menerjemahkannya ke layar ponsel pekerja harian dan aturan proyek daerah."</i></span>
        </div>
      </div>
    </section>

    <!-- ROW 3: SOLUSI TEDUH-ID (CROSS-SECTION ARCHITECTURE) -->
    <section class="row3">
      <div class="sol-top">
        <div class="sol-brand">
          {svg_teduh_logo(46)}
          <div>
            <h2>TEDUH-ID</h2>
            <p>Beda Jam, Beda Perlindungan</p>
          </div>
        </div>
        <div class="feat-strip">
          <div class="feat-pill" style="border-top:3.5px solid {PAL['coral']};">
            <b style="color:{PAL['coral']};">1. TEDUH-Map</b>Peta WBGT 38 prov, 4 klaster GMM, &amp; Quality Gate elevasi.
          </div>
          <div class="feat-pill" style="border-top:3.5px solid {PAL['magenta']};">
            <b style="color:{PAL['magenta']};">2. TEDUH-Clock</b>Kalender aman 12 bln × 12 jam + kartu status HP Permenaker.
          </div>
          <div class="feat-pill" style="border-top:3.5px solid {PAL['teal']};">
            <b style="color:{PAL['teal']};">3. TEDUH-Shift</b>Simulator geser jam 06–11 + 15–17 &amp; shelter -80% radiasi.
          </div>
          <div class="feat-pill" style="border-top:3.5px solid {PAL['olive']};">
            <b style="color:{PAL['olive']};">4. TEDUH-BPU</b>Kalkulator subsidi APBD Rp 16.800/bln + radar CMIP6 2050.
          </div>
        </div>
      </div>

      <div class="sol-main">
        <!-- Left: Hero Illustrated Cross-Section + Manfaat/Mitigasi + Stakeholder -->
        <div class="sol-left">
          <div style="border-radius:14px;overflow:hidden;border:1.5px solid #B9DFDD;box-shadow:0 4px 12px rgba(6,59,77,0.08);">
            {corridor}
          </div>
          <div class="mat-grid">
            <div class="mat-box">
              <h4 style="background:{PAL['teal']};">PROYEKSI MANFAAT &amp; MITIGASI RISIKO</h4>
              <ul>
                <li><b>Paparan -82,4%</b> (Yogya -93,8%) · <i>Mitigasi ojol/PKL:</i> fokus shelter &amp; rotasi hidrasi tanpa larangan kerja.</li>
                <li><b>Subsidi Rp 6,73 T vs hemat Rp 183,1 T</b> · <i>Mitigasi sasaran:</i> padankan DTKS/P3KE &amp; komunitas Klaster 1–2.</li>
                <li><b>Quality Gate Elevasi</b> cegah salah anggaran (Papua Peg. = 0 hr) · <i>Mitigasi intra-prov:</i> pisahkan pesisir vs gunung.</li>
                <li><b>Radar CMIP6 2050</b> siapkan kanopi &amp; perda K3 · <i>Mitigasi klaim:</i> uji pilot sensor WBGT aktual.</li>
              </ul>
            </div>
            <div class="mat-box">
              <h4 style="background:{PAL['olive']};">SINERGI 4 STAKEHOLDER</h4>
              <ul>
                <li><b>BMKG &amp; Dinkes / Puskesmas:</b> Peringatan dini berbasis WBGT &amp; pantau keluhan <i>heat exhaustion</i>.</li>
                <li><b>Kemnaker, Disnakerda &amp; Kontraktor:</b> Klausul shift adaptif &amp; shelter wajib di proyek publik (Permenaker 5/2018).</li>
                <li><b>Pemda (APBD) &amp; BPJS TK:</b> Subsidi iuran BPU Rp 16.800/bln bagi informal luar ruang Klaster 1 &amp; 2.</li>
                <li><b>Ojol, Kelompok Tani &amp; Kampus (UGM):</b> Validasi iklim mikro &amp; evaluasi pilot koridor Sleman/Yogyakarta.</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Middle: T.E.D.U.H. Flow + SWOT + Kesimpulan -->
        <div class="sol-mid">
          <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:11.8px;color:{PAL['lagoon']};">ALUR KERJA T.E.D.U.H.</div>
          <div class="teduh-steps">
            <div class="t-step"><div class="t-badge" style="background:{PAL['magenta']};">T</div><div class="t-txt"><b>Telusuri:</b> Pantau prakiraan harian WBGT &amp; puncak musim di <b>TEDUH-Map</b>.</div></div>
            <div class="t-step"><div class="t-badge" style="background:{PAL['coral']};">E</div><div class="t-txt"><b>Evaluasi:</b> Cocokkan beban 300W/400W dengan Permenaker 5/2018 &amp; elevasi.</div></div>
            <div class="t-step"><div class="t-badge" style="background:{PAL['teal']};">D</div><div class="t-txt"><b>Dorong Shift &amp; Naungan:</b> Kerja 06–11 + 15–17 &amp; pasang shelter di pangkalan/proyek.</div></div>
            <div class="t-step"><div class="t-badge" style="background:{PAL['mango']};">U</div><div class="t-txt"><b>Upgrade BPU:</b> Perluas subsidi BPJS TK BPU Rp 16.800/bln via APBD/CSR.</div></div>
            <div class="t-step"><div class="t-badge" style="background:{PAL['olive']};">H</div><div class="t-txt"><b>Hitung Ulang:</b> Kalibrasi stasiun BMKG &amp; evaluasi keluhan panas tiap musim.</div></div>
          </div>

          <div class="swot-grid">
            <div class="sw-box" style="border-left:3.5px solid {PAL['teal']};"><b style="color:{PAL['teal']};">STRENGTHS</b>Fisika tervalidasi (r=0,981), berlandas Permenaker 5/2018, biaya adaptasi rendah.</div>
            <div class="sw-box" style="border-left:3.5px solid {PAL['mango']};"><b style="color:{PAL['mango']};">WEAKNESSES</b>Grid satelit ~55 km butuh kalibrasi BMKG; pilot lapangan belum diukur.</div>
            <div class="sw-box" style="border-left:3.5px solid {PAL['olive']};"><b style="color:{PAL['olive']};">OPPORTUNITIES</b>Momentum rekor 2024–2026 &amp; pilot UGM/Sleman (-93,8% jam bahaya).</div>
            <div class="sw-box" style="border-left:3.5px solid {PAL['coral']};"><b style="color:{PAL['coral']};">THREATS</b>SSP5-8.5 (+1,48°C), ruang fiskal Klaster 1 timpang, risiko kepatuhan.</div>
          </div>

          <div class="concl-box">
            <h4>KESIMPULAN</h4>
            Data 42 tahun membuktikan panas ekstrem hadir hampir tiap tahun dan <strong>96,8% hari bahayanya luput dari termometer</strong>. <strong>TEDUH-ID</strong> mengajak bertindak nyata: baca WBGT-nya, geser kerja sebelum pukul 11.00, teduhkan ruang tunggunya, dan lindungi pekerjanya lewat BPU.
          </div>
        </div>

        <!-- Right: Phone UI Mockup + Permenaker 4-Zone Legend + QR -->
        <div class="sol-right">
          {phone}
          <div style="width:100%;background:#FFFFFF;border:1.4px solid #C2E4E2;border-radius:11px;padding:8px 10px;">
            <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:9.4px;color:{PAL['lagoon']};margin-bottom:5px;text-align:center;">AMBANG WBGT PERMENAKER 5/2018</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;font-size:8.6px;font-weight:700;">
              <div style="background:#E6F7F6;color:{PAL['teal']};border-radius:6px;padding:3px 6px;">● &lt;27,5° Aman</div>
              <div style="background:#FFF3E2;color:{PAL['mango']};border-radius:6px;padding:3px 6px;">● 27,5° Berat</div>
              <div style="background:#FCECEB;color:{PAL['coral']};border-radius:6px;padding:3px 6px;">● 29,0° Bahaya</div>
              <div style="background:#FCE6F2;color:{PAL['magenta']};border-radius:6px;padding:3px 6px;">● &gt;30,5° Stop</div>
            </div>
          </div>
          <div class="qr-card">
            <div class="qt">SUMBER DATA &amp; NOTEBOOK</div>
            {qr}
            <div class="qs">Scan untuk Claims Register,<br/>Notebook &amp; Prototipe TEDUH-ID</div>
          </div>
        </div>
      </div>
    </section>
  </main>

  {footer}
</div>
</body>
</html>'''


def build_poster_02(d: TeduhData) -> str:
    """Poster 02: Warm Editorial Section Ribbons + Crisp Framed Cards + 3-Phone Showcase & Vertical T.E.D.U.H. Acrostic."""
    qr = svg_qr_code("https://anavafest.com/kis21-teduh-id-data-notebook", size=96, fg=PAL["lagoon"], bg="#FFFFFF")
    footer = svg_anava21_footer(1754, 68, team_code="KIS21-TEDUH")
    sdgs = svg_sdg_badges(44, gap=6)

    formal_bar = svg_formal_informal_bar(488, 82, "light")
    top_prov = svg_top_provinces_loss(d, 510, 214, n=6, theme="light")
    tr42 = svg_42yr_trend(d, 514, 196, "light", "p2_tr")
    gev = svg_gev_shift(514, 134, "light")

    hr12 = svg_hourly_wbgt_12h(d, 742, 186, "light", "p2_hr")
    mo12 = svg_monthly_strip_12m(d, 742, 62, "light")
    dec_bar = svg_deceptive_days_bar(742, 94, "light")

    indo_map = svg_indonesia_map(d, 690, 266, "light", True, "p2_map")
    cl_donut = svg_cluster_donut_compact(136, "light")
    conc = svg_concentration_bars(430, 68, "light")

    d97 = svg_donut(96.8, PAL["magenta"], 102, "97%", "Luput", "#F3DCE7", PAL["lagoon"], 12)
    d82 = svg_donut(82.4, PAL["teal"], 102, "82%", "Hemat", "#D8F0EE", PAL["lagoon"], 12)
    d76 = svg_donut(76.0, PAL["coral"], 102, "76%", "Non-BPU", "#F7DDD9", PAL["lagoon"], 12)
    cf_cities = svg_counterfactual_cities(d, 444, 178, "light")
    bpu_bar = svg_bpu_vs_loss_bar(444, 84, "light")

    ph1 = svg_phone_mockup("map", 156, 298)
    ph2 = svg_phone_mockup("clock", 174, 332, "Yogyakarta (UGM)")
    ph3 = svg_phone_mockup("bpu", 156, 298)

    palm_l = svg_palm_corner(PAL["olive"], 0.14, 165, False)
    palm_r = svg_palm_corner(PAL["coral"], 0.14, 165, True)

    return f'''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"/>
<title>TEDUH-ID — Poster 02 (Warm Editorial Section Ribbons)</title>
<style>
{font_face_css()}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
html, body {{
  width: 1754px; height: 2480px; overflow: hidden;
  background: #FAF4F0;
  font-family: 'Poppins', sans-serif;
  color: {PAL['lagoon']};
  -webkit-font-smoothing: antialiased;
}}
.page {{
  width: 1754px; height: 2480px; display: flex; flex-direction: column;
  background:
    radial-gradient(620px 360px at 14% 6%, rgba(246,183,180,0.34), transparent 70%),
    radial-gradient(680px 420px at 88% 8%, rgba(166,227,224,0.38), transparent 70%),
    linear-gradient(180deg, #FDF5F1 0%, #F7FAF9 46%, #F1F9F8 100%);
}}

/* TOP EDITORIAL HEADER */
.hero {{
  position: relative; height: 268px; padding: 18px 34px 12px;
  display: flex; flex-direction: column; justify-content: space-between; overflow: hidden;
}}
.hero-palm-l {{ position: absolute; left: -24px; top: -18px; }}
.hero-palm-r {{ position: absolute; right: -24px; top: -18px; }}
.top-id {{
  position: relative; z-index: 2; display: flex; justify-content: center; align-items: center; gap: 14px;
}}
.id-pill {{
  background: {PAL['lagoon']}; color: {PAL['seafoam']};
  font-family: 'PlexMono', monospace; font-weight: 600; font-size: 12px;
  padding: 4px 16px; border-radius: 999px; letter-spacing: 0.6px;
}}
.hero-main-title {{
  position: relative; z-index: 2; text-align: center;
}}
.hero-main-title h1 {{
  font-family: 'Unbounded', 'Montserrat', sans-serif; font-weight: 700; font-size: 36px;
  line-height: 1.14; color: {PAL['lagoon']}; letter-spacing: -0.4px;
}}
.hero-main-title h1 .acc1 {{ color: {PAL['coral']}; }}
.hero-main-title h1 .acc2 {{ color: {PAL['teal']}; }}
.hero-sub-strip {{
  position: relative; z-index: 2;
  display: flex; align-items: center; gap: 16px;
  background: linear-gradient(90deg, {PAL['lagoon']} 0%, #095C6E 100%);
  color: #fff; border-radius: 14px; padding: 10px 18px;
  box-shadow: 0 5px 16px rgba(6,59,77,0.14);
}}
.hero-sub-strip p {{ font-size: 12.0px; line-height: 1.42; flex: 1; }}
.hero-sub-strip strong {{ color: {PAL['blush']}; }}

/* FULL-WIDTH STORYTELLING RIBBON BANNERS */
.ribbon {{
  width: 100%; height: 42px; padding: 0 34px;
  display: flex; align-items: center; justify-content: center; gap: 12px;
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 15.5px; letter-spacing: 0.7px;
  color: #fff; text-transform: uppercase;
}}
.rib-1 {{ background: linear-gradient(90deg, {PAL['lagoon']} 0%, {PAL['teal']} 50%, {PAL['lagoon']} 100%); }}
.rib-2 {{ background: linear-gradient(90deg, {PAL['coral']} 0%, {PAL['magenta']} 50%, {PAL['coral']} 100%); }}
.rib-3 {{ background: linear-gradient(90deg, {PAL['olive']} 0%, {PAL['teal']} 50%, {PAL['lagoon']} 100%); }}

/* FRAMED EDITORIAL CARDS WITH FLOATING PILL HEADERS */
.sec-wrap {{ padding: 18px 28px 12px; }}
.ed-card {{
  background: #FFFFFF; border: 2.2px solid {PAL['lagoon']}; border-radius: 16px;
  padding: 22px 15px 12px; position: relative;
  box-shadow: 0 4px 0 rgba(6,59,77,0.10);
}}
.ed-card.warm {{ border-color: {PAL['coral']}; }}
.ed-card.teal {{ border-color: {PAL['teal']}; }}
.pill-hdr {{
  position: absolute; top: -15px; left: 50%; transform: translateX(-50%);
  background: #FFFFFF; border: 2.2px solid {PAL['lagoon']}; border-radius: 999px;
  padding: 4px 18px; white-space: nowrap;
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 11.8px; color: {PAL['lagoon']};
  letter-spacing: 0.3px;
}}
.ed-card.warm .pill-hdr {{ border-color: {PAL['coral']}; color: {PAL['coral']}; }}
.ed-card.teal .pill-hdr {{ border-color: {PAL['teal']}; color: {PAL['teal']}; }}

/* SECTION 1: 3 columns */
.sec1-grid {{ display: grid; grid-template-columns: 540px 552px 1fr; gap: 14px; height: 396px; }}
.callout-olive {{
  background: {PAL['olive']}; color: #fff; border-radius: 11px; padding: 9px 12px;
  font-size: 11px; line-height: 1.38; margin-top: 8px;
}}
.callout-olive strong {{ color: #FFF2C6; }}
.stat-mini-row {{ display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 8px; }}
.stat-mini {{
  background: #F4FAFA; border: 1.3px solid #CBE4E3; border-radius: 10px; padding: 8px 10px;
}}
.stat-mini .sn {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 20px; line-height: 1.05; }}
.stat-mini .sl {{ font-size: 9.8px; color: {PAL['ink_soft']}; line-height: 1.25; margin-top: 2px; }}

/* SECTION 2A & 2B */
.sec2a-grid {{ display: grid; grid-template-columns: 786px 1fr; gap: 14px; height: 424px; }}
.sec2b-grid {{ display: grid; grid-template-columns: 606px 1fr; gap: 14px; height: 344px; margin-top: 18px; }}

.proof-box {{
  background: linear-gradient(135deg, {PAL['lagoon']} 0%, #095668 100%);
  color: #fff; border-radius: 13px; padding: 11px 14px;
  display: flex; flex-direction: column; justify-content: space-between;
}}
.eq-pill {{
  background: rgba(255,255,255,0.12); border: 1.3px solid {PAL['aqua']};
  border-radius: 9px; padding: 6px 8px; text-align: center; white-space: nowrap;
  font-family: 'PlexMono', monospace; font-weight: 600; font-size: 10.8px; color: {PAL['seafoam']};
  margin: 4px 0;
}}
.photo-case {{
  display: flex; gap: 9px; align-items: center;
  background: #F6FBFB; border: 1.4px solid #CBE4E3; border-radius: 11px; padding: 7px 9px;
}}
.photo-case img {{ width: 92px; height: 76px; object-fit: cover; border-radius: 8px; flex-shrink: 0; border: 1.5px solid {PAL['teal']}; }}
.photo-case .pt {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 10.6px; margin-bottom: 2px; }}
.photo-case .pd {{ font-size: 9.6px; line-height: 1.30; color: {PAL['ink_soft']}; }}

/* SECTION 3: 3-Phone + 4 Features + Vertical T.E.D.U.H. Acrostic */
.sec3-grid {{ display: grid; grid-template-columns: 544px 640px 1fr; gap: 14px; height: 750px; }}
.phones-row {{
  display: flex; align-items: flex-end; justify-content: center; gap: 8px; margin: 10px 0 12px;
}}
.feat-2x2 {{ display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }}
.f-card {{
  border-radius: 12px; padding: 11px 12px; color: #fff;
  display: flex; flex-direction: column; gap: 4px;
}}
.f-card h4 {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 13.5px; letter-spacing: 0.3px; }}
.f-card p {{ font-size: 10.4px; line-height: 1.36; opacity: 0.96; }}

.acrostic-col {{ display: flex; flex-direction: column; gap: 8px; }}
.acr-item {{
  display: flex; align-items: stretch; border-radius: 11px; overflow: hidden;
  border: 1.6px solid #CBE4E3; background: #F8FCFC;
}}
.acr-letter {{
  width: 50px; flex-shrink: 0; display: flex; align-items: center; justify-content: center;
  font-family: 'Unbounded', 'Montserrat', sans-serif; font-weight: 700; font-size: 26px; color: #fff;
}}
.acr-body {{ padding: 8px 11px; font-size: 10.3px; line-height: 1.32; }}
.acr-body b {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 11.4px; display: block; margin-bottom: 1px; color: {PAL['lagoon']}; }}

.stake-strip {{
  display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px;
}}
.stake-box {{
  background: #F4FAFA; border: 1.2px solid #CBE4E3; border-radius: 10px; padding: 8px 10px;
  font-size: 9.8px; line-height: 1.32;
}}
.stake-box b {{ font-family: 'Montserrat', sans-serif; font-weight: 800; color: {PAL['lagoon']}; }}
</style>
</head>
<body>
<div class="page">
  <!-- HEADER -->
  <header class="hero">
    <div class="hero-palm-l">{palm_l}</div>
    <div class="hero-palm-r">{palm_r}</div>
    <div class="top-id">
      {svg_teduh_logo(36)}
      <span class="id-pill">KIS ANAVA #21 · FMIPA UGM · CLIMATE CHANGE · KIS21-TEDUH</span>
    </div>
    <div class="hero-main-title">
      <h1><span class="acc2">TEDUH-ID:</span> PANAS YANG TAK TERBACA <span class="acc1">TERMOMETER</span></h1>
      <div style="font-family:'Montserrat',sans-serif;font-weight:700;font-size:15.5px;color:{PAL['ink_soft']};margin-top:3px;">
        Memetakan Stres Panas Kerja (WBGT) &amp; Menentukan Prioritas Proteksi Pekerja Informal Indonesia
      </div>
    </div>
    <div class="hero-sub-strip">
      <div style="flex-shrink:0;">{sdgs}</div>
      <p>
        Pernahkah kamu keluar rumah saat termometer menunjuk <strong>32°C</strong> dan merasa hari biasa saja? Padahal di bawah terik lembap tropis, tubuh pekerja luar ruang sudah melewati <strong>batas aman hukum Permenaker No. 5/2018 (WBGT 27,5°C)</strong>. Data 42 tahun NASA POWER, BPS 38 Provinsi, &amp; CMIP6 membongkar bahaya sunyi ini.
      </p>
    </div>
  </header>

  <!-- PITA CERITA 1 -->
  <div class="ribbon rib-1">MARI KITA LIHAT SIAPA PENGGERAK EKONOMI KITA — DAN BAHAYA PANAS YANG MENGINTAI MEREKA</div>

  <!-- SECTION 1: 3 FRAMED CARDS -->
  <section class="sec-wrap" style="padding-bottom:10px;">
    <div class="sec1-grid">
      <!-- Card 1: Informal Workers & FEB UGM -->
      <div class="ed-card warm">
        <div class="pill-hdr">57,80% PEKERJA KITA TERPAPAR DI LUAR RUANG</div>
        <p style="font-size:11.1px;line-height:1.4;margin-bottom:8px;">
          Lebih dari <b>80 juta pekerja Indonesia</b> (57,80%, BPS Sakernas 2025) bekerja di sektor informal dan dibayar harian di bawah sinar matahari langsung.
        </p>
        {formal_bar}
        <div class="stat-mini-row">
          <div class="stat-mini">
            <div class="sn" style="color:{PAL['coral']};">27,50°C</div>
            <div class="sl"><b>Rekor BMKG 2024</b> (+0,80°C di atas normal 1991–2020)</div>
          </div>
          <div class="stat-mini">
            <div class="sn" style="color:{PAL['magenta']};">37,9°C</div>
            <div class="sl"><b>Rekor Agu 2026</b> di Boven Digoel (anomali +0,95°C)</div>
          </div>
        </div>
        <div class="callout-olive">
          <strong>Bukti Empiris FEB UGM:</strong> Tiap kenaikan <strong>+1°C</strong> menggerus omzet usaha kecil <strong>13–14%</strong> dan upah pekerja hingga <strong>20%</strong> — <strong>1 dari 5 rupiah penghasilan harian</strong> hilang karena panas!
        </div>
      </div>

      <!-- Card 2: Economic Loss Rp 201.8 T -->
      <div class="ed-card">
        <div class="pill-hdr">EROSI UPAH Rp 201,8 TRILIUN/TAHUN MENUMPUK</div>
        <div style="display:flex;align-items:baseline;justify-content:space-between;background:#FDF4F2;border-radius:10px;padding:7px 12px;margin-bottom:7px;border:1.2px solid {PAL['blush']};">
          <div>
            <span style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:27px;color:{PAL['coral']};">Rp 201,8 T</span>
            <span style="font-size:11px;font-weight:700;color:{PAL['lagoon']};">/tahun (Mid)</span>
          </div>
          <div style="text-align:right;font-size:9.8px;color:{PAL['ink_soft']};">
            Rentang: <b>Rp 98,2–335,9 T</b><br/>Selaras <i>Lancet</i> USD 21,7 M/thn
          </div>
        </div>
        {top_prov}
        <div style="display:flex;justify-content:space-between;background:#EAF7F6;border-radius:8px;padding:6px 11px;font-size:10.3px;margin-top:5px;">
          <span><b>Top 5 Provinsi:</b> 44,0% kerugian nasional</span>
          <span><b>Top 10 Provinsi:</b> 66,0% kerugian</span>
        </div>
      </div>

      <!-- Card 3: 42-Year Trend & GEV Shift -->
      <div class="ed-card teal">
        <div class="pill-hdr">PANAS 20-TAHUNAN KINI DATANG HAMPIR TIAP TAHUN</div>
        {tr42}
        <div style="margin-top:4px;">{gev}</div>
      </div>
    </div>
  </section>

  <!-- PITA CERITA 2 -->
  <div class="ribbon rib-2">DI BALIK ANGKA TERMOMETER YANG TAMPAK WAJAR, INI TIGA TEMUAN KUNCINYA</div>

  <!-- SECTION 2A & 2B -->
  <section class="sec-wrap" style="padding-bottom:10px;">
    <div class="sec2a-grid">
      <!-- Left: 12-Hr + 12-Mo + 96.8% Deceptive -->
      <div class="ed-card warm">
        <div class="pill-hdr">1. KAPAN PANAS MEMUKUL — DAN MENGAPA TERMOMETER MENIPU?</div>
        {hr12}
        <div style="margin-top:4px;">{mo12}</div>
        <div style="margin-top:5px;">{dec_bar}</div>
      </div>

      <!-- Right: 38-Prov Map + Cluster Composition -->
      <div class="ed-card">
        <div class="pill-hdr">2. PANAS MERATA LINTAS PULAU — 4 KLASTER + QUALITY GATE ELEVASI</div>
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="flex:1;">{indo_map}</div>
          <div style="width:170px;display:flex;flex-direction:column;align-items:center;gap:6px;">
            {cl_donut}
            <div style="font-size:9.3px;line-height:1.35;width:100%;">
              <div><span style="color:{PAL['coral']};font-weight:900;">■</span> <b>K2 Padat:</b> 19 prov (81,7%)</div>
              <div><span style="color:{PAL['mango']};font-weight:900;">■</span> <b>K1 Kritis:</b> 14 prov (12,6%)</div>
              <div><span style="color:{PAL['teal']};font-weight:900;">■</span> <b>K3 Transisi:</b> 3 prov (5,7%)</div>
              <div><span style="color:{PAL['lagoon']};font-weight:900;">▨</span> <b>K4 Gate:</b> 2 prov (19 hr)</div>
            </div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1.05fr 1fr;gap:10px;align-items:center;margin-top:6px;background:#F4FAFA;border-radius:10px;padding:7px 10px;">
          <div>{conc}</div>
          <div style="font-size:9.9px;line-height:1.34;color:{PAL['ink_soft']};">
            <b>Global Moran's I = -0,021 (p=0,412):</b> Panas tropis sistemik lintas pulau—<b>Quality Gate</b> membuktikan <b>Papua Pegunungan (1.650 m) = 0,0 hr/thn</b>. Evaluasi GMM optimal pada <b>k=4 (BIC=230,06)</b>.
          </div>
        </div>
      </div>
    </div>

    <div class="sec2b-grid">
      <!-- Left: 3 Celah Donat + Permenaker -->
      <div class="ed-card warm">
        <div class="pill-hdr">3. TIGA CELAH YANG MEMBIARKAN PEKERJA TERPANGGANG</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center;margin-top:4px;">
          <div style="background:#FDF4F8;border-radius:11px;padding:8px 6px;border:1px solid #EBC6DB;">
            {d97}
            <div style="font-family:'Montserrat',sans-serif;font-weight:800;font-size:10.3px;color:{PAL['magenta']};margin-top:3px;">Buta Kelembapan</div>
            <div style="font-size:9.2px;line-height:1.25;color:{PAL['ink_soft']};">96,8% hari bahaya lolos saat Tmax ≤33°C</div>
          </div>
          <div style="background:#ECF8F7;border-radius:11px;padding:8px 6px;border:1px solid #BEE4E2;">
            {d82}
            <div style="font-family:'Montserrat',sans-serif;font-weight:800;font-size:10.3px;color:{PAL['teal']};margin-top:3px;">Jadwal &amp; Naungan</div>
            <div style="font-size:9.2px;line-height:1.25;color:{PAL['ink_soft']};">Shift+Shelter pangkas 82,4% jam bahaya</div>
          </div>
          <div style="background:#FDF4F2;border-radius:11px;padding:8px 6px;border:1px solid #F0CCC6;">
            {d76}
            <div style="font-family:'Montserrat',sans-serif;font-weight:800;font-size:10.3px;color:{PAL['coral']};margin-top:3px;">Tanpa BPJS BPU</div>
            <div style="font-size:9.2px;line-height:1.25;color:{PAL['ink_soft']};">76–84% (&gt;70 jt) belum terlindungi</div>
          </div>
        </div>
        <div style="margin-top:10px;background:{PAL['lagoon']};color:#fff;border-radius:10px;padding:9px 12px;font-size:10.3px;line-height:1.38;">
          <b style="color:{PAL['mango']};">JANGKAR HUKUM PERMENAKER RI NO. 5/2018:</b> Batas aman kerja berat <b>27,5°C WBGT</b> (Stop-Work <b>30,5°C</b>) sudah sah—tinggal diterjemahkan ke ponsel pekerja &amp; aturan proyek daerah.
        </div>
      </div>

      <!-- Right: Physics Proof + Backtest + 2 Real-Photo Mini-Cases -->
      <div class="ed-card teal">
        <div class="pill-hdr">VALIDASI FISIKA, BACKTEST 2024 &amp; DUA MINI-KASUS NYATA</div>
        <div style="display:grid;grid-template-columns:238px 446px 1fr;gap:11px;height:100%;">
          <div class="proof-box">
            <div>
              <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:11px;color:{PAL['seafoam']};margin-bottom:4px;">BUKTI STATISTIK &amp; FISIKA</div>
              <div class="eq-pill">r = 0,981 · RMSE 0,50°C</div>
              <div style="font-size:9.4px;line-height:1.3;color:#E5F6F5;margin-bottom:6px;">Stull + Liljegren lolos uji 13.908 prov-hari 2024 (vs metode naif RMSE 1,56°C).</div>
              <div class="eq-pill">GEV LRT = 25,66 (p=4,1e-7)</div>
              <div style="font-size:9.4px;line-height:1.3;color:#E5F6F5;margin-bottom:6px;">CMIP6 2050 (SSP5-8.5, +1,48°C): jam bahaya naik <b>2.362 → 2.613 jam/thn</b>.</div>
            </div>
            <div style="background:{PAL['mango']};color:#fff;border-radius:8px;padding:6px 8px;font-size:9.4px;font-weight:700;text-align:center;">
              Subsidi BPU Rp 16.800/bln<br/>= seporsi makan siang!
            </div>
          </div>

          <div style="display:flex;flex-direction:column;justify-content:space-between;">
            <div style="font-family:'Montserrat',sans-serif;font-weight:800;font-size:10.8px;color:{PAL['lagoon']};">Simulasi Backtest 2024: Shift Pagi + Shelter Teduh</div>
            {cf_cities}
            {bpu_bar}
          </div>

          <div style="display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
            <div class="photo-case">
              <img src="{d.img_workers}" alt="Yogyakarta"/>
              <div>
                <div class="pt" style="color:{PAL['teal']};">KASUS 1: YOGYAKARTA (UGM)</div>
                <div class="pd">Monsun sejuk Jun–Agu; shift pagi + shelter pangkas <b>-93,8%</b> jam bahaya (<b>2.260 → 140 jam/thn</b>). Siap jadi pilot koridor kampus–pemda!</div>
              </div>
            </div>
            <div class="photo-case" style="border-color:{PAL['peach']};background:#FDF6F4;">
              <img src="{d.img_shelter}" alt="Pekanbaru" style="border-color:{PAL['coral']};"/>
              <div>
                <div class="pt" style="color:{PAL['magenta']};">KASUS 2: PEKANBARU &amp; BOVEN DIGOEL</div>
                <div class="pd">Ekuatorial panas 12 bln (<b>2.857 jam</b> &amp; rekor <b>37,9°C</b>). Reduksi -65,7% s.d. -69,9% wajib ditopang subsidi BPJS TK BPU.</div>
              </div>
            </div>
            <div style="background:#EDF8F7;border-radius:9px;padding:7px 10px;font-size:9.5px;line-height:1.3;">
              <b>Catatan Transparansi:</b> Kerugian ekonomi &amp; proyeksi 2050 bersifat simulasi berbasis ILO/Clausius–Clapeyron; efektivitas lapangan akan dibuktikan lewat pilot sensor WBGT.
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- PITA CERITA 3 -->
  <div class="ribbon rib-3">LANTAS, BAGAIMANA KITA MELINDUNGI PEKERJA INFORMAL? KENALKAN TEDUH-ID!</div>

  <!-- SECTION 3: 3-PHONE + 4 FEATURES + VERTICAL ACROSTIC T.E.D.U.H. -->
  <section class="sec-wrap" style="flex:1;padding-top:16px;">
    <div class="sec3-grid">
      <!-- Left: TEDUH-ID Intro + 3 Phones -->
      <div class="ed-card teal" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div class="pill-hdr">PROTOTIPE APLIKASI TEDUH-ID (3 LAYAR UTAMA)</div>
        <div style="display:flex;align-items:center;gap:12px;">
          {svg_teduh_logo(50)}
          <div>
            <div style="font-family:'Unbounded','Montserrat',sans-serif;font-weight:700;font-size:22px;color:{PAL['lagoon']};">TEDUH-ID</div>
            <div style="font-size:11px;font-weight:700;color:{PAL['teal']};">Beda Jam, Beda Perlindungan · -82,4% Jam Bahaya</div>
          </div>
        </div>
        <p style="font-size:10.8px;line-height:1.4;margin-top:6px;">
          <b>TEDUH-ID</b> menerjemahkan kalender <b>WBGT</b> menjadi jam kerja pagi (<code>06–11 + 15–17</code>), <i>shelter</i> teduh penahan 80% radiasi, dan subsidi <b>BPJS TK BPU Rp 16.800/bln</b> berbasis prioritas klaster.
        </p>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:6px;">
          <div style="background:#EAF7F6;border:1.3px solid {PAL['teal']};border-radius:10px;padding:6px 8px;text-align:center;">
            <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:16px;color:{PAL['teal']};">-82,4%</div>
            <div style="font-size:8.6px;font-weight:700;color:{PAL['ink_soft']};">Jam Bahaya RI</div>
          </div>
          <div style="background:#EEF5E6;border:1.3px solid {PAL['olive']};border-radius:10px;padding:6px 8px;text-align:center;">
            <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:16px;color:{PAL['olive']};">-93,8%</div>
            <div style="font-size:8.6px;font-weight:700;color:{PAL['ink_soft']};">Pilot Yogya/UGM</div>
          </div>
          <div style="background:#FDF4F2;border:1.3px solid {PAL['coral']};border-radius:10px;padding:6px 8px;text-align:center;">
            <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:15px;color:{PAL['coral']};">Rp 16,8rb</div>
            <div style="font-size:8.6px;font-weight:700;color:{PAL['ink_soft']};">Iuran BPU/Bln</div>
          </div>
        </div>
        <div class="phones-row">
          {ph1}
          <div style="transform:translateY(-8px);">{ph2}</div>
          {ph3}
        </div>
        <div style="background:{PAL['lagoon']};color:#fff;border-radius:12px;padding:10px 13px;font-size:10.4px;line-height:1.38;">
          <b style="color:{PAL['seafoam']};">KESIMPULAN:</b> Panas yang menggerus hidup pekerja jarang tampak garang di termometer. <b>TEDUH-ID</b> mengajak bertindak nyata: baca WBGT-nya, geser kerja sebelum 11.00, teduhkan ruang tunggunya, dan lindungi pekerjanya lewat BPU.
        </div>
      </div>

      <!-- Center: 4 Fitur Unggulan 2x2 + Manfaat/Mitigasi + Stakeholder -->
      <div class="ed-card" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div class="pill-hdr">EMPAT FITUR UNGGULAN &amp; EKOSISTEM IMPLEMENTASI</div>
        <div class="feat-2x2">
          <div class="f-card" style="background:linear-gradient(135deg,{PAL['coral']},{PAL['peach']});">
            <h4>1. TEDUH-Map</h4>
            <p>Peta WBGT 38 provinsi &amp; 4 klaster kerentanan GMM, lengkap dengan <b>Quality Gate Elevasi</b> agar subsidi &amp; shelter tidak salah alamat ke dataran tinggi sejuk.</p>
          </div>
          <div class="f-card" style="background:linear-gradient(135deg,{PAL['magenta']},{PAL['coral']});">
            <h4>2. TEDUH-Clock</h4>
            <p>Kalender jam kerja aman <b>12 bulan × 12 jam</b> merujuk Permenaker No. 5/2018 + kartu status HP warna (<b>Hijau Aman / Kuning Waspada / Oranye / Merah Stop</b>).</p>
          </div>
          <div class="f-card" style="background:linear-gradient(135deg,{PAL['teal']},{PAL['aqua']});color:{PAL['lagoon']};">
            <h4 style="color:#fff;">3. TEDUH-Shift</h4>
            <p style="color:#fff;">Simulator penghematan jam bahaya &amp; produktivitas (WLF) saat jam kerja digeser ke <b>06–11 + 15–17</b> + <i>shelter</i> penahan 80% radiasi surya.</p>
          </div>
          <div class="f-card" style="background:linear-gradient(135deg,{PAL['olive']},#55772E);">
            <h4>4. TEDUH-BPU</h4>
            <p>Kalkulator anggaran subsidi APBD <b>BPJS TK BPU (Rp 16.800/bln)</b> per provinsi + radar proyeksi iklim <b>CCKP CMIP6 2030–2050</b>.</p>
          </div>
        </div>

        <div class="stake-strip">
          <div class="stake-box" style="border-top:3px solid {PAL['teal']};">
            <b>SINERGI 4 STAKEHOLDER:</b><br/>
            • <b>BMKG &amp; Dinkes:</b> Peringatan WBGT &amp; pantau <i>heat exhaustion</i>.<br/>
            • <b>Kemnaker &amp; Kontraktor:</b> Klausul shift &amp; shelter Permenaker 5/2018.<br/>
            • <b>Pemda &amp; BPJS TK:</b> Subsidi APBD BPU Klaster 1–2.<br/>
            • <b>Ojol, Tani &amp; UGM:</b> Validasi mikro &amp; pilot Sleman/Yogya.
          </div>
          <div class="stake-box" style="border-top:3px solid {PAL['mango']};">
            <b>MITIGASI RISIKO LAPANGAN:</b><br/>
            • <b>Ojol/PKL terikat jam ramai:</b> Fokus shelter, hidrasi, &amp; rotasi.<br/>
            • <b>Ketepatan sasaran:</b> Padankan DTKS/P3KE &amp; komunitas.<br/>
            • <b>Elevasi intra-provinsi:</b> Pisahkan pesisir vs pegunungan.<br/>
            • <b>Uji pilot jujur:</b> Ukur keluhan &amp; produktivitas aktual.
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px;">
          <div style="background:#EBF8F7;border-radius:8px;padding:6px 8px;font-size:9.1px;line-height:1.25;"><b style="color:{PAL['teal']};">S · Strengths</b><br/>r=0,981, Permenaker 5/2018, biaya rendah</div>
          <div style="background:#FFF6EB;border-radius:8px;padding:6px 8px;font-size:9.1px;line-height:1.25;"><b style="color:{PAL['mango']};">W · Weaknesses</b><br/>Grid 55 km butuh stasiun BMKG &amp; pilot</div>
          <div style="background:#EEF5E6;border-radius:8px;padding:6px 8px;font-size:9.1px;line-height:1.25;"><b style="color:{PAL['olive']};">O · Opportunities</b><br/>Rekor 2024–26 &amp; pilot UGM (-93,8%)</div>
          <div style="background:#FCECEB;border-radius:8px;padding:6px 8px;font-size:9.1px;line-height:1.25;"><b style="color:{PAL['coral']};">T · Threats</b><br/>SSP5-8.5, fiskal K1, kepatuhan tender</div>
        </div>
      </div>

      <!-- Right: Vertical Acrostic T.E.D.U.H. + QR -->
      <div class="ed-card warm" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div class="pill-hdr">ALUR &amp; NILAI UNIK: T · E · D · U · H</div>
        <div class="acrostic-col">
          <div class="acr-item">
            <div class="acr-letter" style="background:{PAL['magenta']};">T</div>
            <div class="acr-body"><b>Telusuri WBGT Harian</b>Pantau panas lembap &amp; puncak musim 38 prov via <b>TEDUH-Map</b>—bukan suhu kering menipu.</div>
          </div>
          <div class="acr-item">
            <div class="acr-letter" style="background:{PAL['coral']};">E</div>
            <div class="acr-body"><b>Evaluasi Beban &amp; Elevasi</b>Cocokkan 300W/400W merujuk Permenaker 5/2018 + <b>Quality Gate</b> dataran tinggi.</div>
          </div>
          <div class="acr-item">
            <div class="acr-letter" style="background:{PAL['teal']};">D</div>
            <div class="acr-body"><b>Dorong Shift &amp; Naungan</b>Kerja pagi <b>06–11 + 15–17</b> + shelter teduh &amp; air minum di pangkalan ojol, pasar, proyek.</div>
          </div>
          <div class="acr-item">
            <div class="acr-letter" style="background:{PAL['mango']};">U</div>
            <div class="acr-body"><b>Upgrade Proteksi BPU</b>Subsidi <b>Rp 16.800/bln</b> via APBD/CSR untuk pekerja informal luar ruang Klaster 1 &amp; 2.</div>
          </div>
          <div class="acr-item">
            <div class="acr-letter" style="background:{PAL['olive']};">H</div>
            <div class="acr-body"><b>Hitung Ulang Musiman</b>Kalibrasi stasiun BMKG, catat keluhan puskesmas, &amp; perbarui kalender aman tiap musim.</div>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:12px;background:{PAL['lagoon']};color:#fff;border-radius:12px;padding:10px 12px;margin-top:8px;">
          <div style="flex-shrink:0;">{qr}</div>
          <div style="font-size:9.8px;line-height:1.38;">
            <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:11.5px;color:{PAL['seafoam']};margin-bottom:3px;">SUMBER DATA &amp; AUDIT</div>
            Akses penuh Notebook <code>02_CC1</code>, Claims Register terverifikasi, &amp; prototipe interaktif <b>TEDUH-ID</b> via QR.
          </div>
        </div>
      </div>
    </div>
  </section>

  {footer}
</div>
</body>
</html>'''


if __name__ == "__main__":
    d = TeduhData()
    for name, fn in [
        ("01_TEDUH_Tropical_Panoramic_Architectural", build_poster_01),
        ("02_TEDUH_Editorial_Ribbon_Storytelling", build_poster_02),
    ]:
        html_p = OUT_DIR / f"{name}.html"
        png_p = OUT_DIR / f"{name}.png"
        html_p.write_text(fn(d), encoding="utf-8")
        sz, dims = render_html_to_a3_png(html_p, png_p)
        print(f"[OK] {name}: {dims[0]}x{dims[1]} px, {sz/1024/1024:.2f} MB -> {png_p}")
