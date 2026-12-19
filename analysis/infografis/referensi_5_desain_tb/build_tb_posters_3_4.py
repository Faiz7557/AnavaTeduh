"""
Build & render TEMU-TB Infographic Posters 03 & 04 (A3 Portrait, 3508x4960 px @ 300 DPI):
  - Poster 03: High-Contrast Clinical Magazine (Deep Navy Header + Numbered 01-12 + Full-Bleed Dark X-Ray Band + Cyclic T.E.M.U. Flow)
  - Poster 04: Dual-Tone Crimson-Gap vs Medical-Teal Systems Atlas (2 Mega-Frames + 3D Stepped Staircase + Strategy Matrix)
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
    svg_donut,
    svg_indonesia_tb_map,
    svg_jateng_optimization,
    svg_montecarlo_top6,
    svg_paradox_scatter,
    svg_phone_mockup_tb,
    svg_qr_code,
    svg_sdg_badges_tb,
    svg_tc_38prov_strip,
    svg_temutb_logo,
    svg_who_25yr_gap,
)


def build_poster_03(d: TBData) -> str:
    """Poster 03: High-Contrast Clinical Magazine (Dark Navy Header + Numbered 01-12 + Full-Bleed Dark Band)."""
    qr = svg_qr_code("https://anavafest.com/kis21-temu-tb-data-notebook", size=104, fg=PAL["navy"], bg="#FFFFFF")
    logo = svg_temutb_logo(46)
    sdgs = svg_sdg_badges_tb(42, gap=5)
    footer = svg_anava21_footer_tb(1754, 68, team_code="KIS21-TEMUTB")

    mc6 = svg_montecarlo_top6(d, 495, 174, "light")
    who25 = svg_who_25yr_gap(d, 540, 184, "light", "p3_w")
    strip38 = svg_tc_38prov_strip(d, 540, 140, "light")
    casc = svg_cascade_3regions(495, 142, "light")

    # Dark band luminous SVGs!
    indo_dark = svg_indonesia_tb_map(d, 645, 250, "dark", True, "p3_md")
    scat_dark = svg_paradox_scatter(d, 505, 232, "dark")
    d95 = svg_donut(94.7, PAL["rose"], 84, "95%", "< Target", "rgba(255,255,255,0.14)", "#FFFFFF", 9)
    d70 = svg_donut(69.6, PAL["cyan"], 84, "70%", "Hemat TCM", "rgba(255,255,255,0.14)", "#FFFFFF", 9)
    d33 = svg_donut(32.9, PAL["amber"], 84, "33%", "Tak Tuntas", "rgba(255,255,255,0.14)", "#FFFFFF", 9)

    opt = svg_jateng_optimization(505, 174, "light")
    cad = svg_cad_efficiency(505, 174, "light")
    phone = svg_phone_mockup_tb("rute", 214, 400)

    return f'''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"/>
<title>TEMU-TB — Poster 03 (High-Contrast Magazine DarkBand)</title>
<style>
{font_face_css()}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
html, body {{
  width: 1754px; height: 2480px; overflow: hidden;
  background: #F6F9FA;
  font-family: 'Poppins', sans-serif;
  color: {PAL['navy']};
  -webkit-font-smoothing: antialiased;
}}
.page {{ width: 1754px; height: 2480px; display: flex; flex-direction: column; }}

.mast {{
  background: linear-gradient(108deg, #071926 0%, {PAL['navy']} 58%, #0E5866 100%);
  color: #fff; padding: 20px 36px 18px; position: relative;
}}
.mast-top {{ display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }}
.mast-kicker {{
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(47,182,184,0.18); border: 1px solid rgba(184,236,234,0.4);
  color: {PAL['ice']}; padding: 5px 14px; border-radius: 999px;
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 11px; letter-spacing: 0.7px;
}}
.mast-grid {{ display: grid; grid-template-columns: 1fr 435px; gap: 20px; align-items: center; }}
.mast-title {{
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 46px; line-height: 1.04;
  letter-spacing: -0.5px; color: #FFFFFF;
}}
.mast-title span {{ color: {PAL['cyan']}; }}
.mast-sub {{ font-size: 15px; color: {PAL['ice']}; font-weight: 600; margin-top: 6px; }}
.mast-sdg-box {{
  background: rgba(255,255,255,0.08); border: 1px solid rgba(184,236,234,0.32);
  border-radius: 12px; padding: 10px 14px; display: flex; align-items: center; gap: 12px;
  font-size: 10.6px; line-height: 1.38; color: #E2F4F6;
}}

.sub-strip {{
  background: #FFFFFF; border-bottom: 1.5px solid {PAL['border']};
  padding: 10px 36px; display: flex; align-items: center; justify-content: space-between; gap: 18px;
}}
.sub-strip p {{ font-size: 12px; line-height: 1.38; color: {PAL['navy']}; }}
.sub-strip b {{ color: {PAL['crimson']}; }}
.stat-badge-dark {{
  background: {PAL['navy']}; color: {PAL['ice']}; font-family: 'PlexMono', monospace;
  font-weight: 600; font-size: 11px; padding: 7px 14px; border-radius: 999px; white-space: nowrap;
}}

.light-sec {{ padding: 18px 32px; background: #F7FAFB; }}
.top-3 {{ display: grid; grid-template-columns: 525px 575px 1fr; gap: 15px; }}
.num-card {{
  background: #FFFFFF; border: 1.4px solid {PAL['border']}; border-radius: 13px;
  padding: 13px 15px; box-shadow: 0 3px 10px rgba(11,37,56,0.05);
}}
.num-head {{ display: flex; align-items: center; gap: 8px; margin-bottom: 7px; }}
.nb {{
  width: 24px; height: 24px; border-radius: 50%; background: {PAL['crimson']}; color: #fff;
  display: inline-flex; align-items: center; justify-content: center;
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 11px; flex-shrink: 0;
}}
.nb.t {{ background: {PAL['teal']}; }}
.nb.a {{ background: {PAL['amber']}; }}
.nb.n {{ background: {PAL['navy']}; }}
.num-title {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 12.2px; color: {PAL['navy']}; }}
.foot-note {{
  margin-top: 6px; padding: 6px 9px; background: #F3F8FA; border-radius: 8px;
  border-left: 3.5px solid {PAL['crimson']}; font-size: 9.6px; line-height: 1.34; color: {PAL['navy']};
}}
.foot-note.fn-t {{ border-left-color: {PAL['teal']}; }}

/* FULL-BLEED DARK CLINICAL BAND */
.dark-band {{
  background: linear-gradient(120deg, #071926 0%, #0C2A40 55%, #0D3D4A 100%);
  color: #fff; padding: 19px 32px; display: grid; grid-template-columns: 675px 535px 1fr; gap: 16px;
}}
.d-card {{
  background: rgba(255,255,255,0.06); border: 1.2px solid rgba(184,236,234,0.24);
  border-radius: 13px; padding: 13px 15px;
}}
.d-head {{ display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }}
.d-head span.dt {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 12.2px; color: #FFFFFF; }}
.tbl-dark {{ width: 100%; border-collapse: collapse; font-size: 9.5px; margin-top: 6px; }}
.tbl-dark th {{ color: {PAL['ice']}; border-bottom: 1px solid rgba(184,236,234,0.3); padding: 4px 5px; text-align: left; font-family: 'Montserrat', sans-serif; font-size: 8.8px; }}
.tbl-dark td {{ padding: 4px 5px; border-bottom: 1px solid rgba(255,255,255,0.09); color: #E8F5F8; }}

.d-gap-item {{
  display: flex; align-items: center; gap: 11px;
  background: rgba(255,255,255,0.06); border: 1px solid rgba(184,236,234,0.2);
  border-radius: 11px; padding: 7px 10px; margin-bottom: 8px;
}}
.d-gap-item h5 {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10.6px; color: #FFFFFF; }}
.d-gap-item p {{ font-size: 9.4px; color: #CBE6EC; line-height: 1.32; margin-top: 2px; }}
.d-legal {{
  background: {PAL['crimson']}; border-radius: 9px; padding: 8px 11px;
  font-size: 9.8px; line-height: 1.34; color: #fff; font-weight: 600;
}}

/* SOLUTION MAGAZINE BAND */
.sol-sec {{ flex: 1; padding: 16px 32px 14px; background: #FFFFFF; display: flex; flex-direction: column; gap: 14px; }}
.sol-hdr-bar {{
  display: grid; grid-template-columns: 350px repeat(4, 1fr); gap: 11px; align-items: stretch;
  border-bottom: 2px solid {PAL['navy']}; padding-bottom: 12px;
}}
.feat-m {{ border-radius: 9px; padding: 9px 11px; border: 1.2px solid {PAL['border']}; background: #F6FAFA; }}
.feat-m h5 {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10.8px; color: {PAL['teal']}; }}
.feat-m p {{ font-size: 9.5px; color: {PAL['muted']}; line-height: 1.34; margin-top: 2px; }}

.sol-main {{ display: grid; grid-template-columns: 790px 1fr; gap: 18px; flex: 1; }}
.flow-box {{
  background: {PAL['navy']}; color: #fff; border-radius: 14px; padding: 16px 16px;
  display: grid; grid-template-columns: 205px 1fr; gap: 13px;
}}
.flow-side {{
  background: rgba(255,255,255,0.07); border: 1px solid rgba(184,236,234,0.28);
  border-radius: 11px; padding: 11px; display: flex; flex-direction: column; justify-content: space-between; gap: 8px;
}}
.fs-row {{ background: rgba(11,37,56,0.65); border-left: 4px solid {PAL['crimson']}; border-radius: 7px; padding: 8px 9px; font-size: 9.5px; line-height: 1.35; }}
.fs-row b {{ display: block; font-family: 'Montserrat', sans-serif; font-size: 9.8px; color: #FFD7A3; margin-bottom: 1px; }}
.flow-steps {{ display: flex; flex-direction: column; justify-content: space-between; gap: 10px; }}
.fstep {{
  display: flex; align-items: center; gap: 11px;
  background: #FFFFFF; color: {PAL['navy']}; border-radius: 10px; padding: 10px 12px;
}}
.fstep.hl {{ background: linear-gradient(90deg, #0D7A84, #14969F); color: #fff; }}
.fstep .fl {{
  width: 34px; height: 34px; border-radius: 8px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 16px; color: #fff;
}}
.fstep h5 {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 11px; }}
.fstep p {{ font-size: 9.7px; line-height: 1.34; margin-top: 2px; }}

.eco-row {{ display: grid; grid-template-columns: 1fr 1fr; gap: 11px; margin-top: 12px; }}
.eco-c {{ background: #F5F9FA; border: 1.2px solid {PAL['border']}; border-radius: 11px; padding: 11px 12px; font-size: 9.8px; line-height: 1.44; }}
.eco-c h5 {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10.2px; color: {PAL['teal']}; margin-bottom: 5px; }}
.eco-c.e2 h5 {{ color: {PAL['crimson']}; }}

.swot-4 {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 12px; }}
.sw-m {{ border-radius: 9px; padding: 9px 10px; font-size: 9.2px; line-height: 1.35; border: 1.2px solid {PAL['border']}; background: #FAFDFE; }}
.sw-m b {{ display: block; font-family: 'Montserrat', sans-serif; font-size: 9.4px; margin-bottom: 3px; }}

.kpi-3 {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 8px; }}
.kp-c {{ border-radius: 11px; padding: 12px 13px; color: #fff; }}
.kp-c .v {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 26px; line-height: 1.05; }}
.kp-c .l {{ font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 10.2px; margin-top: 3px; }}
.kp-c .s {{ font-size: 9.0px; color: rgba(255,255,255,0.90); line-height: 1.32; margin-top: 3px; }}

.concl-grid {{ display: grid; grid-template-columns: 1fr 146px; gap: 12px; margin-top: 11px; align-items: stretch; }}
.concl-dark {{
  background: {PAL['navy']}; color: #fff; border-radius: 12px; padding: 13px 16px;
  display: flex; flex-direction: column; justify-content: center;
}}
.concl-dark p {{ font-size: 10.4px; line-height: 1.44; color: #E4F5F8; margin-top: 5px; }}
</style>
</head>
<body>
<div class="page">
  <header class="mast">
    <div class="mast-top">
      <div class="mast-kicker">{svg_temutb_logo(22)} ATLAS KASUS HILANG TB · KIS ANAVA #21 · FMIPA UGM</div>
      <div class="mast-kicker" style="background:rgba(200,54,74,0.28);border-color:rgba(250,220,224,0.5);">SUBTEMA: SOCIAL INEQUALITY · KIS21-TEMUTB</div>
    </div>
    <div class="mast-grid">
      <div>
        <div class="mast-title">YANG <span>TAK TERHITUNG</span></div>
        <div class="mast-sub">Memetakan Ratusan Ribu Kasus TB yang Hilang, Mengirim Rontgen ke Tempat yang Tepat</div>
      </div>
      <div class="mast-sdg-box">
        {sdgs}
        <div>Selaras <b>SDG 3.3 &amp; 3.8</b> (Akhiri Epidemi TB) &amp; <b>SDG 10.2</b> (Pemerataan Akses) berbasis 25 thn WHO, 38 prov BPS 2025, SKI 2023, &amp; 35 kab/kota Jateng.</div>
      </div>
    </div>
  </header>

  <div class="sub-strip">
    <p>Indonesia menemukan rekor <b>839 ribu kasus TB pada 2024</b>, namun sekitar <b>±241 ribu penderita per tahun tetap tak tercatat</b> dan <b>126 ribu jiwa meninggal</b> (~345 orang/hari). Data membuktikan kasus hilang bukan karena kemiskinan—melainkan pencarian yang belum terarah.</p>
    <div class="stat-badge-dark">WHO 2024: 1,08 JT · TC 2025: 79% · 2/38 LOLOS</div>
  </div>

  <!-- TOP LIGHT ANALYTICAL ROW (01-03) -->
  <section class="light-sec">
    <div class="top-3">
      <div class="num-card">
        <div class="num-head"><span class="nb">01</span><span class="num-title">Uji Ketahanan Penyebut Monte Carlo (20.000 Skenario)</span></div>
        {mc6}
        <div class="foot-note">Estimasi Kemenkes 2022 menempatkan Sumut #1 (31,7 rb), namun pada 20.000 skenario realokasi, <b>Jatim &amp; Jateng selalu Top-5 (P ≥ 99%)</b>, sementara Sumut berayun peringkat 2–19.</div>
      </div>
      <div class="num-card">
        <div class="num-head"><span class="nb t">02</span><span class="num-title">25 Tahun Celah Nasional (WHO 2000–2024)</span></div>
        {who25}
        <div class="foot-note fn-t">Akumulasi <b>3,80 juta kasus tak tercatat (2015–2024)</b>. Menuju target penemuan 90%, butuh <b>±133 ribu kasus tambahan/tahun</b> (basis WHO 2024).</div>
      </div>
      <div class="num-card">
        <div class="num-head"><span class="nb a">03</span><span class="num-title">Hanya 2/38 Provinsi Lolos Target 90% &amp; Dua Celah</span></div>
        {strip38}
        <div style="margin-top:4px;">{casc}</div>
      </div>
    </div>
  </section>

  <!-- FULL-BLEED DARK CLINICAL BAND (04-06) -->
  <section class="dark-band">
    <div class="d-card">
      <div class="d-head"><span class="nb t">04</span><span class="dt">Peta Porsi Hilang 38 Provinsi, LISA Jawa &amp; 4 Klaster K-Means</span></div>
      {indo_dark}
      <table class="tbl-dark">
        <thead><tr><th>Tipologi K-Means (ARI 0,71)</th><th>Prov</th><th>Pdk</th><th>Med TC</th><th>TSR</th><th>Sembuh</th></tr></thead>
        <tbody>
          <tr><td><b style="color:{PAL['rose']};">● K1: Penemuan Rendah, Obat Baik</b></td><td>25</td><td>40,8%</td><td><b>65%</b></td><td>84%</td><td>56/100</td></tr>
          <tr><td><b style="color:{PAL['cyan']};">● K2: Penemuan Tinggi (Jawa–Bali)</b></td><td>7</td><td>57,1%</td><td><b>84%</b></td><td>86%</td><td>68/100</td></tr>
          <tr><td><b style="color:{PAL['amber']};">● K3: Terpencil–Miskin (Papua)</b></td><td>5</td><td>1,5%</td><td><b>81%</b></td><td>75%</td><td>55/100</td></tr>
          <tr><td><b style="color:#FF7B89;">● K4: Dua Celah (Papua Peg.)</b></td><td>1</td><td>0,5%</td><td><b>41%</b></td><td>56%</td><td><b>23/100</b></td></tr>
        </tbody>
      </table>
    </div>

    <div class="d-card">
      <div class="d-head"><span class="nb">05</span><span class="dt">Plot Twist: 9 Provinsi “Kaya Tapi Hilang” (ρ IPM = −0,03)</span></div>
      {scat_dark}
      <div style="margin-top:8px;display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:9.3px;line-height:1.34;">
        <div style="background:rgba(200,54,74,0.22);border:1px solid rgba(250,220,224,0.35);border-radius:8px;padding:7px 9px;">
          <b style="color:#FFD4DA;display:block;font-family:'Montserrat',sans-serif;">KASUS 1: KEPULAUAN RIAU</b>
          IPM <b>80,5</b> &amp; P0 hanya 4,4%, tapi TC baru <b>50%</b> (TSR 82%). Masalah utama adalah pencarian pasif.
        </div>
        <div style="background:rgba(47,182,184,0.18);border:1px solid rgba(184,236,234,0.35);border-radius:8px;padding:7px 9px;">
          <b style="color:{PAL['ice']};display:block;font-family:'Montserrat',sans-serif;">KASUS 2: PAPUA PEGUNUNGAN</b>
          TC <b>41%</b> &amp; TSR <b>56%</b>: baru <b>23/100</b> sembuh. Wajib paket ganda rontgen portabel + PMO.
        </div>
      </div>
      <div style="margin-top:7px;font-size:9.1px;color:{PAL['ice']};"><b>Theil Antar-3 Wilayah = 46%</b> (Jawa 88,5% vs Luar Jawa 68,0% &amp; Papua 65,1%); 16/34 prov (47%) menampung 80% kasus hilang 2022.</div>
    </div>

    <div class="d-card" style="display:flex;flex-direction:column;justify-content:space-between;">
      <div>
        <div class="d-head"><span class="nb a">06</span><span class="dt">Tiga Celah Lapangan Penanggulangan TB</span></div>
        <div class="d-gap-item">{d95}<div><h5>Deteksi Belum Merata (36/38 Prov)</h5><p>95% provinsi gagal menembus target penemuan 90% pada 2025, dengan stabilitas peringkat sangat tinggi (ρ = 0,95).</p></div></div>
        <div class="d-gap-item">{d70}<div><h5>Triase Rontgen + CAD Pangkas Tes TCM</h5><p>Simulasi ilustratif (prev. 1%, sens 90%) memangkas kebutuhan TCM 70% (3–4× lebih hemat/kasus; hingga 83% pada sens 80%).</p></div></div>
        <div class="d-gap-item">{d33}<div><h5>Ditemukan ≠ Disembuhkan (ρ = +0,02)</h5><p>Secara nasional 33% kasus tak tuntas sembuh (baru 67/100); di Papua Pegunungan celah gandanya menembus 77%.</p></div></div>
      </div>
      <div class="d-legal">JANGKAR HUKUM &amp; GLOBAL: Perpres RI No. 67/2021 (target eliminasi 2030 &amp; TC 90%) + Pedoman WHO merekomendasikan CAD untuk skrining TB usia ≥15 tahun.</div>
    </div>
  </section>

  <!-- SOLUTION SECTION (07-12) -->
  <section class="sol-sec">
    <div class="sol-hdr-bar">
      <div style="display:flex;align-items:center;gap:10px;">
        {logo}
        <div>
          <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:22px;color:{PAL['navy']};line-height:1;">TEMU-TB</div>
          <div style="font-size:10px;font-weight:700;color:{PAL['teal']};margin-top:2px;">07 · Cari di Tempat yang Tepat, Baca dengan Cepat</div>
        </div>
      </div>
      <div class="feat-m"><h5>TEMU-Peta</h5><p>Peta 38 prov + interval Monte Carlo &amp; <i>funnel plot</i> kawasan.</p></div>
      <div class="feat-m" style="border-top:3px solid {PAL['crimson']};"><h5>TEMU-Rute</h5><p>Optimasi jadwal rontgen keliling (+139% kasus di simulasi Jateng).</p></div>
      <div class="feat-m" style="border-top:3px solid {PAL['navy']};"><h5>TEMU-Baca</h5><p>Triase AI (CAD) dengan ambang geser sesuai kuota TCM harian.</p></div>
      <div class="feat-m" style="border-top:3px solid {PAL['amber']};"><h5>TEMU-Lacak</h5><p>Pelacakan berantai abnormal → TCM → mulai obat hingga sembuh.</p></div>
    </div>

    <div class="sol-main">
      <!-- Left: 08 Flow + Stakeholder + SWOT -->
      <div style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div class="num-head"><span class="nb n">08</span><span class="num-title">Cara Kerja TEMU-TB (Siklus T · E · M · U Berbasis Kawasan)</span></div>
          <div class="flow-box">
            <div class="flow-side">
              <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:10px;color:{PAL['ice']};letter-spacing:0.5px;">BUKTI KAWASAN JATENG</div>
              <div class="fs-row"><b>Kab. Klaten: TC 30%</b>Satu-satunya outlier di bawah batas funnel plot 99,8%.</div>
              <div class="fs-row" style="border-left-color:{PAL['amber']};"><b>6 Kota Jateng &gt;100%</b>Kota Tegal 227% &amp; Surakarta 117% karena lokasi faskes.</div>
              <div class="fs-row" style="border-left-color:{PAL['cyan']};"><b>Solo Raya Tetap 70%</b>Saat 7 wilayah digabung, celahnya tetap nyata—jadwal wajib per kawasan!</div>
            </div>
            <div class="flow-steps">
              <div class="fstep"><div class="fl" style="background:{PAL['crimson']};">T</div><div><h5>TELUSURI · Peta Resmi &amp; Uji Penyebut</h5><p>Petakan porsi hilang 38 provinsi BPS &amp; jaga prioritas absolut lewat Monte Carlo 20.000 skenario.</p></div></div>
              <div class="fstep"><div class="fl" style="background:{PAL['amber']};">E</div><div><h5>EVALUASI · Funnel Plot &amp; Kawasan Layanan</h5><p>Pisahkan wilayah tertinggal nyata dari efek pasien lintas kota sebelum menugaskan armada rontgen.</p></div></div>
              <div class="fstep hl"><div class="fl" style="background:{PAL['navy']};">M</div><div><h5>MOBILISASI · Rontgen Portabel + Triase AI (CAD)</h5><p>Kirim ke kawasan hasil tertinggi/hari (kontak serumah, DM, lansia), baca cepat tanpa tunggu radiolog &amp; tanpa butuh HP warga.</p></div></div>
              <div class="fstep"><div class="fl" style="background:{PAL['navy']};">U</div><div><h5>UKUR · Rantai TCM → Obat → Kalibrasi Bulanan</h5><p>Kawal setiap abnormal hingga konfirmasi TCM &amp; tuntas pengobatan (PMO), lalu mutakhirkan peta bulanan.</p></div></div>
            </div>
          </div>
          <div class="eco-row">
            <div class="eco-c">
              <h5>SINERGI 4 STAKEHOLDER</h5>
              • <b>Kemenkes (P2P) &amp; Dinkes:</b> Pemilik dasbor, data SITB, &amp; penjadwalan mobil rontgen.<br/>
              • <b>Puskesmas &amp; Kader TB:</b> Sasaran risiko tinggi &amp; pendampingan ke TCM/PMO.<br/>
              • <b>BPJS &amp; CKG:</b> Integrasi rontgen CAD ke Cek Kesehatan Gratis.<br/>
              • <b>Kampus (TBScreen.AI UGM):</b> Validasi lokal &amp; kalibrasi ambang CAD.
            </div>
            <div class="eco-c e2">
              <h5>MITIGASI RISIKO LAPANGAN</h5>
              • <b>Ketidakpastian parameter:</b> Sajikan rentang 500 skenario (1,9–2,7×) &amp; kalibrasi <i>pilot</i>.<br/>
              • <b>Validasi lokal CAD:</b> Jangan klaim akurasi dataset luar sebagai kinerja Indonesia.<br/>
              • <b>Bias kota &gt;100%:</b> Ambil keputusan per kawasan layanan (Solo Raya).<br/>
              • <b>Papua Pegunungan (TSR 56%):</b> Wajib dipasangkan dengan PMO &amp; logistik obat.
            </div>
          </div>
          <div style="margin-top:12px;background:#EEF8F8;border:1.3px solid #B5DCDD;border-radius:11px;padding:10px 13px;display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:9.5px;line-height:1.38;">
            <div><b style="color:{PAL['teal']};display:block;font-family:'Montserrat',sans-serif;margin-bottom:2px;">PRIORITAS KLASTER 1 (25 PROVINSI · 40,8% PENDUDUK)</b>Mencakup 9 provinsi kaya-hilang (Kepri 50%, Kaltim 52%, Bengkulu 48%). Pengobatan sudah baik (TSR 84%), sehingga rontgen keliling + triase CAD paling cepat menutup celah.</div>
            <div><b style="color:{PAL['crimson']};display:block;font-family:'Montserrat',sans-serif;margin-bottom:2px;">PRIORITAS KLASTER 4 &amp; 3 (TANAH PAPUA · 6 PROVINSI)</b>Papua Pegunungan (TC 41%, TSR 56%) membutuhkan intervensi paket ganda: rontgen portabel tanpa butuh HP warga sekaligus PMO &amp; logistik obat tuntas.</div>
          </div>
        </div>
        <div class="swot-4">
          <div class="sw-m"><b style="color:{PAL['teal']};">STRENGTHS</b>Rekomendasi WHO CAD; statistik jujur; tanpa butuh HP warga.</div>
          <div class="sw-m"><b style="color:{PAL['amber']};">WEAKNESSES</b>Penyebut daerah rapuh; demo rute baru di Jateng.</div>
          <div class="sw-m"><b style="color:{PAL['navy']};">OPPORTUNITIES</b>Program CKG, rontgen portabel Kemenkes, &amp; TBScreen.AI UGM.</div>
          <div class="sw-m"><b style="color:{PAL['crimson']};">THREATS</b>Stigma TB, antrean TCM/obat, &amp; overdiagnosis non-lab.</div>
        </div>
      </div>

      <!-- Right: 09 Simulasi Jateng + CAD + Phone + 10 KPIs + 11 Kesimpulan & QR -->
      <div style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div class="num-head"><span class="nb t">09</span><span class="num-title">Simulasi Alokasi Jawa Tengah (4 Unit) &amp; Efisiensi Triase CAD</span></div>
          <div style="display:grid;grid-template-columns:1fr 222px;gap:12px;align-items:center;">
            <div>
              {opt}
              <div style="margin-top:8px;">{cad}</div>
            </div>
            <div style="display:flex;justify-content:center;">{phone}</div>
          </div>
        </div>

        <div>
          <div class="num-head" style="margin-top:4px;"><span class="nb a">10</span><span class="num-title">Proyeksi Dampak Terukur TEMU-TB (Hasil Simulasi)</span></div>
          <div class="kpi-3">
            <div class="kp-c" style="background:{PAL['teal']};"><div class="v">2,36×</div><div class="l">Kasus Ditemukan (Jateng)</div><div class="s">Median 500 skenario (1,9–2,7×; +139% vs proporsional penduduk).</div></div>
            <div class="kp-c" style="background:{PAL['navy']};"><div class="v">3–4×</div><div class="l">Lebih Hemat Tes TCM</div><div class="s">Triase rontgen+CAD hemat 70–83% tes dibanding tes semua (sim.).</div></div>
            <div class="kp-c" style="background:{PAL['crimson']};"><div class="v">100%</div><div class="l">Tanpa Bergantung HP</div><div class="s">Rontgen keliling hadir langsung ke kawasan tertinggal &amp; kaya-hilang.</div></div>
          </div>
          <div class="concl-grid">
            <div class="concl-dark">
              <div style="display:flex;align-items:center;gap:7px;"><span class="nb a" style="width:20px;height:20px;font-size:9.5px;">11</span><span style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:11.2px;color:#FFD7A3;">KESIMPULAN</span></div>
              <p>Indonesia mencetak rekor penemuan TB, namun <b>±241 ribu orang/tahun masih tak terhitung</b>—bukan karena miskin, melainkan pencarian yang belum terarah. <b>TEMU-TB</b> mengubah data menjadi jadwal rontgen keliling, triase AI yang hemat TCM, dan pendampingan hingga sembuh.</p>
            </div>
            <div style="background:#F4F8FA;border:1.4px solid {PAL['border']};border-radius:12px;padding:7px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;">
              <div style="font-family:'Montserrat',sans-serif;font-weight:800;font-size:8.2px;color:{PAL['navy']};margin-bottom:3px;">SUMBER &amp; AUDIT</div>
              {qr}
              <div style="font-size:7.6px;color:{PAL['muted']};margin-top:2px;">Notebook &amp; Register Klaim</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  {footer}
</div>
</body>
</html>'''


def build_poster_04(d: TBData) -> str:
    """Poster 04: Dual-Tone Crimson-Gap vs Medical-Teal Systems Atlas (2 Mega-Frames + Stepped Staircase + Strategy Matrix)."""
    qr = svg_qr_code("https://anavafest.com/kis21-temu-tb-data-notebook", size=96, fg=PAL["navy"], bg="#FFFFFF")
    sdgs = svg_sdg_badges_tb(42, gap=5)
    footer = svg_anava21_footer_tb(1754, 68, team_code="KIS21-TEMUTB")

    indo_map = svg_indonesia_tb_map(d, 865, 272, "light", True, "p4_m")
    who25 = svg_who_25yr_gap(d, 518, 206, "light", "p4_w")
    strip38 = svg_tc_38prov_strip(d, 518, 152, "light")
    scat = svg_paradox_scatter(d, 520, 240, "light")
    mc6 = svg_montecarlo_top6(d, 500, 186, "light")
    opt = svg_jateng_optimization(518, 198, "light")
    cad = svg_cad_efficiency(518, 198, "light")
    casc_p4 = svg_cascade_3regions(518, 162, "light")

    d95 = svg_donut(94.7, PAL["crimson"], 78, "95%", "< Target", "#F5DCE0", PAL["navy"], 9)
    d70 = svg_donut(69.6, PAL["teal"], 78, "70%", "Hemat TCM", "#D6EFEE", PAL["navy"], 9)
    d33 = svg_donut(32.9, PAL["amber"], 78, "33%", "Tak Tuntas", "#FBEBD6", PAL["navy"], 9)

    # Compact contrast bar chart of extreme TC vs high TC provinces (clean header gap!)
    contrast_svg = f'''<svg width="725" height="236" viewBox="0 0 725 236" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="2" width="388" height="20" rx="5" fill="{PAL['crimson']}"/>
      <text x="208" y="15.5" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.0">4 PROVINSI PORSI HILANG TERTINGGI (TC TERENDAH)</text>
      <rect x="434" y="2" width="278" height="20" rx="5" fill="{PAL['teal']}"/>
      <text x="573" y="15.5" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.0">JAWA LOLOS TARGET &amp; ANOMALI KOTA</text>
      <!-- Bars -->
      <rect x="34" y="134" width="66" height="66" rx="5" fill="{PAL['crimson_dk']}"/><text x="67" y="127" text-anchor="middle" fill="{PAL['crimson_dk']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="11.5">41%</text><text x="67" y="213" text-anchor="middle" fill="{PAL['navy']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.6">Papua Peg.</text><text x="67" y="225" text-anchor="middle" fill="{PAL['muted']}" font-family="Poppins,sans-serif" font-size="7.6">59% hilang · TSR 56%</text>
      <rect x="132" y="122" width="66" height="78" rx="5" fill="{PAL['crimson']}"/><text x="165" y="115" text-anchor="middle" fill="{PAL['crimson']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="11.5">48%</text><text x="165" y="213" text-anchor="middle" fill="{PAL['navy']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.6">Bengkulu</text><text x="165" y="225" text-anchor="middle" fill="{PAL['muted']}" font-family="Poppins,sans-serif" font-size="7.6">52% hilang · Kaya-H</text>
      <rect x="230" y="118" width="66" height="82" rx="5" fill="{PAL['crimson']}"/><text x="263" y="111" text-anchor="middle" fill="{PAL['crimson']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="11.5">50%</text><text x="263" y="213" text-anchor="middle" fill="{PAL['navy']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.6">Kep. Riau</text><text x="263" y="225" text-anchor="middle" fill="{PAL['muted']}" font-family="Poppins,sans-serif" font-size="7.6">IPM 80,5 · Kaya-H</text>
      <rect x="328" y="114" width="66" height="86" rx="5" fill="{PAL['rose']}"/><text x="361" y="107" text-anchor="middle" fill="{PAL['crimson']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="11.5">52%</text><text x="361" y="213" text-anchor="middle" fill="{PAL['navy']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.6">Kaltim</text><text x="361" y="225" text-anchor="middle" fill="{PAL['muted']}" font-family="Poppins,sans-serif" font-size="7.6">IPM 79,4 · Kaya-H</text>

      <line x1="20" y1="68" x2="710" y2="68" stroke="{PAL['navy']}" stroke-dasharray="4,3" stroke-width="1.1"/>
      <text x="24" y="63" fill="{PAL['navy']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.2">Target Nasional 90%</text>

      <rect x="448" y="96" width="66" height="104" rx="5" fill="{PAL['amber']}"/><text x="481" y="90" text-anchor="middle" fill="{PAL['amber']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="11.5">79%</text><text x="481" y="213" text-anchor="middle" fill="{PAL['navy']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.6">Nasional</text><text x="481" y="225" text-anchor="middle" fill="{PAL['muted']}" font-family="Poppins,sans-serif" font-size="7.6">38 Prov (2024–25)</text>
      <rect x="540" y="62" width="66" height="138" rx="5" fill="{PAL['teal']}"/><text x="573" y="55" text-anchor="middle" fill="{PAL['teal']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="11.5">97%</text><text x="573" y="213" text-anchor="middle" fill="{PAL['navy']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.6">Jawa Barat</text><text x="573" y="225" text-anchor="middle" fill="{PAL['muted']}" font-family="Poppins,sans-serif" font-size="7.6">Lolos Target 90%</text>
      <rect x="632" y="48" width="66" height="152" rx="5" fill="{PAL['navy']}"/><text x="665" y="42" text-anchor="middle" fill="{PAL['navy']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="11.2">112%*</text><text x="665" y="213" text-anchor="middle" fill="{PAL['navy']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.6">Banten*</text><text x="665" y="225" text-anchor="middle" fill="{PAL['muted']}" font-family="Poppins,sans-serif" font-size="7.6">*Indikasi rapuh penyebut</text>
    </svg>'''

    # 3D Stepped Implementation Staircase SVG
    staircase_svg = f'''<svg width="510" height="220" viewBox="0 0 510 220" xmlns="http://www.w3.org/2000/svg">
      <!-- 4 stepped isometric-feel blocks -->
      <polygon points="22,190 128,158 214,174 108,206" fill="{PAL['navy']}"/>
      <text x="115" y="185" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="15">01</text>
      <polygon points="102,150 208,118 294,134 188,166" fill="{PAL['teal']}"/>
      <text x="195" y="145" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="15">02</text>
      <polygon points="182,110 288,78 374,94 268,126" fill="{PAL['amber']}"/>
      <text x="275" y="105" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="15">03</text>
      <polygon points="262,70 368,38 454,54 348,86" fill="{PAL['crimson']}"/>
      <text x="355" y="65" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="15">04</text>

      <!-- Callout boxes -->
      <rect x="14" y="10" width="218" height="44" rx="7" fill="#FFFFFF" stroke="{PAL['navy']}" stroke-width="1.3"/>
      <text x="23" y="25" fill="{PAL['navy']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.6">01 · Ingesti &amp; Uji Penyebut</text>
      <text x="23" y="38" fill="{PAL['muted']}" font-family="Poppins,sans-serif" font-size="7.8">WHO 25 thn + BPS 38 prov + Monte Carlo 20k</text>
      <line x1="120" y1="54" x2="115" y2="160" stroke="{PAL['navy']}" stroke-dasharray="2,2" stroke-width="1"/>

      <rect x="14" y="66" width="194" height="44" rx="7" fill="#FFFFFF" stroke="{PAL['teal']}" stroke-width="1.3"/>
      <text x="23" y="81" fill="{PAL['teal']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.6">02 · Funnel Plot &amp; Kawasan</text>
      <text x="23" y="94" fill="{PAL['muted']}" font-family="Poppins,sans-serif" font-size="7.8">Klaten 30% vs Solo Raya 70% (saring kota &gt;100%)</text>

      <rect x="294" y="114" width="206" height="44" rx="7" fill="#FFFFFF" stroke="{PAL['amber']}" stroke-width="1.3"/>
      <text x="303" y="129" fill="{PAL['amber']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.6">03 · Optimasi Rute &amp; CAD</text>
      <text x="303" y="142" fill="{PAL['muted']}" font-family="Poppins,sans-serif" font-size="7.8">+2,36× kasus Jateng &amp; hemat 3–4× tes TCM (sim.)</text>

      <rect x="294" y="168" width="206" height="44" rx="7" fill="#FFFFFF" stroke="{PAL['crimson']}" stroke-width="1.3"/>
      <text x="303" y="183" fill="{PAL['crimson']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.6">04 · Lacak TCM → Sembuh</text>
      <text x="303" y="196" fill="{PAL['muted']}" font-family="Poppins,sans-serif" font-size="7.8">Tutup celah ganda Papua Peg. (TSR 56%) + PMO</text>
    </svg>'''

    return f'''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"/>
<title>TEMU-TB — Poster 04 (DualTone Systems Atlas)</title>
<style>
{font_face_css()}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
html, body {{
  width: 1754px; height: 2480px; overflow: hidden;
  background: #FAF8F7;
  font-family: 'Poppins', sans-serif;
  color: {PAL['navy']};
  -webkit-font-smoothing: antialiased;
}}
.page {{ width: 1754px; height: 2480px; display: flex; flex-direction: column; }}

.top-bar {{
  padding: 16px 32px 10px; display: flex; align-items: center; justify-content: space-between; gap: 18px;
  background: #FFFFFF; border-bottom: 1.5px solid {PAL['border']};
}}
.kicker-pill {{
  display: inline-flex; align-items: center; gap: 7px;
  background: {PAL['navy']}; color: {PAL['ice']}; padding: 4px 13px; border-radius: 999px;
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10.2px; letter-spacing: 0.6px;
}}
.big-t {{
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 42px; line-height: 1.04;
  color: {PAL['crimson']}; margin-top: 6px;
}}
.big-t span {{ color: {PAL['navy']}; }}
.sub-t {{ font-size: 14px; font-weight: 600; color: {PAL['navy']}; margin-top: 3px; }}
.qr-top {{
  background: {PAL['navy']}; border-radius: 12px; padding: 7px 9px; text-align: center; color: #fff;
}}
.qr-top div {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 8px; color: {PAL['ice']}; margin-bottom: 3px; }}

.body-wrap {{ flex: 1; padding: 14px 26px 14px; display: flex; flex-direction: column; justify-content: space-between; gap: 14px; }}

/* MEGA-FRAME 1: PROBLEM ATLAS (CRIMSON) */
.mega-prob {{
  border: 2.2px solid {PAL['crimson']}; border-radius: 18px; background: #FFFDFD;
  padding: 14px 16px; display: flex; flex-direction: column; gap: 12px;
}}
.lb-ribbon {{
  background: linear-gradient(90deg, {PAL['crimson_dk']}, {PAL['crimson']}); color: #fff;
  border-radius: 10px; padding: 9px 14px; font-size: 11.1px; line-height: 1.38;
}}
.lb-ribbon b {{ color: #FFE3B8; }}
.p-row-1 {{ display: grid; grid-template-columns: 890px 1fr; gap: 13px; }}
.p-row-2 {{ display: grid; grid-template-columns: 548px 548px 1fr; gap: 13px; }}
.sub-box {{
  background: #FFFFFF; border: 1.2px solid #EBC5CB; border-radius: 12px; padding: 10px 12px;
}}
.sub-hdr {{
  display: flex; align-items: center; justify-content: space-between;
  background: {PAL['crimson']}; color: #fff; margin: -10px -12px 8px; padding: 6px 12px;
  border-radius: 10px 10px 0 0; font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10.6px;
}}
.sub-hdr.h-navy {{ background: {PAL['navy']}; }}
.sub-hdr.h-teal {{ background: {PAL['teal']}; }}
.note-line {{ font-size: 9.4px; line-height: 1.34; color: {PAL['muted']}; margin-top: 4px; }}
.mini-3 {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 6px; }}
.m3-chip {{ background: #FDF4F5; border: 1px solid #EBC5CB; border-radius: 8px; padding: 6px 8px; font-size: 9.2px; line-height: 1.3; }}
.m3-chip b {{ color: {PAL['crimson']}; }}

/* MEGA-FRAME 2: SOLUTION SYSTEMS ATLAS (TEAL) */
.mega-sol {{
  flex: 1; border: 2.2px solid {PAL['teal']}; border-radius: 18px; background: #F8FDFD;
  padding: 14px 16px; display: flex; flex-direction: column; justify-content: space-between; gap: 11px;
}}
.sol-top-grid {{ display: grid; grid-template-columns: 520px 1fr; gap: 13px; }}
.var-3 {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 9px; margin-top: 6px; }}
.v-card {{ background: #FFFFFF; border: 1.3px solid {PAL['border']}; border-radius: 10px; padding: 8px 10px; text-align: center; }}
.v-badge {{
  width: 28px; height: 28px; border-radius: 7px; margin: 0 auto 4px; color: #fff;
  display: flex; align-items: center; justify-content: center; font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 13px;
}}
.v-card h5 {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 9.8px; color: {PAL['navy']}; }}
.v-card p {{ font-size: 8.8px; color: {PAL['muted']}; line-height: 1.3; margin-top: 2px; }}

.sol-mid-grid {{ display: grid; grid-template-columns: 530px 1fr; gap: 13px; }}
.pipe-4 {{ display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }}
.p4-box {{ background: #F2FAFA; border: 1.2px solid {PAL['border']}; border-radius: 9px; padding: 7px 9px; font-size: 9.2px; line-height: 1.3; }}
.p4-box h5 {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 9.6px; color: {PAL['teal']}; margin-bottom: 2px; }}

.mat-3 {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 9px; margin-top: 7px; }}
.m-col {{ background: #FFFFFF; border: 1.3px solid {PAL['border']}; border-radius: 10px; overflow: hidden; }}
.m-col h5 {{ padding: 5px 9px; color: #fff; font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 9.4px; }}
.m-col .mc-b {{ padding: 7px 9px; font-size: 8.9px; line-height: 1.32; color: {PAL['navy']}; }}

.sol-bot-grid {{ display: grid; grid-template-columns: 550px 550px 1fr; gap: 13px; align-items: stretch; }}
.concl-teal {{
  background: linear-gradient(135deg, {PAL['navy']} 0%, {PAL['teal']} 100%);
  color: #fff; border-radius: 12px; padding: 11px 14px;
  display: flex; flex-direction: column; justify-content: space-between;
}}
.concl-teal h4 {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 11.5px; color: #FFD7A3; }}
.concl-teal p {{ font-size: 9.9px; line-height: 1.38; color: #EFFAFB; }}
</style>
</head>
<body>
<div class="page">
  <header class="top-bar">
    <div>
      <span class="kicker-pill">{svg_temutb_logo(20)} TEMU-TB · DECISION SUPPORT ATLAS · KIS ANAVA #21 · SOCIAL INEQUALITY</span>
      <div class="big-t">YANG <span>TAK TERHITUNG</span></div>
      <div class="sub-t">Memetakan Ratusan Ribu Kasus TB yang Hilang, Mengirim Rontgen ke Tempat yang Tepat</div>
    </div>
    <div style="display:flex;align-items:center;gap:14px;">
      {sdgs}
      <div class="qr-top"><div>SUMBER &amp; AUDIT</div>{qr}</div>
    </div>
  </header>

  <div class="body-wrap">
    <!-- MEGA-FRAME 1: PROBLEM ATLAS -->
    <section class="mega-prob">
      <div class="lb-ribbon">
        <b>LATAR BELAKANG:</b> WHO memperkirakan <b>1,08 juta orang</b> terkena TB di Indonesia pada 2024 dengan <b>126 ribu kematian (~345 jiwa/hari)</b>. Meski notifikasi menembus rekor <b>839 ribu kasus</b>, selisih <b>±241 ribu kasus/tahun</b> tetap hilang (akumulasi <b>3,80 juta</b> sejak 2015), hanya <b>2 dari 38 provinsi</b> mencapai target 90% (BPS 2025), dan kasus hilang <b>tidak mengikuti kemiskinan</b> (ρ IPM = −0,03)!
      </div>

      <div class="p-row-1">
        <div class="sub-box">
          <div class="sub-hdr"><span>PETA 38 PROVINSI PORSI KASUS HILANG 2025 &amp; KLASTER LISA JAWA</span><span>MORAN'S I = 0,14 (p = 0,044)</span></div>
          {indo_map}
          <div class="mini-3">
            <div class="m3-chip"><b>Theil Antarwilayah 46%:</b> Jawa TC 88,5% vs Luar Jawa 68,0% &amp; Papua 65,1%; 16/34 prov muat 80% kasus hilang 2022.</div>
            <div class="m3-chip"><b>Kasus Kepri (Kaya-Hilang):</b> IPM 80,5 &amp; P0 4,4%, tapi TC hanya 50% (TSR 82%)—bukti pencarian masih pasif.</div>
            <div class="m3-chip"><b>Kasus Papua Pegunungan:</b> Dua celah ekstrem: TC 41% &amp; TSR 56%—baru 23/100 kasus estimasi sembuh.</div>
          </div>
        </div>
        <div class="sub-box">
          <div class="sub-hdr h-navy"><span>KONTRAS PORSI HILANG EKSTREM VS TARGET NASIONAL 90%</span><span>STABILITAS ρ = 0,95</span></div>
          {contrast_svg}
          <div class="note-line"><b>Hanya 2 dari 38 provinsi lolos target 90%</b> pada 2025. Catatan kejujuran penyebut: Banten (112%) dan 6 kota di Jawa Tengah (&gt;100%) menunjukkan estimasi subnasional rapuh dan dipengaruhi lokasi fasilitas kesehatan.</div>
        </div>
      </div>

      <div class="p-row-2">
        <div class="sub-box">
          <div class="sub-hdr"><span>25 TAHUN CELAH WHO &amp; 38 PROVINSI</span><span>2000–2025</span></div>
          {who25}
          <div style="margin-top:4px;">{strip38}</div>
        </div>
        <div class="sub-box">
          <div class="sub-hdr h-navy"><span>PLOT TWIST: 9 PROVINSI “KAYA TAPI HILANG”</span><span>ρ(IPM, TC) = −0,03</span></div>
          {scat}
          <div class="note-line">9 provinsi IPM &gt;74,8 namun TC &lt;72%: Kepri (50%), Kaltim (52%), Bengkulu (48%), Sumbar, Babel, Jambi, Sulsel, Sulut, &amp; Aceh.</div>
        </div>
        <div class="sub-box" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="sub-hdr"><span>UJI MONTE CARLO 20.000 SKENARIO &amp; TIGA CELAH</span><span>DATA 2022 &amp; 2025</span></div>
            {mc6}
          </div>
          <div style="display:flex;justify-content:space-around;align-items:center;margin-top:6px;padding-top:6px;border-top:1px solid #EBC5CB;">
            <div style="text-align:center;">{d95}<div style="font-size:8.4px;font-weight:700;color:{PAL['navy']};margin-top:2px;">Prov &lt; Target</div></div>
            <div style="text-align:center;">{d70}<div style="font-size:8.4px;font-weight:700;color:{PAL['navy']};margin-top:2px;">Hemat TCM (Sim.)</div></div>
            <div style="text-align:center;">{d33}<div style="font-size:8.4px;font-weight:700;color:{PAL['navy']};margin-top:2px;">Tak Tuntas Sembuh</div></div>
          </div>
        </div>
      </div>
    </section>

    <!-- MEGA-FRAME 2: SOLUTION SYSTEMS ATLAS -->
    <section class="mega-sol">
      <div class="sol-top-grid">
        <div class="sub-box" style="border-color:{PAL['border']};">
          <div class="sub-hdr h-teal"><span>SISTEM TEMU-TB — CARI DI TEMPAT TEPAT, BACA CEPAT</span><span>PERPRES 67/2021 · WHO CAD</span></div>
          <p style="font-size:10.3px;line-height:1.38;"><b>TEMU-TB</b> adalah dasbor keputusan Dinas Kesehatan yang mengubah peta ketidakpastian menjadi jadwal mobil rontgen portabel per kawasan, triase rontgen berbantuan AI (CAD) rekomendasi WHO (usia ≥15 thn), dan pelacakan berantai menuju TCM hingga tuntas obat—tanpa bergantung pada HP pasien.</p>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px;">
            <div style="background:{PAL['navy']};color:#fff;text-align:center;padding:5px;border-radius:7px;font-family:'Montserrat',sans-serif;font-weight:800;font-size:9.2px;">TEMU-Peta</div>
            <div style="background:{PAL['teal']};color:#fff;text-align:center;padding:5px;border-radius:7px;font-family:'Montserrat',sans-serif;font-weight:800;font-size:9.2px;">TEMU-Rute</div>
            <div style="background:{PAL['crimson']};color:#fff;text-align:center;padding:5px;border-radius:7px;font-family:'Montserrat',sans-serif;font-weight:800;font-size:9.2px;">TEMU-Baca</div>
            <div style="background:{PAL['amber']};color:#fff;text-align:center;padding:5px;border-radius:7px;font-family:'Montserrat',sans-serif;font-weight:800;font-size:9.2px;">TEMU-Lacak</div>
          </div>
        </div>

        <div class="sub-box" style="border-color:{PAL['border']};">
          <div class="sub-hdr h-navy"><span>3 PILAR MESIN ANALITIK TEMU-TB</span><span>01 · ARSITEKTUR</span></div>
          <div class="var-3">
            <div class="v-card"><div class="v-badge" style="background:{PAL['crimson']};">P</div><h5>PETA TAHAN KETIDAKPASTIAN</h5><p>Porsi hilang BPS 2025 + Monte Carlo 20.000 skenario penyebut + <i>funnel plot</i> 99,8% (Klaten 30% vs Solo Raya 70%).</p></div>
            <div class="v-card"><div class="v-badge" style="background:{PAL['teal']};">R</div><h5>OPTIMASI RUTE KAWASAN</h5><p>Alokasi <i>greedy</i> optimal pada hasil menurun untuk jadwal 4 unit rontgen keliling (+139% / median 2,36× kasus pada simulasi Jateng).</p></div>
            <div class="v-card"><div class="v-badge" style="background:{PAL['navy']};">C</div><h5>TRIASE CAD &amp; RANTAI OBAT</h5><p>Ambang skor CAD digeser harian sesuai kuota TCM (hemat 3–4× tes/kasus, sim.) + pelacakan PMO hingga tuntas obat.</p></div>
          </div>
        </div>
      </div>

      <div class="sol-mid-grid">
        <div class="sub-box" style="border-color:{PAL['border']};">
          <div class="sub-hdr h-teal"><span>ALUR IMPLEMENTASI T·E·M·U &amp; KEUNGGULAN SWOT</span><span>02 · EKSEKUSI</span></div>
          {staircase_svg}
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:6px;font-size:8.7px;line-height:1.28;">
            <div style="background:#EBF7F7;padding:6px 8px;border-radius:7px;border-left:3px solid {PAL['teal']};"><b style="color:{PAL['teal']};">S &amp; O:</b> Rekomendasi WHO CAD, disiplin ketidakpastian, sinergi program CKG, rontgen portabel Kemenkes, &amp; riset lokal TBScreen.AI UGM.</div>
            <div style="background:#FDF2F4;padding:6px 8px;border-radius:7px;border-left:3px solid {PAL['crimson']};"><b style="color:{PAL['crimson']};">W &amp; T:</b> Penyebut subnasional rapuh, uji kab/kota baru Jateng, stigma skrining, antrean kartrid TCM, &amp; risiko overdiagnosis non-lab.</div>
          </div>
        </div>

        <div class="sub-box" style="border-color:{PAL['border']};display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="sub-hdr h-navy"><span>MATRIKS STRATEGI 4 KLASTER K-MEANS &amp; SINERGI STAKEHOLDER</span><span>03 · KEBIJAKAN</span></div>
            <div class="pipe-4">
              <div class="p4-box"><h5>K1 · Penemuan Rendah, Obat Baik (25 Prov · 40,8% Pdk)</h5>Med TC 65%, TSR 84%, IPM 74,9—termasuk <b>9 prov kaya-hilang</b> (Kepri, Kaltim). Aksi utama: <b>TEMU-Rute + Triase CAD</b> menyasar kontak serumah &amp; DM.</div>
              <div class="p4-box"><h5>K2 · Penemuan Tinggi Jawa–Bali (7 Prov · 57,1% Pdk)</h5>Med TC 84%, TSR 86%—namun Jatim &amp; Jateng memikul volume hilang absolut terbesar. Aksi: <b>Funnel Plot kawasan</b> (Solo Raya 70%, Klaten 30%).</div>
            </div>
            <div class="mat-3">
              <div class="m-col"><h5 style="background:{PAL['amber']};">K3 · TERPENCIL–MISKIN (5 PROV)</h5><div class="mc-b">Tanah Papua non-Peg. (med TC 81%, TSR 75%, P0 19,7%). Fokus: stabilitas logistik obat, transportasi sampel TCM, &amp; kader lokal.</div></div>
              <div class="m-col"><h5 style="background:{PAL['crimson_dk']};">K4 · DUA CELAH EKSTREM (1 PROV)</h5><div class="mc-b"><b>Papua Pegunungan</b> (TC 41%, TSR 56%, 23/100 sembuh). Wajib paket ganda: rontgen portabel tanpa HP warga + pengawas minum obat (PMO).</div></div>
              <div class="m-col"><h5 style="background:{PAL['navy']};">SINERGI 4 STAKEHOLDER</h5><div class="mc-b"><b>Kemenkes/Dinkes</b> (SITB &amp; jadwal), <b>Puskesmas/Kader</b> (kontak &amp; PMO), <b>BPJS/CKG</b> (skrining rutin), &amp; <b>UGM</b> (validasi lokal CAD).</div></div>
            </div>
            <div style="margin-top:9px;display:grid;grid-template-columns:1fr 1fr;gap:9px;align-items:center;background:#FFFFFF;border:1.2px solid {PAL['border']};border-radius:10px;padding:8px 10px;">
              <div>{casc_p4}</div>
              <div style="font-size:9.1px;line-height:1.38;color:{PAL['navy']};">
                <b style="color:{PAL['teal']};display:block;font-family:'Montserrat',sans-serif;font-size:9.6px;margin-bottom:3px;">PROYEKSI MANFAAT &amp; MITIGASI RISIKO</b>
                • <b>+2,36× kasus/hari (Jateng):</b> rentang 500 skenario 1,9–2,7×; dikalibrasi di <i>pilot</i>.<br/>
                • <b>Hemat 3–4× tes TCM (CAD):</b> wajib validasi klinis Indonesia (TBScreen.AI/CAD4TB).<br/>
                • <b>Bias kota &gt;100%:</b> baca kinerja per kawasan layanan (Solo Raya 70%).<br/>
                • <b>Celah ganda:</b> skrining + PMO serentak di Papua Pegunungan (23/100 sembuh).
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="sol-bot-grid">
        <div class="sub-box" style="border-color:{PAL['border']};">
          <div class="sub-hdr h-teal"><span>SIMULASI ALOKASI 4 UNIT RONTGEN JATENG</span><span>MEDIAN 2,36×</span></div>
          {opt}
        </div>
        <div class="sub-box" style="border-color:{PAL['border']};">
          <div class="sub-hdr h-navy"><span>SIMULASI EFISIENSI TRIASE CAD (PREV. 1%)</span><span>HEMAT 3–4× TCM</span></div>
          {cad}
        </div>
        <div class="concl-teal">
          <h4>KESIMPULAN &amp; BATAS KLAIM JUJUR</h4>
          <p><b>±241 ribu kasus TB hilang tiap tahun</b> bukan soal kemiskinan, melainkan deteksi yang belum tepat sasaran. <b>TEMU-TB</b> memadukan peta tahan ketidakpastian, jadwal rontgen keliling per kawasan, triase AI rekomendasi WHO, dan pelacakan obat hingga tuntas. Angka optimasi (+139%) &amp; efisiensi TCM (3–4×) bersifat simulasi ilustratif dan wajib dikalibrasi melalui validasi klinis &amp; <i>pilot</i> lapangan.</p>
          <div style="margin-top:8px;padding-top:7px;border-top:1px solid rgba(184,236,234,0.3);font-size:8.7px;color:{PAL['ice']};font-weight:600;">Alur T·E·M·U: Telusuri Peta → Evaluasi Kawasan → Mobilisasi Rontgen &amp; CAD → Ukur Tuntas Obat</div>
        </div>
      </div>
    </section>
  </div>

  {footer}
</div>
</body>
</html>'''


def main():
    d = TBData()
    for name, fn in [
        ("03_TEMU_TB_HighContrast_Magazine_DarkBand", build_poster_03),
        ("04_TEMU_TB_DualTone_Systems_Atlas", build_poster_04),
    ]:
        html_path = OUT_DIR / f"{name}.html"
        png_path = OUT_DIR / f"{name}.png"
        html_path.write_text(fn(d), encoding="utf-8")
        sz, dims = render_html_to_a3_png(html_path, png_path)
        print(f"[OK] {png_path.name}: {dims[0]}x{dims[1]} px, {sz/1024/1024:.2f} MB")


if __name__ == "__main__":
    main()
