"""
Build & render TEMU-TB Infographic Posters 01 & 02 (A3 Portrait, 3508x4960 px @ 300 DPI):
  - Poster 01: Clinical Panoramic + Analytical Bento + Mobile X-Ray Cross-Section Corridor
  - Poster 02: Editorial Ribbon Storytelling + Framed Cards + 3-Screen Showcase & Vertical T.E.M.U. Acrostic
"""
from __future__ import annotations

from tb_svg_kit import (
    OUT_DIR,
    PAL,
    TBData,
    font_face_css,
    render_html_to_a3_png,
    svg_anava21_footer_tb,
    svg_cad_efficiency,
    svg_cascade_3regions,
    svg_cluster_ring,
    svg_concentration_theil_bars,
    svg_donut,
    svg_indonesia_tb_map,
    svg_jateng_optimization,
    svg_mobile_xray_corridor,
    svg_montecarlo_top6,
    svg_paradox_scatter,
    svg_phone_mockup_tb,
    svg_qr_code,
    svg_sdg_badges_tb,
    svg_tc_38prov_strip,
    svg_temutb_logo,
    svg_who_25yr_gap,
)


def build_poster_01(d: TBData) -> str:
    """Poster 01: Clinical Panoramic + Analytical Bento + Mobile X-Ray Corridor Architecture."""
    qr = svg_qr_code("https://anavafest.com/kis21-temu-tb-data-notebook", size=108, fg=PAL["navy"], bg="#FFFFFF")
    logo = svg_temutb_logo(56)
    sdgs = svg_sdg_badges_tb(46, gap=6)
    footer = svg_anava21_footer_tb(1754, 68, team_code="KIS21-TEMUTB")

    who25 = svg_who_25yr_gap(d, 742, 198, "light", "p1_w")
    strip38 = svg_tc_38prov_strip(d, 742, 146, "light")
    indo_map = svg_indonesia_tb_map(d, 860, 276, "light", True, "p1_m")
    mc6 = svg_montecarlo_top6(d, 372, 178, "light")
    scat = svg_paradox_scatter(d, 384, 178, "light")
    conc = svg_concentration_theil_bars(428, 68, "light")
    ring = svg_cluster_ring(146)

    d95 = svg_donut(94.7, PAL["crimson"], 82, "95%", "< Target", "#F5DCE0", PAL["navy"], 9)
    d70 = svg_donut(69.6, PAL["teal"], 82, "70%", "Hemat TCM", "#D6EFEE", PAL["navy"], 9)
    d33 = svg_donut(32.9, PAL["amber"], 82, "33%", "Tak Tuntas", "#FBEBD6", PAL["navy"], 9)

    corridor = svg_mobile_xray_corridor(962, 278)
    phone = svg_phone_mockup_tb("rute", 184, 344)

    return f'''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"/>
<title>TEMU-TB — Poster 01 (Clinical Panoramic Architectural)</title>
<style>
{font_face_css()}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
html, body {{
  width: 1754px; height: 2480px; overflow: hidden;
  background: #F1F8F9;
  font-family: 'Poppins', sans-serif;
  color: {PAL['navy']};
  -webkit-font-smoothing: antialiased;
}}
.page {{
  width: 1754px; height: 2480px;
  display: flex; flex-direction: column;
  background:
    radial-gradient(620px 380px at 8% 18%, rgba(200,54,74,0.09), transparent 70%),
    radial-gradient(720px 460px at 92% 36%, rgba(47,182,184,0.16), transparent 70%),
    linear-gradient(180deg, #EAF6F7 0%, #F7FBFB 42%, #EFF7F8 100%);
}}
.hero {{
  position: relative; height: 310px; width: 100%; overflow: hidden;
  background: linear-gradient(112deg, #8F1D30 0%, #C8364A 22%, #0D7A84 58%, #0B2538 100%);
  padding: 20px 34px 0; color: #fff;
}}
.hero-grid-bg {{
  position: absolute; inset: 0; opacity: 0.10;
  background-image: linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px);
  background-size: 32px 32px;
}}
.hero-top {{ position: relative; z-index: 3; display: flex; align-items: center; justify-content: space-between; }}
.brand-pill {{
  display: flex; align-items: center; gap: 12px;
  background: rgba(11,37,56,0.78); border: 1.5px solid rgba(184,236,234,0.55);
  border-radius: 999px; padding: 6px 18px 6px 8px;
}}
.brand-pill .b-title {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 18px; letter-spacing: 0.8px; color: #fff; }}
.brand-pill .b-sub {{ font-size: 10.2px; color: {PAL['ice']}; font-weight: 600; }}
.hero-meta {{ display: flex; align-items: center; gap: 12px; }}
.tag-chip {{
  background: rgba(11,37,56,0.74); border: 1px solid rgba(184,236,234,0.5);
  color: {PAL['ice']}; font-family: 'Montserrat', sans-serif; font-weight: 700;
  font-size: 11px; padding: 7px 14px; border-radius: 999px; letter-spacing: 0.6px;
}}
.hero-center {{ position: relative; z-index: 3; text-align: center; margin-top: 10px; }}
.hero-title {{
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 46px;
  line-height: 1.06; letter-spacing: -0.4px; color: #FFFFFF;
  text-shadow: 0 4px 18px rgba(11,37,56,0.45);
}}
.hero-sub-pill {{
  display: inline-block; margin-top: 8px;
  background: {PAL['amber']}; color: #fff;
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 14.5px;
  padding: 6px 24px; border-radius: 999px; box-shadow: 0 4px 12px rgba(11,37,56,0.28);
}}
.hero-prelude {{
  max-width: 1320px; margin: 10px auto 0;
  background: rgba(11,37,56,0.76); border: 1px solid rgba(184,236,234,0.35);
  border-radius: 12px; padding: 8px 20px; font-size: 12.2px; line-height: 1.42; color: #EAF8F8;
}}
.hero-prelude b {{ color: #FFD7A3; }}
.hero-wave {{ position: absolute; bottom: -1px; left: 0; width: 100%; height: 24px; z-index: 2; }}

.main {{ flex: 1; padding: 14px 26px 10px; display: flex; flex-direction: column; gap: 12px; }}
.row {{ display: grid; gap: 13px; }}
.r1 {{ grid-template-columns: 515px 540px 1fr; }}
.r2 {{ grid-template-columns: 790px 1fr; }}
.r3 {{ grid-template-columns: 804px 1fr; }}

.card {{
  background: #FFFFFF; border-radius: 15px; border: 1.4px solid {PAL['border']};
  box-shadow: 0 4px 14px rgba(11,37,56,0.06); padding: 13px 16px; position: relative;
}}
.card-warm {{ background: linear-gradient(180deg, #FFFFFF 0%, #FDF6F7 100%); border-color: #EAC7CC; }}
.card-hdr {{
  display: flex; align-items: center; justify-content: space-between;
  background: {PAL['navy']}; color: #fff;
  margin: -13px -16px 10px; padding: 8px 15px; border-radius: 13px 13px 0 0;
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 12.2px; letter-spacing: 0.4px;
}}
.card-hdr.crimson {{ background: linear-gradient(90deg, {PAL['crimson_dk']}, {PAL['crimson']}); }}
.card-hdr.teal {{ background: linear-gradient(90deg, {PAL['navy']}, {PAL['teal']}); }}
.hdr-badge {{
  font-family: 'PlexMono', monospace; font-size: 9.8px; font-weight: 600;
  background: rgba(255,255,255,0.18); padding: 2px 9px; border-radius: 999px;
}}

.tk-head {{ font-family: 'GochiHand', cursive; font-size: 29px; color: {PAL['crimson']}; line-height: 1; margin-bottom: 5px; }}
.big-kpi {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 31px; color: {PAL['crimson']}; line-height: 1.05; }}
.p-txt {{ font-size: 11px; line-height: 1.42; color: {PAL['navy']}; }}
.p-muted {{ font-size: 9.8px; line-height: 1.38; color: {PAL['muted']}; }}
.callout-dark {{
  margin-top: 8px; background: {PAL['navy']}; color: #fff;
  border-left: 5px solid {PAL['amber']}; border-radius: 9px; padding: 9px 12px;
  font-size: 10.7px; line-height: 1.40;
}}
.callout-dark b {{ color: #FFD7A3; }}

.stat-strip {{ display: flex; flex-direction: column; gap: 8px; }}
.stat-row {{ display: flex; align-items: center; gap: 10px; }}
.stat-pill {{
  min-width: 96px; text-align: center; padding: 6px 8px; border-radius: 9px;
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 16.5px; color: #fff;
}}
.stat-desc {{ font-size: 10.6px; line-height: 1.34; }}
.stat-desc b {{ color: {PAL['navy']}; }}

.donut-trio {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 6px; }}
.donut-box {{ display: flex; align-items: center; gap: 6px; background: #F5F9FA; border: 1px solid {PAL['border']}; border-radius: 10px; padding: 6px 7px; }}
.donut-box .dt {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 9.8px; color: {PAL['navy']}; line-height: 1.2; }}
.donut-box .ds {{ font-size: 8.6px; color: {PAL['muted']}; line-height: 1.25; margin-top: 2px; }}

.tbl-mini {{ width: 100%; border-collapse: collapse; font-size: 9.8px; margin-top: 4px; }}
.tbl-mini th {{ background: {PAL['navy']}; color: #fff; padding: 4px 6px; text-align: left; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 9.2px; }}
.tbl-mini td {{ padding: 4px 6px; border-bottom: 1px solid #DFECEF; }}
.dot {{ display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 4px; }}

.mini-cases {{ display: grid; grid-template-columns: 1fr 1fr; gap: 9px; margin-top: 8px; }}
.case-box {{ border-radius: 9px; padding: 8px 10px; font-size: 9.9px; line-height: 1.35; }}
.case-box.c1 {{ background: #FDF2F4; border-left: 4px solid {PAL['crimson']}; }}
.case-box.c2 {{ background: #EFF8F8; border-left: 4px solid {PAL['navy']}; }}
.case-box h5 {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10px; margin-bottom: 2px; }}

.legal-bar {{
  margin-top: 8px; background: {PAL['navy']}; color: #fff;
  border-radius: 9px; padding: 7px 12px; display: flex; align-items: center; gap: 10px;
  font-size: 10.1px; line-height: 1.35;
}}
.legal-tag {{
  background: {PAL['amber']}; color: #fff; font-family: 'Montserrat', sans-serif; font-weight: 900;
  font-size: 8.8px; padding: 4px 8px; border-radius: 6px; white-space: nowrap;
}}

.sol-card {{
  flex: 1; background: #FFFFFF; border-radius: 16px; border: 2px solid {PAL['teal']};
  box-shadow: 0 6px 18px rgba(11,37,56,0.08); padding: 13px 16px 12px;
  display: flex; flex-direction: column; gap: 10px;
}}
.sol-top {{ display: flex; align-items: center; justify-content: space-between; gap: 12px; }}
.sol-brand {{ display: flex; align-items: center; gap: 10px; }}
.sol-brand h2 {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 21px; color: {PAL['navy']}; line-height: 1.05; }}
.sol-brand span {{ font-size: 10.5px; color: {PAL['teal']}; font-weight: 700; }}
.feat-4 {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 9px; flex: 1; }}
.feat-pill {{ background: #F3FAFA; border: 1.2px solid {PAL['border']}; border-top: 3.5px solid {PAL['teal']}; border-radius: 9px; padding: 6px 9px; }}
.feat-pill.f2 {{ border-top-color: {PAL['crimson']}; background: #FDF6F7; }}
.feat-pill.f3 {{ border-top-color: {PAL['navy']}; }}
.feat-pill.f4 {{ border-top-color: {PAL['amber']}; background: #FEF9F2; }}
.feat-pill h4 {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10.6px; color: {PAL['navy']}; }}
.feat-pill p {{ font-size: 9.2px; color: {PAL['muted']}; line-height: 1.3; margin-top: 2px; }}

.sol-mid {{ display: grid; grid-template-columns: 966px 1fr 188px; gap: 13px; align-items: start; }}
.temu-list {{ display: flex; flex-direction: column; gap: 5px; }}
.t-item {{ display: flex; align-items: flex-start; gap: 8px; background: #F4F9FA; border-radius: 8px; padding: 5px 8px; border: 1px solid #D9EAEE; }}
.t-let {{
  width: 24px; height: 24px; border-radius: 7px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 12.5px; color: #fff;
}}
.t-txt {{ font-size: 9.5px; line-height: 1.3; }}
.t-txt b {{ color: {PAL['navy']}; }}

.swot-mini {{ display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 7px; }}
.sw {{ border-radius: 8px; padding: 5px 8px; font-size: 8.8px; line-height: 1.28; }}
.sw b {{ display: block; font-family: 'Montserrat', sans-serif; font-size: 8.8px; margin-bottom: 1px; }}
.sw.s {{ background: #EBF7F7; border-left: 3px solid {PAL['teal']}; }}
.sw.w {{ background: #FEF7EC; border-left: 3px solid {PAL['amber']}; }}
.sw.o {{ background: #EEF4FA; border-left: 3px solid {PAL['navy']}; }}
.sw.t {{ background: #FDF2F4; border-left: 3px solid {PAL['crimson']}; }}

.sol-bot {{ display: grid; grid-template-columns: 445px 445px 1fr 184px; gap: 12px; align-items: stretch; }}
.box-bot {{ background: #F5F9FA; border: 1.2px solid {PAL['border']}; border-radius: 11px; padding: 8px 11px; }}
.box-bot h4 {{
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10.2px; color: #fff;
  background: {PAL['teal']}; display: inline-block; padding: 2px 9px; border-radius: 5px; margin-bottom: 5px;
}}
.box-bot.b2 h4 {{ background: {PAL['crimson']}; }}
.box-bot ul {{ list-style: none; display: flex; flex-direction: column; gap: 3px; font-size: 9.4px; line-height: 1.3; }}
.box-bot li::before {{ content: "▸ "; color: {PAL['teal']}; font-weight: 800; }}
.box-bot.b2 li::before {{ color: {PAL['crimson']}; }}

.concl-box {{
  background: linear-gradient(135deg, {PAL['navy']} 0%, {PAL['teal']} 100%);
  color: #fff; border-radius: 12px; padding: 10px 13px;
  display: flex; flex-direction: column; justify-content: space-between;
}}
.concl-box h4 {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 11px; color: #FFD7A3; letter-spacing: 0.6px; }}
.concl-box p {{ font-size: 9.9px; line-height: 1.38; color: #EFFAFB; margin-top: 4px; }}
.qr-card {{
  background: {PAL['navy']}; border-radius: 12px; padding: 8px;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #fff;
}}
.qr-card .qt {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 8.6px; color: {PAL['ice']}; letter-spacing: 0.5px; text-align: center; }}
.qr-card .qs {{ font-size: 7.7px; color: #CBE6EC; text-align: center; line-height: 1.24; }}
</style>
</head>
<body>
<div class="page">
  <!-- HEADER -->
  <header class="hero">
    <div class="hero-grid-bg"></div>
    <div class="hero-top">
      <div class="brand-pill">
        {logo}
        <div>
          <div class="b-title">TEMU-TB</div>
          <div class="b-sub">ATLAS KASUS HILANG &amp; RONTGEN KELILING · INDONESIA</div>
        </div>
      </div>
      <div class="hero-meta">
        <div class="tag-chip">SUBTEMA: SOCIAL INEQUALITY</div>
        <div class="tag-chip">KIS ANAVA #21 · FMIPA UGM</div>
        {sdgs}
      </div>
    </div>
    <div class="hero-center">
      <div class="hero-title">YANG TAK TERHITUNG</div>
      <div class="hero-sub-pill">Memetakan Ratusan Ribu Kasus TB yang Hilang, Mengirim Rontgen ke Tempat yang Tepat</div>
      <div class="hero-prelude">
        Tahun 2024, Indonesia menemukan <b>839 ribu penderita TB</b>—rekor tertinggi sejak 2000. Namun di balik kabar baik itu, sekitar <b>241 ribu orang per tahun</b> tetap tak tercatat, batuk berminggu-minggu, dan menularkan di sekitarnya. Menemukan mereka dimulai dari memetakan di mana sistem pencarian kita masih buta.
      </div>
    </div>
    <svg class="hero-wave" viewBox="0 0 1754 24" preserveAspectRatio="none"><path d="M0 10 Q240 24 520 12 T1060 12 T1540 16 T1754 8 L1754 24 L0 24 Z" fill="#EAF6F7"/></svg>
  </header>

  <main class="main">
    <!-- ROW 1: LATAR BELAKANG (20%) -->
    <section class="row r1">
      <div class="card card-warm">
        <div class="tk-head">Tahukah Kamu ?</div>
        <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:4px;">
          <div class="big-kpi">345 jiwa/hari</div>
          <div style="font-size:11.2px;font-weight:700;color:{PAL['navy']};">Meninggal Akibat TB di Indonesia</div>
        </div>
        <p class="p-txt">WHO memperkirakan <b>1,08 juta orang</b> terkena TB di Indonesia pada 2024 (rentang 905 rb–1,23 jt) dengan <b>126 ribu kematian</b>. Indonesia memikul celah notifikasi terbesar di dunia—sekitar <b>10% dari celah global</b>.</p>
        <div class="callout-dark">
          TB dapat disembuhkan dengan pengobatan 6 bulan. Masalahnya, <b>obat hanya bekerja untuk orang yang ditemukan</b>. Setiap kasus yang luput terus memutus rantai produktivitas dan menularkan ke keluarga di sekitarnya.
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:7px;font-size:9.3px;color:{PAL['muted']};font-weight:600;">
          <span>Target SDGs: SDG 3.3 &amp; 3.8 (Kesehatan) · SDG 10.2 (Inklusi)</span>
          <span style="color:{PAL['teal']};font-family:'PlexMono',monospace;">WHO GTB 2000–2024</span>
        </div>
      </div>

      <div class="card">
        <div class="card-hdr crimson"><span>SKALA CELAH &amp; KETIMPANGAN PENEMUAN</span><span class="hdr-badge">WHO 2024 · BPS 2025</span></div>
        <div class="stat-strip">
          <div class="stat-row">
            <div class="stat-pill" style="background:{PAL['crimson']};">±241 rb</div>
            <div class="stat-desc"><b>Kasus Hilang per Tahun (2024):</b> Selisih estimasi 1,08 jt vs notifikasi 839 rb (rentang 66–391 rb); akumulasi <b>3,80 juta kasus</b> sejak 2015.</div>
          </div>
          <div class="stat-row">
            <div class="stat-pill" style="background:{PAL['navy']};">2 / 38</div>
            <div class="stat-desc"><b>Provinsi Capai Target 90%:</b> Hanya Jawa Barat (97%) &amp; Banten (112%) yang lolos di 2025; TC nasional 79% dan peringkat sangat menetap (<b>ρ = 0,95</b>).</div>
          </div>
          <div class="stat-row">
            <div class="stat-pill" style="background:{PAL['amber']};">±133 rb</div>
            <div class="stat-desc"><b>Tambahan Penemuan per Tahun:</b> Dibutuhkan agar Indonesia mencapai target 90% (basis WHO 2024; 213 rb pada basis estimasi Kemenkes 2022).</div>
          </div>
        </div>
        <div style="margin-top:8px;">{svg_cascade_3regions(508, 128, "light")}</div>
      </div>

      <div class="card">
        <div class="card-hdr teal"><span>4 TIPOLOGI PROVINSI &amp; TIGA CELAH LAPANGAN</span><span class="hdr-badge">K-MEANS k=4 · BPS 2025</span></div>
        <div style="display:flex;align-items:center;gap:14px;">
          {ring}
          <div style="flex:1;display:flex;flex-direction:column;gap:5px;font-size:10px;line-height:1.34;">
            <div><span class="dot" style="background:{PAL['crimson']};"></span><b>25 Prov — Penemuan Rendah, Obat Baik</b> (40,8% penduduk · termasuk 9 prov kaya-hilang · med TC 65%).</div>
            <div><span class="dot" style="background:{PAL['teal']};"></span><b>7 Prov — Penemuan Tinggi</b> (57,1% penduduk · Jawa–Bali · med TC 84%, tapi Jatim &amp; Jateng tinggi volume).</div>
            <div><span class="dot" style="background:{PAL['amber']};"></span><b>5 Prov — Terpencil–Miskin</b> (Tanah Papua non-Peg. · med TSR 75%, fokus retensi obat).</div>
            <div><span class="dot" style="background:{PAL['crimson_dk']};"></span><b>1 Prov — Dua Celah Ekstrem</b> (Papua Pegunungan · TC 41%, TSR 56% · hanya 23/100 sembuh).</div>
          </div>
        </div>
        <div class="donut-trio">
          <div class="donut-box">{d95}<div><div class="dt">Belum Target 90%</div><div class="ds">36/38 prov TC &lt; 90% (BPS 2025)</div></div></div>
          <div class="donut-box">{d70}<div><div class="dt">Hemat Tes TCM</div><div class="ds">Triase CAD sens 90% (simulasi)</div></div></div>
          <div class="donut-box">{d33}<div><div class="dt">Tak Tuntas Sembuh</div><div class="ds">67/100 sembuh (Papua Peg. 23)</div></div></div>
        </div>
      </div>
    </section>

    <!-- ROW 2: PEMBAHASAN 1 — SKALA 25 THN & PETA 38 PROVINSI -->
    <section class="row r2">
      <div class="card">
        <div class="card-hdr"><span>25 TAHUN CELAH NASIONAL &amp; DISPARITAS 38 PROVINSI</span><span class="hdr-badge">WHO 2000–2024 · BPS 2025</span></div>
        {who25}
        <div style="margin-top:4px;">{strip38}</div>
      </div>

      <div class="card">
        <div class="card-hdr teal"><span>PETA PORSI KASUS HILANG 38 PROVINSI &amp; KLASTER LISA JAWA</span><span class="hdr-badge">MORAN'S I = 0,14 (p=0,044)</span></div>
        {indo_map}
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:6px;">
          {conc}
          <div style="flex:1;background:#F4F8FA;border-radius:9px;padding:7px 10px;border:1px solid {PAL['border']};font-size:9.6px;line-height:1.36;">
            <b>Jawa vs Luar Jawa:</b> Rata-rata tertimbang TC Jawa <b>88,5%</b> vs Luar Jawa lain <b>68,0%</b> &amp; Tanah Papua <b>65,1%</b>. Klaster LISA penemuan tinggi terkumpul di Jawa (lolos koreksi FDR).
          </div>
        </div>
      </div>
    </section>

    <!-- ROW 3: PEMBAHASAN 2 — PARADOKS, MONTE CARLO, KLASTER & MINI-KASUS -->
    <section class="row r3">
      <div class="card">
        <div class="card-hdr crimson"><span>PLOT TWIST: KASUS HILANG TAK IKUTI KEMISKINAN &amp; UJI PENYEBUT MONTE CARLO</span><span class="hdr-badge">38 PROV · 20.000 SKENARIO</span></div>
        <div style="display:grid;grid-template-columns:390px 1fr;gap:10px;align-items:center;">
          <div>{scat}</div>
          <div>{mc6}</div>
        </div>
        <p class="p-muted" style="margin-top:4px;"><b>Kejujuran statistik:</b> Korelasi TC dengan kemiskinan (<b>ρ = −0,11</b>) dan IPM (<b>ρ = −0,03</b>) nyaris nol—9 provinsi ber-IPM tinggi justru di bawah median penemuan. Pada uji 20.000 skenario realokasi penyebut 2022, <b>Jawa Timur &amp; Jawa Tengah</b> konsisten Top-5 (P ≥ 99%), sedangkan Sumatera Utara berayun antara peringkat 2–19.</p>
      </div>

      <div class="card">
        <table class="tbl-mini">
          <thead><tr><th>Tipologi K-Means (38 Prov · ARI 0,71)</th><th>Prov</th><th>Pdk</th><th>Med TC</th><th>TSR</th><th>Sembuh/100</th></tr></thead>
          <tbody>
            <tr><td><span class="dot" style="background:{PAL['crimson']};"></span><b>K1: Penemuan Rendah, Obat Baik</b></td><td>25</td><td>40,8%</td><td><b>65%</b></td><td>84%</td><td>56</td></tr>
            <tr><td><span class="dot" style="background:{PAL['teal']};"></span><b>K2: Penemuan Tinggi (Jawa–Bali)</b></td><td>7</td><td>57,1%</td><td><b>84%</b></td><td>86%</td><td>68</td></tr>
            <tr><td><span class="dot" style="background:{PAL['amber']};"></span><b>K3: Terpencil–Miskin (Papua)</b></td><td>5</td><td>1,5%</td><td><b>81%</b></td><td>75%</td><td>55</td></tr>
            <tr><td><span class="dot" style="background:{PAL['crimson_dk']};"></span><b>K4: Dua Celah Ekstrem (Papua Peg.)</b></td><td>1</td><td>0,5%</td><td><b>41%</b></td><td>56%</td><td><b>23</b></td></tr>
          </tbody>
        </table>
        <div class="mini-cases">
          <div class="case-box c1">
            <h5 style="color:{PAL['crimson']};">KASUS 1 · KEPULAUAN RIAU (KAYA-HILANG)</h5>
            IPM <b>80,5</b> &amp; kemiskinan hanya 4,4%, namun penemuan TB baru <b>50%</b> (TSR 82%). Bukti celah ada pada pencarian pasif—bukan kemiskinan.
          </div>
          <div class="case-box c2">
            <h5 style="color:{PAL['navy']};">KASUS 2 · PAPUA PEGUNUNGAN (DUA CELAH)</h5>
            TC <b>41%</b> &amp; TSR <b>56%</b>: hanya <b>23 dari 100</b> kasus estimasi yang sembuh. Wajib paket ganda rontgen portabel + pendampingan obat (PMO).
          </div>
        </div>
        <div class="legal-bar">
          <div class="legal-tag">JANGKAR HUKUM</div>
          <div><i>“Perpres RI No. 67/2021 menetapkan target eliminasi TB 2030 &amp; penemuan 90%, sementara WHO merekomendasikan triase CAD (usia ≥15 thn)—saatnya diterjemahkan ke jadwal rontgen berbasis kawasan.”</i></div>
        </div>
      </div>
    </section>

    <!-- ROW 4: SOLUSI TEMU-TB & KESIMPULAN (40%) -->
    <section class="sol-card">
      <div class="sol-top">
        <div class="sol-brand">
          {svg_temutb_logo(46)}
          <div>
            <h2>TEMU-TB</h2>
            <span>Cari di Tempat yang Tepat, Baca dengan Cepat</span>
          </div>
        </div>
        <div class="feat-4">
          <div class="feat-pill"><h4>1. TEMU-Peta</h4><p>Peta 38 prov &amp; kab/kota + interval Monte Carlo &amp; <i>funnel plot</i> kawasan.</p></div>
          <div class="feat-pill f2"><h4>2. TEMU-Rute</h4><p>Optimasi jadwal rontgen keliling (+139% / median 2,36× pada simulasi Jateng).</p></div>
          <div class="feat-pill f3"><h4>3. TEMU-Baca</h4><p>Triase rontgen AI (CAD) dengan ambang geser sesuai kapasitas TCM harian.</p></div>
          <div class="feat-pill f4"><h4>4. TEMU-Lacak</h4><p>Pelacakan berantai abnormal → TCM → mulai obat agar tak putus di tengah jalan.</p></div>
        </div>
      </div>

      <div class="sol-mid">
        <div>{corridor}</div>
        <div>
          <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:11px;color:{PAL['navy']};margin-bottom:5px;letter-spacing:0.4px;">STUDI KASUS JATENG &amp; ALUR T.E.M.U.</div>
          <div class="temu-list">
            <div class="t-item"><div class="t-let" style="background:{PAL['crimson']};">T</div><div class="t-txt"><b>Telusuri:</b> Petakan celah resmi BPS/Kemenkes &amp; uji ketahanan penyebut Monte Carlo 20.000 skenario.</div></div>
            <div class="t-item"><div class="t-let" style="background:{PAL['amber']};">E</div><div class="t-txt"><b>Evaluasi Kawasan:</b> Kab. Klaten hanya <b>30%</b> (outlier funnel 99,8%); 6 kota &gt;100% karena lokasi faskes—namun gabungan <b>Solo Raya tetap 70%</b>.</div></div>
            <div class="t-item"><div class="t-let" style="background:{PAL['teal']};">M</div><div class="t-txt"><b>Mobilisasi &amp; CAD:</b> 4 unit rontgen optimal menemukan <b>1.198 vs 502 kasus</b> (+139%, simulasi); triase CAD hemat <b>3–4× tes TCM</b> per kasus.</div></div>
            <div class="t-item"><div class="t-let" style="background:{PAL['navy']};">U</div><div class="t-txt"><b>Ukur &amp; Kalibrasi:</b> Pantau rujukan abnormal hingga sembuh (PMO), validasi CAD lokal (mis. TBScreen.AI UGM), &amp; perbarui peta bulanan.</div></div>
          </div>
          <div class="swot-mini">
            <div class="sw s"><b style="color:{PAL['teal']};">STRENGTHS</b>Rekomendasi WHO CAD; statistik jujur ketidakpastian; tanpa butuh HP pasien.</div>
            <div class="sw w"><b style="color:{PAL['amber']};">WEAKNESSES</b>Penyebut daerah rapuh (TC &gt;100%); uji rute baru 1 provinsi (Jateng).</div>
            <div class="sw o"><b style="color:{PAL['navy']};">OPPORTUNITIES</b>Sinergi program CKG, rontgen portabel Kemenkes, &amp; riset TBScreen.AI UGM.</div>
            <div class="sw t"><b style="color:{PAL['crimson']};">THREATS</b>Stigma skrining, kemacetan kartrid TCM/obat, &amp; risiko overdiagnosis non-lab.</div>
          </div>
        </div>
        <div style="display:flex;justify-content:center;">{phone}</div>
      </div>

      <div class="sol-bot">
        <div class="box-bot">
          <h4>PROYEKSI MANFAAT &amp; MITIGASI</h4>
          <ul>
            <li><b>+2,4× kasus/hari (simulasi Jateng):</b> rentang 500 skenario 1,9–2,7×; kalibrasi lewat <i>pilot</i> kawasan.</li>
            <li><b>Hemat 3–4× tes TCM (simulasi CAD):</b> wajib validasi klinis lokal sebelum klaim akurasi di Indonesia.</li>
            <li><b>Tahan bias batas kota:</b> baca kinerja per kawasan layanan (Solo Raya) bukan kab/kota terpisah.</li>
            <li><b>Inklusif tanpa HP warga:</b> Papua Pegunungan (TSR 56%) wajib dipasangkan dengan PMO &amp; logistik obat.</li>
          </ul>
        </div>
        <div class="box-bot b2">
          <h4>SINERGI 4 STAKEHOLDER</h4>
          <ul>
            <li><b>Kemenkes (P2P) &amp; Dinkes:</b> Pemilik dasbor TEMU-TB, data SITB, &amp; penjadwalan mobil rontgen kawasan.</li>
            <li><b>Puskesmas &amp; Kader TB:</b> Mobilisasi kontak serumah, lansia, penyandang DM, &amp; pengantaran ke TCM.</li>
            <li><b>BPJS Kesehatan &amp; CKG:</b> Integrasi skrining rontgen bertriase CAD ke Cek Kesehatan Gratis nasional.</li>
            <li><b>Kampus &amp; Pengembang CAD (UGM):</b> Validasi prospektif CAD pada populasi lokal &amp; kalibrasi ambang.</li>
          </ul>
        </div>
        <div class="concl-box">
          <h4>KESIMPULAN</h4>
          <p>Meski penemuan TB mencetak rekor, <b>±241 ribu orang/tahun masih tak terhitung</b>—bukan karena kemiskinan, melainkan pencarian yang belum terarah. <b>TEMU-TB</b> mengubah peta ketidakpastian menjadi jadwal nyata: kirim rontgen ke kawasan prioritas, percepat triase dengan AI, dan kawal hingga tuntas obat. Setiap kasus ditemukan adalah satu rantai penularan yang diputus.</p>
        </div>
        <div class="qr-card">
          <div class="qt">SUMBER DATA &amp; AUDIT</div>
          {qr}
          <div class="qs">Scan untuk Notebook, JSON &amp; Register Klaim Lengkap</div>
        </div>
      </div>
    </section>
  </main>

  {footer}
</div>
</body>
</html>'''


def build_poster_02(d: TBData) -> str:
    """Poster 02: Editorial Ribbon Storytelling + Framed Cards + 3-Screen Showcase & Vertical T.E.M.U."""
    qr = svg_qr_code("https://anavafest.com/kis21-temu-tb-data-notebook", size=104, fg=PAL["navy"], bg="#FFFFFF")
    logo = svg_temutb_logo(48)
    sdgs = svg_sdg_badges_tb(42, gap=5)
    footer = svg_anava21_footer_tb(1754, 68, team_code="KIS21-TEMUTB")

    who25 = svg_who_25yr_gap(d, 505, 196, "light", "p2_w")
    strip38 = svg_tc_38prov_strip(d, 505, 162, "light")
    indo_map = svg_indonesia_tb_map(d, 670, 240, "light", True, "p2_m")
    ring = svg_cluster_ring(128)
    conc = svg_concentration_theil_bars(430, 68, "light")
    scat = svg_paradox_scatter(d, 410, 212, "light")
    mc6 = svg_montecarlo_top6(d, 384, 168, "light")
    casc = svg_cascade_3regions(384, 146, "light")
    opt = svg_jateng_optimization(398, 148, "light")
    cad = svg_cad_efficiency(398, 148, "light")

    d95 = svg_donut(94.7, PAL["crimson"], 92, "95%", "< Target", "#F5DCE0", PAL["navy"], 10)
    d70 = svg_donut(69.6, PAL["teal"], 92, "70%", "Hemat TCM", "#D6EFEE", PAL["navy"], 10)
    d33 = svg_donut(32.9, PAL["amber"], 92, "33%", "Tak Tuntas", "#FBEBD6", PAL["navy"], 10)

    ph_l = svg_phone_mockup_tb("peta", 152, 286)
    ph_c = svg_phone_mockup_tb("rute", 182, 342)
    ph_r = svg_phone_mockup_tb("baca", 152, 286)

    return f'''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"/>
<title>TEMU-TB — Poster 02 (Editorial Ribbon Storytelling)</title>
<style>
{font_face_css()}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
html, body {{
  width: 1754px; height: 2480px; overflow: hidden;
  background: #FAF6F4;
  font-family: 'Poppins', sans-serif;
  color: {PAL['navy']};
  -webkit-font-smoothing: antialiased;
}}
.page {{
  width: 1754px; height: 2480px;
  display: flex; flex-direction: column;
  background: linear-gradient(180deg, #FDF9F7 0%, #F5F9FA 52%, #FAF6F4 100%);
}}
.top-hdr {{
  padding: 18px 34px 12px; background: #FFFFFF; border-bottom: 1.5px solid {PAL['border']};
}}
.meta-pill {{
  display: inline-flex; align-items: center; gap: 10px;
  background: {PAL['navy']}; color: {PAL['ice']};
  border-radius: 999px; padding: 5px 18px;
  font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 11px; letter-spacing: 0.7px;
}}
.hdr-title {{
  text-align: center; margin-top: 8px;
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 42px; line-height: 1.06;
  color: {PAL['teal']};
}}
.hdr-title span {{ color: {PAL['crimson']}; }}
.hdr-sub {{ text-align: center; font-size: 14.5px; font-weight: 600; color: {PAL['navy']}; margin-top: 4px; }}
.prelude-bar {{
  margin-top: 10px; background: {PAL['navy']}; color: #EFFAFB;
  border-radius: 12px; padding: 9px 18px; display: flex; align-items: center; gap: 14px;
  font-size: 12px; line-height: 1.42;
}}
.prelude-bar b {{ color: #FFD7A3; }}

.ribbon {{
  margin: 0 26px; background: {PAL['teal']}; color: #fff; text-align: center;
  padding: 7px 18px; border-radius: 9px;
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 13.5px; letter-spacing: 0.6px;
  box-shadow: 0 3px 10px rgba(11,37,56,0.10);
}}
.ribbon.r-crim {{ background: linear-gradient(90deg, {PAL['crimson_dk']}, {PAL['crimson']}, {PAL['crimson_dk']}); }}
.ribbon.r-navy {{ background: linear-gradient(90deg, {PAL['navy']}, {PAL['teal']}, {PAL['navy']}); }}

.sec-body {{ padding: 10px 26px 10px; }}
.grid-3 {{ display: grid; grid-template-columns: 515px 555px 1fr; gap: 13px; }}
.grid-2a {{ display: grid; grid-template-columns: 820px 1fr; gap: 13px; }}
.grid-2b {{ display: grid; grid-template-columns: 790px 1fr; gap: 13px; margin-top: 11px; }}
.grid-sol {{ display: grid; grid-template-columns: 515px 655px 1fr; gap: 13px; }}

.fcard {{
  background: #FFFFFF; border-radius: 14px; border: 1.8px solid {PAL['border']};
  padding: 12px 15px; position: relative; box-shadow: 0 3px 10px rgba(11,37,56,0.05);
}}
.fcard.fc-crim {{ border-color: #E7B9C0; }}
.fcard.fc-teal {{ border-color: #B4DCDD; }}
.cap-pill {{
  display: inline-block; background: #FFFFFF; border: 1.6px solid {PAL['teal']}; color: {PAL['teal']};
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 11px;
  padding: 3px 14px; border-radius: 999px; margin-bottom: 8px;
}}
.cap-pill.cp-c {{ border-color: {PAL['crimson']}; color: {PAL['crimson']}; }}
.cap-pill.cp-n {{ border-color: {PAL['navy']}; color: {PAL['navy']}; }}

.kpi-duo {{ display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 8px 0; }}
.kpi-box {{ background: #FDF3F4; border: 1px solid #EFC5CC; border-radius: 9px; padding: 7px 10px; }}
.kpi-box .kv {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 20px; color: {PAL['crimson']}; }}
.kpi-box .kl {{ font-size: 9.2px; color: {PAL['navy']}; line-height: 1.28; }}
.kpi-box.kb2 {{ background: #EEF8F8; border-color: #BCE0E2; }}
.kpi-box.kb2 .kv {{ color: {PAL['teal']}; }}

.p-txt {{ font-size: 10.7px; line-height: 1.42; }}
.p-sm {{ font-size: 9.6px; line-height: 1.36; color: {PAL['muted']}; }}
.dark-note {{
  background: {PAL['navy']}; color: #fff; border-radius: 9px; padding: 8px 12px;
  font-size: 10.2px; line-height: 1.38; margin-top: 7px;
}}
.dark-note b {{ color: #FFD7A3; }}

.don-row {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; text-align: center; margin: 6px 0 8px; }}
.don-col h5 {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10.2px; color: {PAL['navy']}; margin-top: 4px; }}
.don-col p {{ font-size: 9px; color: {PAL['muted']}; line-height: 1.3; margin-top: 2px; }}

.mini-case-stack {{ display: flex; flex-direction: column; gap: 8px; }}
.mc-card {{ border-radius: 10px; padding: 8px 11px; font-size: 9.8px; line-height: 1.35; }}
.mc-card.m1 {{ background: #FDF2F4; border: 1.2px solid #EBC0C7; border-left: 4.5px solid {PAL['crimson']}; }}
.mc-card.m2 {{ background: #EEF8F8; border: 1.2px solid #B9DCDF; border-left: 4.5px solid {PAL['navy']}; }}
.mc-card h5 {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10.2px; margin-bottom: 2px; }}

.feat-grid {{ display: grid; grid-template-columns: 1fr 1fr; gap: 9px; margin-top: 6px; }}
.fg-box {{ border-radius: 11px; padding: 10px 12px; color: #fff; }}
.fg-box h4 {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 12px; margin-bottom: 3px; }}
.fg-box p {{ font-size: 9.7px; line-height: 1.35; color: #F0FAFB; }}
.fg1 {{ background: {PAL['crimson']}; }}
.fg2 {{ background: {PAL['teal']}; }}
.fg3 {{ background: {PAL['navy']}; }}
.fg4 {{ background: {PAL['amber']}; }}

.eco-2 {{ display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 12px; }}
.eco-box {{ background: #F4F9FA; border: 1.2px solid {PAL['border']}; border-radius: 10px; padding: 11px 12px; font-size: 9.8px; line-height: 1.44; }}
.eco-box h5 {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10.2px; color: {PAL['teal']}; margin-bottom: 4px; }}
.eco-box.eb2 h5 {{ color: {PAL['crimson']}; }}

.swot-strip {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; margin-top: 10px; }}
.sw-p {{ border-radius: 9px; padding: 8px 9px; font-size: 9.0px; line-height: 1.34; }}
.sw-p b {{ display: block; font-family: 'Montserrat', sans-serif; font-size: 8.8px; margin-bottom: 1px; }}

.acro-list {{ display: flex; flex-direction: column; gap: 11px; margin-top: 8px; }}
.acro-row {{ display: flex; align-items: flex-start; gap: 10px; background: #F6FAFA; border: 1.2px solid {PAL['border']}; border-radius: 11px; padding: 10px 12px; }}
.acro-badge {{
  width: 36px; height: 36px; border-radius: 9px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 17px; color: #fff;
}}
.acro-body h5 {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 11.2px; color: {PAL['navy']}; }}
.acro-body p {{ font-size: 9.8px; color: {PAL['muted']}; line-height: 1.38; margin-top: 2px; }}

.phone-stage {{
  display: flex; align-items: flex-end; justify-content: center; gap: -10px; margin: 6px 0;
}}
.phone-side {{ transform: scale(0.94); margin: 0 -10px 8px; opacity: 0.96; }}
.phone-main {{ z-index: 2; }}
.concl-bar {{
  background: {PAL['navy']}; color: #fff; border-radius: 11px; padding: 9px 12px;
  font-size: 9.6px; line-height: 1.36; margin-top: 6px;
}}
.concl-bar b {{ color: #FFD7A3; }}
</style>
</head>
<body>
<div class="page">
  <header class="top-hdr">
    <div style="text-align:center;">
      <span class="meta-pill">{svg_temutb_logo(22)} KIS ANAVA #21 · FMIPA UGM · SUBTEMA SOCIAL INEQUALITY · KIS21-TEMUTB</span>
    </div>
    <div class="hdr-title">TEMU-TB: <span>YANG TAK TERHITUNG</span></div>
    <div class="hdr-sub">Memetakan Ratusan Ribu Kasus TB yang Hilang, Mengirim Rontgen ke Tempat yang Tepat</div>
    <div class="prelude-bar">
      {sdgs}
      <div>Tahun 2024, Indonesia menemukan <b>839.018 penderita TB</b>—rekor tertinggi sepanjang 25 tahun catatan WHO. Namun <b>±241 ribu orang per tahun</b> tetap tak tercatat dan terus menularkan di sekitarnya. Peta 38 provinsi BPS 2025, uji Monte Carlo 20.000 skenario, dan simulasi 35 kab/kota Jawa Tengah membongkar celah sunyi ini.</div>
    </div>
  </header>

  <div style="margin-top:10px;" class="ribbon">DI BALIK REKOR PENEMUAN TB TERBESAR SEJAK 2000, RATUSAN RIBU PENDERITA MASIH TAK TERCATAT</div>
  <section class="sec-body">
    <div class="grid-3">
      <div class="fcard fc-crim">
        <div class="cap-pill cp-c">TAHUKAH KAMU? 345 JIWA MENINGGAL TIAP HARI</div>
        <p class="p-txt">WHO memperkirakan <b>1,08 juta orang</b> di Indonesia terkena TB pada 2024 (rentang 905 rb–1,23 jt) dan <b>126 ribu meninggal</b>—setara <b>±345 orang per hari</b>. Indonesia memikul <b>10% celah notifikasi global</b>.</p>
        <div class="kpi-duo">
          <div class="kpi-box"><div class="kv">±241 rb</div><div class="kl">Kasus hilang pada 2024 (rentang 66–391 rb)</div></div>
          <div class="kpi-box kb2"><div class="kv">3,80 jt</div><div class="kl">Akumulasi kasus tak tercatat (2015–2024)</div></div>
        </div>
        <div class="dark-note">
          <b>Obat 6 bulan menyembuhkan TB—tetapi hanya bagi mereka yang ditemukan.</b> Untuk menembus target penemuan 90%, Indonesia masih butuh <b>±133 ribu penemuan tambahan/tahun</b> (basis WHO 2024).
        </div>
      </div>
      <div class="fcard">
        <div class="cap-pill">25 TAHUN CELAH ESTIMASI VS NOTIFIKASI (WHO)</div>
        {who25}
      </div>
      <div class="fcard">
        <div class="cap-pill cp-n">HANYA 2 DARI 38 PROVINSI LOLOS TARGET 90% (BPS 2025)</div>
        {strip38}
        <p class="p-sm" style="margin-top:3px;">Nasional bertahan di <b>79%</b> (2024 &amp; 2025); peringkat menetap (<b>ρ = 0,95</b>; 7 dari 10 terbawah tetap sama).</p>
      </div>
    </div>
  </section>

  <div class="ribbon r-crim">DI MANA KASUS HILANG MENUMPUK, DAN MENGAPA BUKAN DI TEMPAT YANG KITA DUGA?</div>
  <section class="sec-body">
    <div class="grid-2a">
      <div class="fcard fc-crim">
        <div class="cap-pill cp-c">1. PLOT TWIST: KASUS HILANG TAK IKUTI KEMISKINAN &amp; UJI PENYEBUT</div>
        <div style="display:grid;grid-template-columns:415px 1fr;gap:10px;align-items:center;">
          <div>{scat}</div>
          <div>
            {mc6}
            <p class="p-sm" style="margin-top:4px;"><b>Catatan jujur:</b> Dengan estimasi Kemenkes 2022, Sumut nomor 1 (31,7 rb). Namun pada 20.000 skenario realokasi, <b>Jatim &amp; Jateng konsisten Top-5 (P ≥ 99%)</b>, sedangkan Sumut berayun ke peringkat 2–19.</p>
          </div>
        </div>
      </div>
      <div class="fcard fc-teal">
        <div class="cap-pill">2. PETA PORSI HILANG 38 PROVINSI, 4 KLASTER &amp; KETIMPANGAN THEIL</div>
        <div style="display:grid;grid-template-columns:1fr 142px;gap:8px;align-items:center;">
          {indo_map}
          <div style="text-align:center;">
            {ring}
            <div style="text-align:left;font-size:8.6px;line-height:1.35;margin-top:4px;">
              <div><b style="color:{PAL['crimson']};">■ K1 (25):</b> Rendah-Baik</div>
              <div><b style="color:{PAL['teal']};">■ K2 (7):</b> Jawa–Bali</div>
              <div><b style="color:{PAL['amber']};">■ K3 (5):</b> Terpencil</div>
              <div><b style="color:{PAL['crimson_dk']};">■ K4 (1):</b> Dua Celah</div>
            </div>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:5px;">
          {conc}
          <div class="p-sm" style="flex:1;"><b>Moran's I = 0,14 (p=0,044):</b> Jawa (TC 88,5%) membentuk klaster penemuan tinggi (LISA FDR), kontras dengan Luar Jawa lain (68,0%) &amp; Tanah Papua (65,1%).</div>
        </div>
      </div>
    </div>

    <div class="grid-2b">
      <div class="fcard">
        <div class="cap-pill cp-c">3. TIGA CELAH LAPANGAN &amp; DUA CELAH BERBEDA (TC ≠ TSR)</div>
        <div class="don-row">
          <div class="don-col">{d95}<h5>95% Belum Target</h5><p>36/38 prov TC &lt; 90%, termasuk 9 prov kaya-hilang.</p></div>
          <div class="don-col">{d70}<h5>70% Hemat Tes TCM</h5><p>Triase CAD sens 90% (simulasi prev. 1%; 3–4×/kasus).</p></div>
          <div class="don-col">{d33}<h5>33% Tak Tuntas</h5><p>Nasional 67/100 sembuh; Papua Peg. hanya 23/100.</p></div>
        </div>
        <div style="display:grid;grid-template-columns:390px 1fr;gap:10px;align-items:center;">
          {casc}
          <div class="dark-note" style="margin-top:0;">
            <b>JANGKAR HUKUM &amp; GLOBAL:</b> Perpres RI No. 67/2021 menetapkan target eliminasi TB 2030 &amp; penemuan 90%; pedoman skrining WHO merekomendasikan triase rontgen AI (CAD) bagi usia ≥15 tahun.
          </div>
        </div>
      </div>
      <div class="fcard">
        <div class="cap-pill cp-n">4. SIMULASI JATENG, TRIASE CAD &amp; DUA MINI-KASUS NYATA</div>
        <div style="display:grid;grid-template-columns:404px 1fr;gap:11px;align-items:start;">
          <div>
            {opt}
            <div style="margin-top:4px;">{cad}</div>
          </div>
          <div class="mini-case-stack">
            <div class="mc-card m1">
              <h5 style="color:{PAL['crimson']};">KASUS 1: KEPULAUAN RIAU (KAYA TAPI HILANG)</h5>
              IPM <b>80,5</b> &amp; kemiskinan 4,4%, namun penemuan TB hanya <b>50%</b> (TSR 82%; 41/100 sembuh). Bukti masalah utama adalah deteksi pasif—sasaran ideal <b>TEMU-Rute &amp; CAD</b>.
            </div>
            <div class="mc-card m2">
              <h5 style="color:{PAL['navy']};">KASUS 2: PAPUA PEGUNUNGAN (DUA CELAH EKSTREM)</h5>
              Satu-satunya provinsi dengan dua celah sekaligus: TC <b>41%</b> &amp; TSR <b>56%</b> (hanya <b>23/100</b> sembuh). Butuh rontgen portabel tanpa HP pasien + pendampingan obat <b>TEMU-Lacak</b>.
            </div>
            <div class="p-sm" style="background:#F4F8FA;padding:7px 9px;border-radius:8px;border:1px solid {PAL['border']};">
              <b>Catatan Kawasan Solo Raya:</b> Kab. Klaten <b>30%</b> (outlier funnel 99,8%) &amp; 6 kota Jateng &gt;100% karena lokasi faskes; gabungan Solo Raya tetap <b>70%</b>. Jadwal rontgen wajib ditetapkan per kawasan layanan.
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div class="ribbon r-navy">LANTAS, BAGAIMANA KITA MENEMUKAN MEREKA YANG TAK TERHITUNG? KENALKAN TEMU-TB!</div>
  <section class="sec-body" style="flex:1;">
    <div class="grid-sol" style="height:100%;">
      <!-- Left: Brand + 3-Screen Showcase + Conclusion -->
      <div class="fcard fc-teal" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:5px;">
            {logo}
            <div>
              <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:20px;color:{PAL['navy']};line-height:1;">TEMU-TB</div>
              <div style="font-size:10px;font-weight:700;color:{PAL['teal']};">Cari di Tempat yang Tepat · Baca dengan Cepat</div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:6px;">
            <div style="background:#EEF8F8;border-radius:8px;padding:5px;text-align:center;"><div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:15px;color:{PAL['teal']};">2,36×</div><div style="font-size:8.2px;color:{PAL['muted']};">Median Kasus Jateng (Sim.)</div></div>
            <div style="background:#FDF2F4;border-radius:8px;padding:5px;text-align:center;"><div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:15px;color:{PAL['crimson']};">3–4×</div><div style="font-size:8.2px;color:{PAL['muted']};">Hemat Tes TCM / Kasus</div></div>
            <div style="background:#FEF7EC;border-radius:8px;padding:5px;text-align:center;"><div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:15px;color:{PAL['amber']};">0 HP</div><div style="font-size:8.2px;color:{PAL['muted']};">Pasien Tak Butuh Gawai</div></div>
          </div>
        </div>
        <div class="phone-stage">
          <div class="phone-side">{ph_l}</div>
          <div class="phone-main">{ph_c}</div>
          <div class="phone-side">{ph_r}</div>
        </div>
        <div class="concl-bar">
          <b>KESIMPULAN:</b> ±241 ribu kasus TB hilang per tahun bukan karena kemiskinan, melainkan pencarian yang belum terarah. <b>TEMU-TB</b> mengubah peta ketidakpastian menjadi jadwal mobil rontgen, triase AI, dan rujukan TCM hingga tuntas obat.
        </div>
      </div>

      <!-- Center: 4 Features + Ecosystem + SWOT -->
      <div class="fcard" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div class="cap-pill">EMPAT FITUR UNGGULAN &amp; EKOSISTEM IMPLEMENTASI</div>
          <div class="feat-grid">
            <div class="fg-box fg1"><h4>1. TEMU-Peta</h4><p>Peta porsi kasus hilang 38 prov &amp; kab/kota disertai interval Monte Carlo 20.000 skenario dan <i>funnel plot</i> untuk menyaring variasi acak.</p></div>
            <div class="fg-box fg2"><h4>2. TEMU-Rute</h4><p>Optimasi alokasi jadwal mobil rontgen keliling per kawasan (<i>greedy</i> optimal pada hasil menurun); simulasi Jateng +139% kasus.</p></div>
            <div class="fg-box fg3"><h4>3. TEMU-Baca</h4><p>Triase rontgen dada berbantuan AI (CAD) rekomendasi WHO usia ≥15 thn; ambang skor digeser harian sesuai kapasitas kartrid TCM.</p></div>
            <div class="fg-box fg4"><h4>4. TEMU-Lacak</h4><p>Pantauan berantai dari hasil abnormal → konfirmasi TCM → mulai obat → sembuh, menutup kebocoran di wilayah celah ganda.</p></div>
          </div>
          <div class="eco-2">
            <div class="eco-box">
              <h5>SINERGI 4 STAKEHOLDER</h5>
              • <b>Kemenkes (P2P) &amp; Dinkes:</b> Pemilik dasbor, data SITB, &amp; penjadwalan mobil rontgen kawasan.<br/>
              • <b>Puskesmas &amp; Kader TB:</b> Daftar kontak serumah, DM, lansia, &amp; pengantaran ke TCM.<br/>
              • <b>BPJS &amp; Program CKG:</b> Integrasi rontgen CAD ke Cek Kesehatan Gratis nasional.<br/>
              • <b>Kampus (TBScreen.AI UGM):</b> Validasi klinis CAD Indonesia &amp; kalibrasi ambang.
            </div>
            <div class="eco-box eb2">
              <h5>MITIGASI RISIKO LAPANGAN</h5>
              • <b>Asumsi simulasi:</b> Sajikan rentang 500 skenario (1,9–2,7×); kalibrasi saat <i>pilot</i>.<br/>
              • <b>Akurasi CAD lokal:</b> Wajib validasi Indonesia (TBScreen.AI/CAD4TB) sebelum klaim klinis.<br/>
              • <b>Bias kota &gt;100%:</b> Baca kinerja per kawasan layanan (Solo Raya), bukan batas tunggal.<br/>
              • <b>Celah ganda Papua Peg.:</b> Gabungkan rontgen portabel dengan PMO &amp; logistik obat.
            </div>
          </div>
        </div>
        <div class="swot-strip">
          <div class="sw-p" style="background:#EBF7F7;"><b style="color:{PAL['teal']};">S · Strengths</b>Rekomendasi WHO CAD; statistik jujur; tanpa butuh HP warga.</div>
          <div class="sw-p" style="background:#FEF7EC;"><b style="color:{PAL['amber']};">W · Weaknesses</b>Penyebut daerah rapuh; demo rute baru di Jateng.</div>
          <div class="sw-p" style="background:#EEF4FA;"><b style="color:{PAL['navy']};">O · Opportunities</b>Sinergi CKG, rontgen portabel, &amp; CAD UGM.</div>
          <div class="sw-p" style="background:#FDF2F4;"><b style="color:{PAL['crimson']};">T · Threats</b>Stigma TB, antrean TCM/obat, &amp; overdiagnosis non-lab.</div>
        </div>
      </div>

      <!-- Right: Vertical T.E.M.U. Acrostic + QR -->
      <div class="fcard fc-crim" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div class="cap-pill cp-n">ALUR &amp; NILAI UNIK: T · E · M · U</div>
          <div class="acro-list">
            <div class="acro-row">
              <div class="acro-badge" style="background:{PAL['crimson']};">T</div>
              <div class="acro-body"><h5>Telusuri Porsi Hilang</h5><p>Petakan celah resmi BPS/Kemenkes &amp; uji ketahanan penyebut Monte Carlo 20.000 skenario.</p></div>
            </div>
            <div class="acro-row">
              <div class="acro-badge" style="background:{PAL['amber']};">E</div>
              <div class="acro-body"><h5>Evaluasi Kawasan Layanan</h5><p>Saring efek lintas kota (TC &gt;100%) lewat <i>funnel plot</i> &amp; agregasi kawasan seperti Solo Raya (70%).</p></div>
            </div>
            <div class="acro-row">
              <div class="acro-badge" style="background:{PAL['teal']};">M</div>
              <div class="acro-body"><h5>Mobilisasi Rontgen &amp; Triase CAD</h5><p>Kirim mobil rontgen ke lokasi hasil tertinggi/hari, sasar kontak serumah &amp; DM, baca cepat dengan CAD.</p></div>
            </div>
            <div class="acro-row">
              <div class="acro-badge" style="background:{PAL['navy']};">U</div>
              <div class="acro-body"><h5>Ukur Hingga Tuntas Obat</h5><p>Lacak setiap hasil abnormal menuju TCM dan kesembuhan (TSR), lalu kalibrasi peta bulanan.</p></div>
            </div>
          </div>
          <div style="margin-top:11px;background:#EEF8F8;border:1.2px solid #B8DCDF;border-radius:10px;padding:9px 11px;font-size:9.3px;line-height:1.38;">
            <b style="color:{PAL['teal']};display:block;font-family:'Montserrat',sans-serif;margin-bottom:2px;">DISIPLIN KLAIM &amp; VALIDASI</b>
            Peta utama memakai porsi resmi BPS 2025; optimasi rute Jateng (+139%) &amp; hemat TCM (3–4×) bersifat simulasi ilustratif dan tidak mengklaim akurasi CAD luar negeri sebagai kinerja klinis Indonesia.
          </div>
        </div>
        <div style="background:{PAL['navy']};border-radius:12px;padding:11px 13px;display:flex;align-items:center;gap:12px;color:#fff;">
          {qr}
          <div>
            <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:11px;color:{PAL['ice']};">SUMBER DATA &amp; AUDIT KLAIM</div>
            <div style="font-size:9.3px;line-height:1.38;color:#D8EEF2;margin-top:3px;">Pindai QR untuk mengakses Notebook `03_TB`, tabel Register Klaim lengkap (`DATA RESMI` / `SIMULASI`), &amp; bundel JSON prototipe TEMU-TB.</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  {footer}
</div>
</body>
</html>'''


def main():
    d = TBData()
    for name, fn in [
        ("01_TEMU_TB_Clinical_Panoramic_Architectural", build_poster_01),
        ("02_TEMU_TB_Editorial_Ribbon_Storytelling", build_poster_02),
    ]:
        html_path = OUT_DIR / f"{name}.html"
        png_path = OUT_DIR / f"{name}.png"
        html_path.write_text(fn(d), encoding="utf-8")
        sz, dims = render_html_to_a3_png(html_path, png_path)
        print(f"[OK] {png_path.name}: {dims[0]}x{dims[1]} px, {sz/1024/1024:.2f} MB")


if __name__ == "__main__":
    main()
