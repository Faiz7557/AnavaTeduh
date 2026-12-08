"""
Build & render TEDUH-ID Infographic Poster 05 (A3 Portrait, 3508x4960 px @ 300 DPI):
  - Poster 05: Warm Humanist Illustrated Tropical Dashboard (Workers Hero + Punchy KPIs/Leaderboard + Overlapping Dual Phones + T-E-D Acrostic)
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
    svg_tropical_workers_hero_art,
)
from teduh_svg_extra import svg_bpu_vs_loss_bar


def build_poster_05(d: TeduhData) -> str:
    qr = svg_qr_code("https://anavafest.com/kis21-teduh-id-data-notebook", size=96, fg=PAL["lagoon"], bg="#FFFFFF")
    footer = svg_anava21_footer(1754, 68, team_code="KIS21-TEDUH")
    sdgs = svg_sdg_badges(44, gap=6)
    workers_art = svg_tropical_workers_hero_art(480, 262)

    d968 = svg_donut(96.8, PAL["magenta"], 144, "96,8%", "Menipu", "#F3D9E7", PAL["lagoon"], 17)
    d578 = svg_donut(57.8, PAL["coral"], 144, "57,8%", "Informal", "#F8DDD8", PAL["lagoon"], 17)

    hr12 = svg_hourly_wbgt_12h(d, 566, 192, "light", "p5_hr")
    mo12 = svg_monthly_strip_12m(d, 566, 62, "light")
    cf_cities = svg_counterfactual_cities(d, 566, 178, "light")

    tr42 = svg_42yr_trend(d, 514, 182, "light", "p5_tr")
    gev = svg_gev_shift(514, 182, "light")
    indo_map = svg_indonesia_map(d, 690, 274, "light", True, "p5_map")

    ph_map = svg_phone_mockup("map", 196, 374)
    ph_clk = svg_phone_mockup("clock", 216, 412, "Yogyakarta (UGM)")
    bpu_bar = svg_bpu_vs_loss_bar(426, 86, "light")

    palm_l = svg_palm_corner(PAL["olive"], 0.16, 190, False)

    # Top 5 province leaderboard rows (real numbers!)
    top5 = [
        (1, "Jawa Timur", "Rp 27,1 T/thn", "363 hr >27,5°C · 13,4%", 100, PAL["magenta"]),
        (2, "Jawa Tengah", "Rp 23,8 T/thn", "359 hr >27,5°C · 11,8%", 88, PAL["coral"]),
        (3, "Sumatera Utara", "Rp 13,8 T/thn", "363 hr >27,5°C · 6,8%", 52, PAL["peach"]),
        (4, "Sumatera Selatan", "Rp 13,7 T/thn", "364 hr · Skor 68,6", 51, PAL["mango"]),
        (5, "Sulawesi Selatan", "Rp 10,5 T/thn", "357 hr >27,5°C · 5,2%", 39, PAL["teal"]),
    ]
    lb_rows = []
    for rk, nm, val, sub, pct, col in top5:
        lb_rows.append(
            f'''<div class="lb-row">
              <div class="lb-rank" style="background:{col};">{rk}</div>
              <div style="flex:1;">
                <div style="display:flex;justify-content:space-between;align-items:baseline;">
                  <span class="lb-name">{nm}</span>
                  <span class="lb-val" style="color:{col};">{val}</span>
                </div>
                <div class="lb-track"><div class="lb-fill" style="width:{pct}%;background:{col};"></div></div>
                <div class="lb-sub">{sub}</div>
              </div>
            </div>'''
        )

    return f'''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"/>
<title>TEDUH-ID — Poster 05 (Humanist Illustrated Tropical Dashboard)</title>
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
.page {{
  width: 1754px; height: 2480px; display: flex; flex-direction: column;
  background:
    radial-gradient(700px 440px at 10% 6%, rgba(166,227,224,0.45), transparent 70%),
    radial-gradient(640px 400px at 90% 10%, rgba(246,183,180,0.42), transparent 70%),
    linear-gradient(180deg, #EAF8F7 0%, #FDF8F5 45%, #EDF8F7 100%);
}}

/* HUMANIST ILLUSTRATED HERO */
.hero {{
  position: relative; height: 296px; padding: 18px 34px 10px;
  display: flex; align-items: center; justify-content: space-between; gap: 18px; overflow: hidden;
}}
.hero-palm {{ position: absolute; left: -28px; top: -22px; }}
.hero-left {{ position: relative; z-index: 2; flex: 1; display: flex; flex-direction: column; gap: 8px; }}
.hero-brand-line {{ display: flex; align-items: center; gap: 14px; }}
.hero-logo-txt {{
  font-family: 'Fredoka', 'Montserrat', sans-serif; font-weight: 700; font-size: 62px; line-height: 0.95;
  color: {PAL['mango']};
  -webkit-text-stroke: 2.5px {PAL['lagoon']};
  text-shadow: 0 5px 0 rgba(6,59,77,0.18);
  letter-spacing: 1.5px;
}}
.hero-logo-txt span {{ color: {PAL['teal']}; }}
.hero-sub-h1 {{
  font-family: 'Fredoka', 'Montserrat', sans-serif; font-weight: 700; font-size: 27px; line-height: 1.1;
  color: {PAL['lagoon']};
}}
.hero-sub-h1 em {{ font-style: normal; color: {PAL['coral']}; }}
.hero-hook {{
  background: #FFFFFF; border: 2.6px solid {PAL['lagoon']}; border-radius: 16px;
  padding: 11px 18px; font-size: 12.6px; line-height: 1.44;
  box-shadow: 0 5px 0 rgba(6,59,77,0.12);
}}
.hero-hook strong {{ color: {PAL['magenta']}; }}
.hero-art {{ position: relative; z-index: 2; flex-shrink: 0; }}

/* SDG & MACRO CONTEXT RIBBON */
.sdg-bar {{
  width: 100%; height: 64px; padding: 0 34px;
  background: linear-gradient(90deg, {PAL['lagoon']} 0%, #09596A 45%, {PAL['coral']} 100%);
  color: #fff; display: flex; align-items: center; gap: 16px;
}}
.sdg-bar p {{ font-size: 11.7px; line-height: 1.38; flex: 1; }}
.sdg-bar strong {{ color: #FFF1C2; }}

/* BODY */
.body-wrap {{ flex: 1; padding: 14px 28px 12px; display: flex; flex-direction: column; gap: 13px; }}

/* ROW 1: 3-COL PUNCHY KPI & LEADERBOARD DASHBOARD */
.r1 {{ display: grid; grid-template-columns: 492px 688px 1fr; gap: 13px; height: 428px; }}
.card {{
  background: #FFFFFF; border-radius: 18px; border: 2px solid #C4E3E1;
  padding: 13px 15px; box-shadow: 0 6px 16px rgba(6,59,77,0.06);
  display: flex; flex-direction: column; justify-content: space-between;
}}
.donut-row {{
  display: flex; align-items: center; gap: 13px;
  background: #F7FCFB; border: 1.4px solid #D3ECEA; border-radius: 14px; padding: 11px 12px;
}}
.donut-row.warm {{ background: #FDF6F4; border-color: #F2D2CA; }}

.lb-hdr {{
  text-align: center; margin-bottom: 6px;
}}
.lb-hdr h3 {{
  font-family: 'Fredoka', 'Montserrat', sans-serif; font-weight: 700; font-size: 22px; color: {PAL['magenta']}; line-height: 1.1;
}}
.lb-hdr p {{ font-size: 10.6px; color: {PAL['ink_soft']}; font-weight: 600; }}
.lb-row {{
  display: flex; align-items: center; gap: 10px;
  background: #F9FCFC; border: 1.2px solid #DAECEB; border-radius: 11px; padding: 6px 11px;
}}
.lb-rank {{
  width: 28px; height: 28px; border-radius: 50%; color: #fff; flex-shrink: 0;
  font-family: 'Fredoka', 'Montserrat', sans-serif; font-weight: 700; font-size: 15px;
  display: flex; align-items: center; justify-content: center;
}}
.lb-name {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 12px; color: {PAL['lagoon']}; }}
.lb-val {{ font-family: 'PlexMono', monospace; font-weight: 700; font-size: 12px; }}
.lb-track {{ width: 100%; height: 7px; border-radius: 999px; background: #E3F1F0; overflow: hidden; margin: 3px 0 2px; }}
.lb-fill {{ height: 100%; border-radius: 999px; }}
.lb-sub {{ font-size: 9.2px; color: {PAL['ink_soft']}; }}

.crisis-box {{
  border-radius: 16px; padding: 14px 16px; text-align: center;
  border: 2px solid {PAL['peach']};
  background: linear-gradient(145deg, #FFF7F4 0%, #FCE9E4 100%);
}}
.crisis-box.cool {{
  border-color: {PAL['aqua']};
  background: linear-gradient(145deg, #F0FAFA 0%, #DFF4F2 100%);
}}
.crisis-num {{
  font-family: 'Fredoka', 'Montserrat', sans-serif; font-weight: 700; font-size: 40px; line-height: 1;
}}
.crisis-lbl {{ font-size: 11.2px; line-height: 1.36; color: {PAL['lagoon']}; margin-top: 4px; font-weight: 600; }}

/* ROW 2: MIDDLE ASYMMETRIC ANALYTICS */
.r2 {{ display: grid; grid-template-columns: 608px 1fr; gap: 13px; height: 736px; }}
.sec-pill {{
  display: inline-flex; align-items: center; justify-content: space-between; width: 100%;
  background: linear-gradient(90deg, {PAL['coral']}, {PAL['mango']});
  color: #fff; border-radius: 11px; padding: 6px 14px; margin-bottom: 8px;
  font-family: 'Fredoka', 'Montserrat', sans-serif; font-weight: 700; font-size: 15px; letter-spacing: 0.2px;
}}
.sec-pill.teal {{ background: linear-gradient(90deg, {PAL['lagoon']}, {PAL['teal']}); }}
.sec-pill.mag {{ background: linear-gradient(90deg, {PAL['magenta']}, {PAL['coral']}); }}

/* ROW 3: BOTTOM SOLUTION SHOWCASE (5 PILLS + DUAL OVERLAPPING PHONES + ACROSTIC) */
.r3 {{
  flex: 1; display: grid; grid-template-columns: 526px 456px 1fr; gap: 14px;
  background: linear-gradient(135deg, #FFFFFF 0%, #EAF8F7 55%, #FDF5F2 100%);
  border: 2.5px solid {PAL['teal']}; border-radius: 20px; padding: 14px 16px;
  box-shadow: 0 8px 22px rgba(6,59,77,0.08);
}}
.feat-stack {{ display: flex; flex-direction: column; gap: 8px; }}
.f-pill-row {{
  display: flex; align-items: center; gap: 11px;
  background: #FFFFFF; border: 1.8px solid #CBE4E3; border-radius: 14px; padding: 11px 13px;
  box-shadow: 0 3px 8px rgba(6,59,77,0.05);
}}
.f-ico {{
  width: 44px; height: 44px; border-radius: 12px; flex-shrink: 0; color: #fff;
  font-family: 'Fredoka', 'Montserrat', sans-serif; font-weight: 700; font-size: 22px;
  display: flex; align-items: center; justify-content: center;
}}
.f-pill-txt h4 {{ font-family: 'Fredoka', 'Montserrat', sans-serif; font-weight: 700; font-size: 14.2px; color: {PAL['lagoon']}; line-height: 1.12; }}
.f-pill-txt p {{ font-size: 10.2px; line-height: 1.34; color: {PAL['ink_soft']}; margin-top: 2px; }}

.dual-phones {{
  position: relative; height: 454px; display: flex; align-items: center; justify-content: center;
}}
.phone-back {{ position: absolute; left: 26px; top: 34px; transform: rotate(-4deg); z-index: 1; }}
.phone-front {{ position: absolute; right: 20px; top: 10px; transform: rotate(2deg); z-index: 2; }}

.impact-stack {{ display: flex; flex-direction: column; gap: 8px; }}
.imp-row {{
  display: flex; align-items: center; gap: 11px;
  background: #FFFFFF; border: 2px solid {PAL['lagoon']}; border-radius: 13px; padding: 9px 12px;
}}
.imp-let {{
  width: 44px; height: 44px; border-radius: 11px; flex-shrink: 0; color: #fff;
  font-family: 'Fredoka', 'Montserrat', sans-serif; font-weight: 700; font-size: 24px;
  display: flex; align-items: center; justify-content: center;
}}
.imp-body {{ font-size: 10.3px; line-height: 1.34; }}
.imp-body b {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 11.5px; color: {PAL['lagoon']}; }}
</style>
</head>
<body>
<div class="page">
  <!-- ILLUSTRATED HERO -->
  <header class="hero">
    <div class="hero-palm">{palm_l}</div>
    <div class="hero-left">
      <div class="hero-brand-line">
        {svg_teduh_logo(62)}
        <div>
          <div class="hero-logo-txt">TEDUH<span>-ID</span></div>
          <div class="hero-sub-h1">Panas yang <em>Tak Terbaca Termometer</em></div>
        </div>
        <div style="margin-left:auto;text-align:right;">
          <div style="background:{PAL['lagoon']};color:{PAL['seafoam']};padding:4px 14px;border-radius:999px;font-family:'PlexMono',monospace;font-size:11.5px;font-weight:600;">KIS ANAVA #21 · FMIPA UGM</div>
          <div style="font-size:10.5px;font-weight:800;color:{PAL['teal']};margin-top:4px;">SUBTEMA: CLIMATE CHANGE · KIS21-TEDUH</div>
        </div>
      </div>
      <div class="hero-hook">
        Pernahkah kamu keluar rumah saat termometer menunjuk <strong>32°C</strong> dan merasa hari biasa saja? Padahal di bawah terik lembap tropis, tubuh pekerja luar ruang (konstruksi, petani, ojol) sudah melewati <strong>batas aman hukum Permenaker RI No. 5/2018 (WBGT 27,5°C)</strong>. Melindungi mereka dimulai dari ukuran panas yang jujur.
      </div>
    </div>
    <div class="hero-art">{workers_art}</div>
  </header>

  <!-- SDG & MACRO STRIP -->
  <div class="sdg-bar">
    <div style="flex-shrink:0;">{sdgs}</div>
    <p>
      <strong>BPS Sakernas 2025</strong> mencatat <strong>57,80% (&gt;80 juta)</strong> tenaga kerja Indonesia berada di sektor informal. Sementara <strong>BMKG</strong> mencatat <strong>2024 tahun terpanas (27,50°C; +0,80°C)</strong> &amp; <strong>Agu 2026 +0,95°C (rekor 37,9°C Boven Digoel)</strong>, riset <strong>FEB UGM</strong> membuktikan tiap <strong>+1°C</strong> menggerus omzet UMKM <strong>13–14%</strong> &amp; upah pekerja hingga <strong>20% (1 dari 5 rupiah!)</strong>.
    </p>
  </div>

  <main class="body-wrap">
    <!-- ROW 1: 3-COL PUNCHY KPI & LEADERBOARD -->
    <section class="r1">
      <!-- Left: 2 Huge Donuts -->
      <div class="card" style="gap:10px;">
        <div class="donut-row warm">
          <div style="flex-shrink:0;">{d968}</div>
          <div>
            <div style="font-family:'Fredoka','Montserrat',sans-serif;font-weight:700;font-size:15px;color:{PAL['magenta']};line-height:1.15;">Hari Termometer Menipu</div>
            <p style="font-size:10.5px;line-height:1.38;margin-top:4px;">
              Dari 330,3 hari bahaya WBGT &gt;27,5°C/thn (2024), <b>319,7 hari (96,8%)</b> terjadi saat suhu udara tampak wajar (<b>Tmax ≤33°C</b>). Kalbar, Jambi, &amp; Riau tembus <b>366 hari penuh!</b>
            </p>
          </div>
        </div>
        <div class="donut-row">
          <div style="flex-shrink:0;">{d578}</div>
          <div>
            <div style="font-family:'Fredoka','Montserrat',sans-serif;font-weight:700;font-size:15px;color:{PAL['coral']};line-height:1.15;">Informal &amp; Celah BPJS BPU</div>
            <p style="font-size:10.5px;line-height:1.38;margin-top:4px;">
              <b>57,80% (&gt;80 jt)</b> pekerja informal (vs 42,20% formal), dan <b>76–84% (&gt;70 jt)</b> belum terlindungi <b>BPJS TK BPU</b> (akhir 2025 baru 14,2 jt)—padahal iurannya hanya <b>Rp 16.800/bln!</b>
            </p>
          </div>
        </div>
      </div>

      <!-- Center: Top 5 Provinces Leaderboard -->
      <div class="card" style="border-color:{PAL['peach']};">
        <div class="lb-hdr">
          <h3>Top 5 Provinsi Beban Erosi Upah Informal</h3>
          <p>Simulasi Kjellstrom (2018)/ILO × BPS 2025 × UMP 2026 · Top 5 = 44,0% &amp; Top 10 = 66,0% Nasional</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          {''.join(lb_rows)}
        </div>
        <div style="display:flex;justify-content:space-between;background:#EAF7F6;border-radius:10px;padding:6px 11px;font-size:9.8px;margin-top:4px;">
          <span><b>Top 3 Skor Risiko TEDUH:</b> Papua Tengah (79,4) · Kalbar (69,1) · Sumsel (68,6)</span>
          <span style="font-weight:800;color:{PAL['teal']};">38 Prov · 636.120 baris</span>
        </div>
      </div>

      <!-- Right: 2 Giant Crisis Numbers + Physics Proof -->
      <div style="display:flex;flex-direction:column;gap:10px;justify-content:space-between;">
        <div class="crisis-box">
          <div style="font-family:'Montserrat',sans-serif;font-weight:800;font-size:10.5px;color:{PAL['coral']};letter-spacing:0.6px;">POTENSI EROSI UPAH INFORMAL</div>
          <div class="crisis-num" style="color:{PAL['coral']};">Rp 201,8 T<span style="font-size:19px;">/thn</span></div>
          <div class="crisis-lbl">Rentang sensitivitas <b>Rp 98,2–335,9 T/thn</b><br/>Selaras <i>Lancet Countdown</i> USD 21,7 M/thn · WLF 22,5%</div>
        </div>
        <div class="crisis-box cool">
          <div style="font-family:'Montserrat',sans-serif;font-weight:800;font-size:10.5px;color:{PAL['teal']};letter-spacing:0.6px;">PROYEKSI CMIP6 2050 (SSP5-8.5)</div>
          <div class="crisis-num" style="color:{PAL['lagoon']};">2.613 <span style="font-size:21px;">jam/thn</span></div>
          <div class="crisis-lbl">Naik dari <b>2.362 jam (2024)</b> (+1,48°C · WLF 30,7%)<br/>Stop-work &gt;30,5°C melonjak <b>+73% (758 → 1.312 jam)</b></div>
        </div>
        <div style="background:{PAL['lagoon']};color:#fff;border-radius:13px;padding:10px 13px;display:flex;align-items:center;justify-content:space-between;">
          <div>
            <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:11px;color:{PAL['seafoam']};">VALIDASI FISIKA STULL + LILJEGREN</div>
            <div style="font-size:9.6px;color:#E1F4F3;">Uji 13.908 prov-hari 2024 vs jam-jaman riil</div>
          </div>
          <div style="text-align:right;font-family:'PlexMono',monospace;font-weight:700;font-size:13px;color:{PAL['mango']};">r = 0,981<br/><span style="font-size:9.5px;color:#fff;">RMSE 0,50°C</span></div>
        </div>
      </div>
    </section>

    <!-- ROW 2: MIDDLE ASYMMETRIC ANALYTICS -->
    <section class="r2">
      <!-- Left: 12-Hr Profile + 12-Mo Strip + Backtest 8 Cities -->
      <div class="card" style="border-color:{PAL['peach']};">
        <div>
          <div class="sec-pill mag"><span>Kapan Panas Paling Memukul? (10.00–14.00)</span><span style="font-size:11px;">89,9% STOP-WORK</span></div>
          {hr12}
          <div style="margin-top:4px;">{mo12}</div>
          <p style="font-size:10.2px;line-height:1.36;color:{PAL['ink_soft']};margin-top:5px;">
            <b>9 dari 10 jam stop-work (&gt;30,5°C)</b> &amp; <b>73,1% jam bahaya (&gt;29,0°C)</b> menumpuk pukul <b>10–14</b>. Puncak nasional muncul <b>Feb–Mei &amp; Okt–Nov</b>; kota ekuatorial (<b>Pekanbaru &amp; Palembang</b>) merah <b>12 bulan penuh</b>.
          </p>
        </div>

        <div style="margin-top:6px;">
          <div class="sec-pill teal" style="margin-bottom:5px;"><span>Backtest 2024: Shift Pagi + Shelter Teduh</span><span style="font-size:11px;">-82,4% NASIONAL</span></div>
          {cf_cities}
        </div>

        <div style="background:#FFF5E8;border-left:5px solid {PAL['mango']};border-radius:10px;padding:8px 11px;font-size:10.1px;line-height:1.36;">
          <b>Jangkar Hukum Permenaker RI No. 5/2018:</b> NAB kerja berat <b>27,5°C</b> · Bahaya <b>29,0°C</b> · Stop-Work <b>30,5°C WBGT</b>—siap diterapkan langsung ke jadwal proyek &amp; HP pekerja.
        </div>
      </div>

      <!-- Right: Tren 42 Thn + GEV (Top) & 38-Prov Map + 4 Clusters (Bottom) -->
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div class="card" style="height:262px;">
          <div class="sec-pill"><span>Tren 42 Tahun (1984–2025) &amp; Lonjakan Return Period GEV</span><span style="font-size:11px;">35/38 PROV SIGNIFIKAN</span></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:center;">
            {tr42}
            {gev}
          </div>
        </div>

        <div class="card" style="flex:1;border-color:{PAL['teal']};">
          <div class="sec-pill teal"><span>Klasterisasi 38 Provinsi (GMM k=4) &amp; Quality Gate Elevasi</span><span style="font-size:11px;">MORAN'S I = -0,021</span></div>
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="flex:1;">{indo_map}</div>
            <div style="width:338px;display:flex;flex-direction:column;gap:6px;">
              <div style="background:#FDF4F2;border-left:4px solid {PAL['coral']};border-radius:9px;padding:6px 9px;font-size:9.6px;line-height:1.3;">
                <b style="color:{PAL['coral']};">Klaster 2 · Padat (19 prov · 81,7% rugi):</b> Jatim, Jateng, Sumsel, Riau · 359 hr · WLF 24,8%.
              </div>
              <div style="background:#FFF6EB;border-left:4px solid {PAL['mango']};border-radius:9px;padding:6px 9px;font-size:9.6px;line-height:1.3;">
                <b style="color:{PAL['mango']};">Klaster 1 · Kritis Ganda (14 prov · 12,6%):</b> Papua Tgh, NTT, Maluku · P0 12,8% · Inf 64,2%.
              </div>
              <div style="background:#EAF7F6;border-left:4px solid {PAL['teal']};border-radius:9px;padding:6px 9px;font-size:9.6px;line-height:1.3;">
                <b style="color:{PAL['teal']};">Klaster 3 · Transisi (3 prov):</b> Jabar*, Sumbar, Sulut · 260 hr (pesisir jauh lebih panas).
              </div>
              <div style="background:#EEF6F8;border-left:4px solid {PAL['lagoon']};border-radius:9px;padding:6px 9px;font-size:9.6px;line-height:1.3;">
                <b style="color:{PAL['lagoon']};">Klaster 4 · Quality Gate (2 prov):</b> Papua Peg. (1.650 m = <b>0,0 hr</b>) &amp; P. Barat — cegah salah sasaran!
              </div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px;">
            <div style="background:#EAF7F6;border-radius:10px;padding:7px 11px;font-size:10px;line-height:1.34;">
              <b style="color:{PAL['teal']};">MINI-KASUS YOGYAKARTA / SLEMAN (UGM):</b> Iklim monsun; shift pagi + shelter memangkas <b>-93,8%</b> jam bahaya (<b>2.260 → 140 jam/thn</b>) — siap jadi pilot kampus–pemda!
            </div>
            <div style="background:#FCECEB;border-radius:10px;padding:7px 11px;font-size:10px;line-height:1.34;">
              <b style="color:{PAL['magenta']};">MINI-KASUS PEKANBARU &amp; BOVEN DIGOEL:</b> Panas ekuatorial sepanjang tahun (<b>2.857 jam</b> &amp; rekor <b>37,9°C</b>) — reduksi -65,7% s.d. -69,9% wajib ditopang BPJS BPU.
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ROW 3: BOTTOM SOLUTION & DUAL OVERLAPPING PHONES -->
    <section class="r3">
      <!-- Left: 5 Stacked T.E.D.U.H. Action & Feature Pills -->
      <div style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;background:{PAL['lagoon']};color:#fff;border-radius:12px;padding:9px 14px;">
          <span style="font-family:'Fredoka','Montserrat',sans-serif;font-weight:700;font-size:20px;">Fitur &amp; Alur Kerja <span style="color:{PAL['aqua']};">T·E·D·U·H</span></span>
          <span style="font-family:'PlexMono',monospace;font-size:10px;color:{PAL['seafoam']};">5 LANGKAH AKSI</span>
        </div>
        <div class="feat-stack" style="gap:10px;flex:1;justify-content:space-between;">
          <div class="f-pill-row" style="border-left:5px solid {PAL['magenta']};">
            <div class="f-ico" style="background:{PAL['magenta']};">T</div>
            <div class="f-pill-txt"><h4>TEDUH-Map · Telusuri WBGT</h4><p>Peta WBGT 38 prov, 4 klaster GMM, &amp; Quality Gate elevasi—tangkap 96,8% hari bahaya yang luput termometer.</p></div>
          </div>
          <div class="f-pill-row" style="border-left:5px solid {PAL['coral']};">
            <div class="f-ico" style="background:{PAL['coral']};">E</div>
            <div class="f-pill-txt"><h4>TEDUH-Clock · Evaluasi Permenaker</h4><p>Kalender aman 12 bln × 12 jam + kartu status HP warna (Aman / Waspada / Bahaya / Stop) sesuai beban 300W/400W.</p></div>
          </div>
          <div class="f-pill-row" style="border-left:5px solid {PAL['teal']};">
            <div class="f-ico" style="background:{PAL['teal']};">D</div>
            <div class="f-pill-txt"><h4>TEDUH-Shift · Dorong Shift &amp; Shelter</h4><p>Geser kerja ke 06–11 + 15–17 &amp; pasang shelter penahan 80% radiasi + air minum di pangkalan ojol, pasar, proyek.</p></div>
          </div>
          <div class="f-pill-row" style="border-left:5px solid {PAL['mango']};">
            <div class="f-ico" style="background:{PAL['mango']};">U</div>
            <div class="f-pill-txt"><h4>TEDUH-BPU · Upgrade Proteksi</h4><p>Kalkulator APBD subsidi BPJS TK BPU Rp 16.800/bln (seporsi makan siang) Klaster 1–2 + radar CMIP6 2030–2050.</p></div>
          </div>
          <div class="f-pill-row" style="border-left:5px solid {PAL['olive']};">
            <div class="f-ico" style="background:{PAL['olive']};">H</div>
            <div class="f-pill-txt"><h4>Hitung Ulang · Kalibrasi Musiman</h4><p>Kalibrasi stasiun BMKG lokal &amp; pantau keluhan panas di puskesmas/proyek; evaluasi pilot koridor Sleman/UGM.</p></div>
          </div>
        </div>
        <div style="background:#EAF7F6;border-radius:11px;padding:8px 11px;font-size:9.6px;line-height:1.32;margin-top:6px;">
          <b style="color:{PAL['lagoon']};">SINERGI 4 STAKEHOLDER:</b> BMKG &amp; Dinkes (alarm WBGT) · Kemnaker &amp; Kontraktor (klausul shift/shelter) · Pemda &amp; BPJS TK (subsidi BPU) · Ojol, Tani &amp; Kampus UGM (pilot mikro).
        </div>
      </div>

      <!-- Center: Dual Overlapping Smartphones + BPU Efficiency Bar -->
      <div style="display:flex;flex-direction:column;justify-content:space-between;align-items:center;">
        <div class="dual-phones" style="width:100%;">
          <div class="phone-back">{ph_map}</div>
          <div class="phone-front">{ph_clk}</div>
        </div>
        <div style="width:100%;background:#FFFFFF;border:1.6px solid #CBE4E3;border-radius:14px;padding:10px 12px;">
          <div style="font-family:'Fredoka','Montserrat',sans-serif;font-weight:700;font-size:13px;color:{PAL['lagoon']};margin-bottom:4px;">Efisiensi Subsidi BPU vs Erosi Upah</div>
          {bpu_bar}
          <div style="font-size:9.2px;color:{PAL['ink_soft']};margin-top:2px;">Subsidi 50% informal luar ruang = <b>Rp 6,73 T/thn</b> (27× lebih kecil dari potensi hemat <b>Rp 183,1 T</b>!).</div>
        </div>
      </div>

      <!-- Right: Narrative + 3 Bold Impact Cards + SWOT + Kesimpulan & QR -->
      <div style="display:flex;flex-direction:column;justify-content:space-between;gap:11px;">
        <div style="background:#FFFFFF;border:2px solid {PAL['teal']};border-radius:14px;padding:12px 15px;font-size:11.2px;line-height:1.45;">
          <b style="color:{PAL['teal']};font-size:13px;">TEDUH-ID — Beda Jam, Beda Perlindungan:</b> Platform adaptasi panas kerja berbasis fisika WBGT yang menyatukan kalender jam aman Permenaker 5/2018, naungan teduh, dan subsidi BPJS BPU agar pekerja harian tetap sehat &amp; produktif di iklim tropis yang kian panas.
        </div>

        <div style="flex:1;display:flex;flex-direction:column;justify-content:center;">
          <div style="font-family:'Fredoka','Montserrat',sans-serif;font-weight:700;font-size:19px;color:{PAL['coral']};margin-bottom:7px;">Dampak Utama yang Diharapkan (T · E · D)</div>
          <div class="impact-stack" style="gap:10px;">
            <div class="imp-row" style="border-color:{PAL['teal']};padding:11px 13px;">
              <div class="imp-let" style="background:{PAL['teal']};">T</div>
              <div class="imp-body" style="font-size:10.8px;"><b>Terukur &amp; Tepat Sasaran:</b> Fisika WBGT tervalidasi (r=0,981) + Quality Gate elevasi menjaga wilayah sejuk (Papua Pegunungan = 0 hr) dari salah alokasi.</div>
            </div>
            <div class="imp-row" style="border-color:{PAL['mango']};padding:11px 13px;">
              <div class="imp-let" style="background:{PAL['mango']};">E</div>
              <div class="imp-body" style="font-size:10.8px;"><b>Efisien &amp; Rendah Biaya:</b> Shift pagi + shelter pangkas <b>-82,4%</b> jam bahaya (Yogya <b>-93,8%</b>); iuran BPU hanya Rp 16.800/bln (seporsi makan siang).</div>
            </div>
            <div class="imp-row" style="border-color:{PAL['olive']};padding:11px 13px;">
              <div class="imp-let" style="background:{PAL['olive']};">D</div>
              <div class="imp-body" style="font-size:10.8px;"><b>Dilindungi Hingga 2050:</b> Menutup celah 76–84% informal tanpa BPU (padanan DTKS/P3KE) &amp; menyiapkan kanopi/perda K3 menghadapi 2.613 jam/thn CMIP6.</div>
            </div>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;font-size:9.3px;line-height:1.28;">
          <div style="background:#FFFFFF;border-left:4px solid {PAL['teal']};border-radius:9px;padding:7px 9px;">
            <b style="color:{PAL['teal']};">SWOT RINGKAS:</b> <b>S:</b> r=0,981 &amp; Permenaker 5/2018 · <b>O:</b> Pilot UGM (-93,8%) · <b>W:</b> Grid 55 km butuh stasiun BMKG · <b>T:</b> SSP5-8.5 &amp; fiskal K1.
          </div>
          <div style="background:#FFFFFF;border-left:4px solid {PAL['coral']};border-radius:9px;padding:7px 9px;">
            <b style="color:{PAL['coral']};">MITIGASI RISIKO:</b> Ojol/PKL fokus shelter &amp; hidrasi tanpa larangan kerja; pisahkan zona pesisir vs gunung; uji efektivitas aktual di pilot.
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,{PAL['lagoon']},#09596A);color:#fff;border-radius:14px;padding:10px 13px;">
          <div style="flex:1;font-size:10.3px;line-height:1.4;">
            <div style="font-family:'Fredoka','Montserrat',sans-serif;font-weight:700;font-size:13.5px;color:{PAL['seafoam']};margin-bottom:2px;">Kesimpulan</div>
            Data 42 tahun membuktikan <b style="color:{PAL['blush']};">96,8% hari bahaya luput dari termometer</b>. <b style="color:{PAL['aqua']};">TEDUH-ID</b> mengajak aksi nyata: baca WBGT-nya, geser kerja sebelum 11.00, teduhkan ruang tunggunya, &amp; lindungi lewat BPU.
          </div>
          <div style="flex-shrink:0;text-align:center;">
            {qr}
            <div style="font-size:8px;color:{PAL['seafoam']};margin-top:2px;font-weight:700;">DATA &amp; NOTEBOOK</div>
          </div>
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
    name = "05_TEDUH_Humanist_Illustrated_Dashboard"
    html_p = OUT_DIR / f"{name}.html"
    png_p = OUT_DIR / f"{name}.png"
    html_p.write_text(build_poster_05(d), encoding="utf-8")
    sz, dims = render_html_to_a3_png(html_p, png_p)
    print(f"[OK] {name}: {dims[0]}x{dims[1]} px, {sz/1024/1024:.2f} MB -> {png_p}")
