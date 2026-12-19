"""
Build & render TEMU-TB Infographic Poster 05 (A3 Portrait, 3508x4960 px @ 300 DPI):
  - Poster 05: Warm Humanist Illustrated Public-Health Dashboard
    (Hero Crowd-vs-X-Ray Art + Punchy KPI Donuts & Top-5 Missing Leaderboard + Overlapping Dual Mockups + T-E-M-U Track)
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
    svg_hero_crowd_xray,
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


def build_poster_05(d: TBData) -> str:
    """Poster 05: Warm Humanist Illustrated Public-Health Dashboard."""
    qr = svg_qr_code("https://anavafest.com/kis21-temu-tb-data-notebook", size=102, fg=PAL["navy"], bg="#FFFFFF")
    logo = svg_temutb_logo(54)
    sdgs = svg_sdg_badges_tb(42, gap=5)
    footer = svg_anava21_footer_tb(1754, 68, team_code="KIS21-TEMUTB")
    hero_art = svg_hero_crowd_xray(395, 178)

    d95 = svg_donut(94.7, PAL["crimson"], 114, "95%", "Prov <90%", "#F5DCE0", PAL["navy"], 12)
    d70 = svg_donut(69.6, PAL["teal"], 114, "70%", "Hemat TCM", "#D6EFEE", PAL["navy"], 12)

    who25 = svg_who_25yr_gap(d, 565, 224, "light", "p5_w")
    strip38 = svg_tc_38prov_strip(d, 565, 162, "light")
    scat = svg_paradox_scatter(d, 495, 240, "light")
    mc6 = svg_montecarlo_top6(d, 480, 198, "light")
    indo_map = svg_indonesia_tb_map(d, 690, 286, "light", True, "p5_m")
    opt = svg_jateng_optimization(560, 184, "light")
    cad = svg_cad_efficiency(560, 184, "light")
    casc = svg_cascade_3regions(404, 154, "light")

    ph_1 = svg_phone_mockup_tb("peta", 198, 376)
    ph_2 = svg_phone_mockup_tb("rute", 214, 404)

    # Top-5 lowest TC (highest missing share) leaderboard from verified 2025 BPS data
    top5 = [
        ("1", "Papua Pegunungan", "59% hilang", "TC 41% · TSR 56% · Dua Celah Ekstrem", 59, PAL["crimson_dk"]),
        ("2", "Bengkulu", "52% hilang", "TC 48% · IPM 75,7 · Kaya Tapi Hilang", 52, PAL["crimson"]),
        ("3", "Kepulauan Riau", "50% hilang", "TC 50% · IPM 80,5 (#4) · Kaya Tapi Hilang", 50, PAL["crimson"]),
        ("4", "Kalimantan Timur", "48% hilang", "TC 52% · IPM 79,4 · Kaya Tapi Hilang", 48, PAL["rose"]),
        ("5", "Papua", "42% hilang", "TC 58% · TSR 75% · Terpencil–Miskin", 42, PAL["amber"]),
    ]
    lb_rows = []
    for rk, nm, val, sub, pct, col in top5:
        lb_rows.append(
            f'<div class="lb-item">'
            f'<div class="lb-rk" style="background:{col};">{rk}</div>'
            f'<div style="flex:1;">'
            f'<div style="display:flex;justify-content:space-between;align-items:baseline;">'
            f'<span class="lb-nm">{nm}</span><span class="lb-val" style="color:{col};">{val}</span></div>'
            f'<div class="lb-track"><div class="lb-fill" style="width:{pct*1.45:.0f}%;background:{col};"></div></div>'
            f'<div class="lb-sub">{sub}</div>'
            f'</div></div>'
        )

    return f'''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"/>
<title>TEMU-TB — Poster 05 (Humanist Illustrated Dashboard)</title>
<style>
{font_face_css()}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
html, body {{
  width: 1754px; height: 2480px; overflow: hidden;
  background: #F4F9F9;
  font-family: 'Poppins', sans-serif;
  color: {PAL['navy']};
  -webkit-font-smoothing: antialiased;
}}
.page {{
  width: 1754px; height: 2480px; display: flex; flex-direction: column;
  background: linear-gradient(180deg, #F3FAFA 0%, #FFFFFF 34%, #F6F9FA 100%);
}}

.hero-5 {{
  padding: 18px 32px 12px; display: grid; grid-template-columns: 1fr 415px; gap: 18px; align-items: center;
  background: linear-gradient(105deg, #EFF8F8 0%, #FFFFFF 55%, #FDF4F5 100%);
  border-bottom: 1.5px solid {PAL['border']};
}}
.h5-top {{ display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }}
.h5-brand {{ display: flex; align-items: center; gap: 12px; }}
.h5-brand h1 {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 38px; color: {PAL['teal']}; line-height: 1; }}
.h5-brand .h5-sub {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 19px; color: {PAL['navy']}; margin-top: 2px; }}
.h5-chips {{ text-align: right; }}
.h5-chip {{
  display: inline-block; background: {PAL['navy']}; color: {PAL['ice']};
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10.5px;
  padding: 5px 14px; border-radius: 999px; letter-spacing: 0.6px;
}}
.h5-prelude {{
  background: #FFFFFF; border: 1.5px solid {PAL['border']}; border-left: 5px solid {PAL['crimson']};
  border-radius: 11px; padding: 10px 14px; font-size: 11.7px; line-height: 1.42; color: {PAL['navy']};
}}
.h5-prelude b {{ color: {PAL['crimson']}; }}

.urg-strip {{
  margin: 10px 26px 0; background: {PAL['navy']}; color: #fff; border-radius: 11px;
  padding: 8px 16px; display: flex; align-items: center; gap: 14px; font-size: 11.4px; line-height: 1.38;
}}
.urg-strip b {{ color: #FFD7A3; }}

.main-5 {{ flex: 1; padding: 14px 26px 12px; display: flex; flex-direction: column; gap: 14px; }}

/* TOP KPI DASHBOARD BAND */
.kpi-band {{
  background: #FFFFFF; border: 1.5px solid {PAL['border']}; border-radius: 16px;
  padding: 13px 16px; display: grid; grid-template-columns: 495px 625px 1fr; gap: 16px;
  box-shadow: 0 4px 14px rgba(11,37,56,0.05);
}}
.don-stack {{ display: flex; flex-direction: column; justify-content: space-between; gap: 10px; }}
.don-card {{
  display: flex; align-items: center; gap: 14px; background: #FAFDFD;
  border: 1.2px solid {PAL['border']}; border-radius: 12px; padding: 8px 12px;
}}
.don-card h4 {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 12px; color: {PAL['crimson']}; }}
.don-card.dc2 h4 {{ color: {PAL['teal']}; }}
.don-card p {{ font-size: 10.1px; line-height: 1.35; color: {PAL['navy']}; margin-top: 3px; }}

.lb-box h3 {{ text-align: center; font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 13.5px; color: {PAL['navy']}; }}
.lb-box .lb-meta {{ text-align: center; font-size: 9.4px; color: {PAL['muted']}; margin-bottom: 8px; }}
.lb-item {{ display: flex; align-items: center; gap: 10px; margin-bottom: 7px; }}
.lb-rk {{
  width: 24px; height: 24px; border-radius: 50%; color: #fff; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center; font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 11px;
}}
.lb-nm {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10.6px; color: {PAL['navy']}; }}
.lb-val {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 11.4px; }}
.lb-track {{ height: 7px; background: #E6EEF2; border-radius: 4px; margin: 2px 0; overflow: hidden; }}
.lb-fill {{ height: 100%; border-radius: 4px; }}
.lb-sub {{ font-size: 8.6px; color: {PAL['muted']}; }}

.kpi-right {{ display: flex; flex-direction: column; justify-content: space-between; gap: 8px; }}
.kr-card {{ border-radius: 12px; padding: 10px 13px; text-align: center; border: 1.3px solid {PAL['border']}; }}
.kr-card.k1 {{ background: #FDF3F4; border-color: #EBC3C9; }}
.kr-card.k2 {{ background: #EEF8F8; border-color: #B7DDE0; }}
.kr-card.k3 {{ background: {PAL['navy']}; color: #fff; border-color: {PAL['navy']}; text-align: left; display: flex; justify-content: space-between; align-items: center; }}
.kr-lbl {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 9.2px; letter-spacing: 0.5px; color: {PAL['crimson']}; }}
.kr-big {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 27px; line-height: 1.08; margin: 2px 0; }}
.kr-sub {{ font-size: 9.2px; color: {PAL['muted']}; line-height: 1.3; }}

/* MIDDLE ANALYTICAL BENTO */
.mid-grid {{ display: grid; grid-template-columns: 600px 1fr; gap: 14px; }}
.panel {{
  background: #FFFFFF; border: 1.4px solid {PAL['border']}; border-radius: 15px; padding: 12px 15px;
  box-shadow: 0 3px 10px rgba(11,37,56,0.04);
}}
.p-bar {{
  display: flex; align-items: center; justify-content: space-between;
  background: {PAL['navy']}; color: #fff; margin: -12px -15px 9px; padding: 7px 14px;
  border-radius: 13px 13px 0 0; font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 11.4px;
}}
.p-bar.c {{ background: {PAL['crimson']}; }}
.p-bar.t {{ background: {PAL['teal']}; }}
.p-bar span.b {{ font-family: 'PlexMono', monospace; font-size: 9.4px; opacity: 0.9; }}

.mini-2 {{ display: grid; grid-template-columns: 1fr 1fr; gap: 9px; margin-top: 7px; }}
.m2-c {{ border-radius: 9px; padding: 7px 10px; font-size: 9.4px; line-height: 1.33; }}
.m2-c.a {{ background: #FDF2F4; border-left: 4px solid {PAL['crimson']}; }}
.m2-c.b {{ background: #EEF8F8; border-left: 4px solid {PAL['navy']}; }}
.m2-c h5 {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 9.6px; margin-bottom: 2px; }}

/* BOTTOM ILLUSTRATED ACTION HUB */
.hub {{
  flex: 1; background: #FFFFFF; border: 2px solid {PAL['teal']}; border-radius: 16px;
  padding: 13px 16px; display: grid; grid-template-columns: 510px 410px 1fr; gap: 15px;
}}
.step-track {{ display: flex; flex-direction: column; gap: 11px; margin-top: 10px; }}
.st-row {{
  display: flex; align-items: flex-start; gap: 11px; background: #F5FAFA;
  border: 1.2px solid {PAL['border']}; border-radius: 11px; padding: 10px 12px;
}}
.st-let {{
  width: 36px; height: 36px; border-radius: 9px; flex-shrink: 0; color: #fff;
  display: flex; align-items: center; justify-content: center; font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 16px;
}}
.st-row h5 {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 11.2px; color: {PAL['navy']}; }}
.st-row p {{ font-size: 9.7px; color: {PAL['muted']}; line-height: 1.38; margin-top: 2px; }}

.dual-phones {{
  display: flex; align-items: center; justify-content: center; margin: 12px 0 8px;
}}
.dp-1 {{ margin-right: -18px; transform: rotate(-3deg); }}
.dp-2 {{ z-index: 2; transform: rotate(2deg); }}

.impact-list {{ display: flex; flex-direction: column; gap: 10px; margin-top: 10px; }}
.imp-item {{
  display: flex; align-items: flex-start; gap: 10px; background: #F6FAFA;
  border: 1.2px solid {PAL['border']}; border-radius: 10px; padding: 10px 12px;
}}
.imp-b {{
  width: 30px; height: 30px; border-radius: 8px; background: {PAL['teal']}; color: #fff; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center; font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 14px;
}}
.imp-item h5 {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10.8px; color: {PAL['navy']}; }}
.imp-item p {{ font-size: 9.6px; color: {PAL['muted']}; line-height: 1.38; margin-top: 2px; }}

.bot-concl {{
  margin-top: 10px; background: {PAL['navy']}; color: #fff; border-radius: 12px;
  padding: 12px 14px; display: flex; align-items: center; gap: 12px;
}}
.bot-concl h5 {{ font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 11.4px; color: #FFD7A3; margin-bottom: 4px; }}
.bot-concl p {{ font-size: 10.0px; line-height: 1.42; color: #E4F5F8; }}
</style>
</head>
<body>
<div class="page">
  <header class="hero-5">
    <div>
      <div class="h5-top">
        <div class="h5-brand">
          {logo}
          <div>
            <h1>TEMU-TB</h1>
            <div class="h5-sub">Yang Tak Terhitung: Memetakan Kasus TB Hilang &amp; Mengirim Rontgen ke Tempat Tepat</div>
          </div>
        </div>
        <div class="h5-chips">
          <div class="h5-chip">KIS ANAVA #21 · FMIPA UGM</div>
          <div style="font-size:9.6px;font-weight:700;color:{PAL['teal']};margin-top:4px;">SUBTEMA: SOCIAL INEQUALITY · KIS21-TEMUTB</div>
        </div>
      </div>
      <div class="h5-prelude">
        Tahun 2024, Indonesia menemukan <b>839 ribu penderita TB</b>—rekor tertinggi sepanjang 25 tahun catatan WHO. Namun di balik capaian itu, <b>±241 ribu orang per tahun</b> tetap tak terhitung, batuk berminggu-minggu, dan menularkan tanpa pernah masuk layanan. Menutup celah ini dimulai dari memetakan di mana pencarian masih pasif.
      </div>
    </div>
    <div style="display:flex;justify-content:flex-end;">{hero_art}</div>
  </header>

  <div class="urg-strip">
    {sdgs}
    <div><b>WHO Global TB Programme 2024</b> memperkirakan <b>1,08 juta kasus TB</b> di Indonesia (rentang 905 rb–1,23 jt) dan <b>126 ribu kematian (~345 jiwa/hari)</b>—menyumbang <b>10% celah notifikasi global</b>. Data BPS 2025 membuktikan hanya <b>2 dari 38 provinsi</b> yang mencapai target penemuan 90%, dan ketimpangannya menetap (<b>ρ = 0,95</b>).</div>
  </div>

  <main class="main-5">
    <!-- TOP KPI DASHBOARD -->
    <section class="kpi-band">
      <div class="don-stack">
        <div class="don-card">
          {d95}
          <div>
            <h4>Provinsi Belum Capai Target 90%</h4>
            <p><b>36 dari 38 provinsi</b> (94,7%) pada 2025 masih di bawah target penemuan 90%—termasuk <b>9 provinsi ber-IPM tinggi</b> (“kaya tapi hilang”) seperti Kepri (50%) &amp; Kaltim (52%).</p>
          </div>
        </div>
        <div class="don-card dc2">
          {d70}
          <div>
            <h4>Hemat Tes TCM via Triase CAD</h4>
            <p>Dalam simulasi ilustratif (prev. 1%), triase rontgen+CAD (sens 90%) memangkas kebutuhan tes TCM <b>70%</b> (<b>3–4× lebih hemat/kasus</b>; hingga 83% pada sens 80%).</p>
          </div>
        </div>
      </div>

      <div class="lb-box">
        <h3>Top 5 Provinsi Porsi Kasus Hilang Tertinggi (BPS 2025)</h3>
        <div class="lb-meta">Porsi hilang = 100% − Treatment Coverage (TC) · Nasional TC 79%, TSR 85% · 46% Ketimpangan Antarwilayah (Theil)</div>
        {"".join(lb_rows)}
        <div style="display:flex;justify-content:space-between;font-size:8.7px;font-weight:700;color:{PAL['teal']};margin-top:4px;padding-top:4px;border-top:1px dashed {PAL['border']};">
          <span>Monte Carlo 20k (volume absolut 2022): Jatim &amp; Jateng konsisten Top-5 (P ≥ 99%)</span>
          <span>38 Prov · ρ(24–25) = 0,95</span>
        </div>
      </div>

      <div class="kpi-right">
        <div class="kr-card k1">
          <div class="kr-lbl">CELAH NOTIFIKASI NASIONAL (WHO 2024)</div>
          <div class="kr-big" style="color:{PAL['crimson']};">±241 rb/thn</div>
          <div class="kr-sub">Rentang 66–391 ribu · Akumulasi <b>3,80 juta kasus</b> (2015–2024) · Butuh +133 rb/thn ke target 90%</div>
        </div>
        <div class="kr-card k2">
          <div class="kr-lbl" style="color:{PAL['teal']};">OPTIMASI RONTGEN KELILING JATENG (SIMULASI)</div>
          <div class="kr-big" style="color:{PAL['teal']};">2,36× Kasus</div>
          <div class="kr-sub"><b>1.198 vs 502 kasus (+139%)</b> · Rentang 500 skenario 1,9–2,7× · Kab. Klaten 30% &amp; Solo Raya 70%</div>
        </div>
        <div class="kr-card k3">
          <div>
            <div style="font-family:'Montserrat',sans-serif;font-weight:800;font-size:9.4px;color:{PAL['ice']};">PLOT TWIST: BUKAN SOAL KEMISKINAN</div>
            <div style="font-size:8.8px;color:#D5EEF2;margin-top:2px;">Korelasi TC vs IPM &amp; Kemiskinan nyaris nol</div>
          </div>
          <div style="text-align:right;font-family:'PlexMono',monospace;font-weight:700;font-size:11.5px;color:#FFD7A3;">
            ρ IPM = −0,03<br/>ρ P0 = −0,11
          </div>
        </div>
      </div>
    </section>

    <!-- MIDDLE ANALYTICAL BENTO -->
    <section class="mid-grid">
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div class="panel">
          <div class="p-bar c"><span>25 Tahun Celah WHO &amp; Disparitas 38 Provinsi</span><span class="b">2000–2025</span></div>
          {who25}
          <div style="margin-top:4px;">{strip38}</div>
        </div>
        <div class="panel" style="flex:1;">
          <div class="p-bar t"><span>Simulasi Alokasi Jawa Tengah (4 Unit) &amp; Efisiensi CAD</span><span class="b">35 KAB/KOTA · PREV. 1%</span></div>
          {opt}
          <div style="margin-top:5px;">{cad}</div>
          <div style="margin-top:6px;background:#F3F8FA;border-left:4px solid {PAL['navy']};border-radius:7px;padding:6px 9px;font-size:9.3px;line-height:1.33;">
            <b>Jangkar Hukum &amp; Global:</b> Perpres RI No. 67/2021 (eliminasi TB 2030 &amp; target TC 90%) + rekomendasi WHO atas triase CAD (usia ≥15 tahun).
          </div>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:12px;">
        <div class="panel">
          <div class="p-bar"><span>Plot Twist 9 Provinsi “Kaya Tapi Hilang” &amp; Uji Penyebut Monte Carlo</span><span class="b">38 PROV · 20.000 SKENARIO</span></div>
          <div style="display:grid;grid-template-columns:505px 1fr;gap:10px;align-items:center;">
            <div>{scat}</div>
            <div>
              {mc6}
              <p style="font-size:9.1px;color:{PAL['muted']};line-height:1.32;margin-top:3px;">16 dari 34 provinsi (47%) menampung 80% kasus hilang 2022; peringkat Sumut berayun 2–19 saat penyebut diuji ulang.</p>
            </div>
          </div>
        </div>

        <div class="panel" style="flex:1;">
          <div class="p-bar"><span>Peta 38 Provinsi Porsi Kasus Hilang, 4 Klaster K-Means &amp; Dua Mini-Kasus</span><span class="b">MORAN'S I = 0,14</span></div>
          <div style="display:grid;grid-template-columns:695px 1fr;gap:12px;align-items:center;">
            {indo_map}
            <div style="font-size:9.3px;line-height:1.38;display:flex;flex-direction:column;gap:6px;">
              <div style="border-left:3.5px solid {PAL['crimson']};padding-left:7px;"><b>K1 · Penemuan Rendah, Obat Baik (25 prov):</b> 40,8% penduduk · med TC 65%, TSR 84%, IPM 74,9 (termasuk 9 prov kaya-hilang).</div>
              <div style="border-left:3.5px solid {PAL['teal']};padding-left:7px;"><b>K2 · Penemuan Tinggi (7 prov):</b> Jawa–Bali (57,1% pdk) · med TC 84% · namun Jatim &amp; Jateng tinggi volume absolut.</div>
              <div style="border-left:3.5px solid {PAL['amber']};padding-left:7px;"><b>K3 · Terpencil–Miskin (5 prov):</b> Tanah Papua non-Peg. · med TSR 75%, P0 19,7%.</div>
              <div style="border-left:3.5px solid {PAL['crimson_dk']};padding-left:7px;"><b>K4 · Dua Celah Ekstrem (1 prov):</b> Papua Pegunungan · TC 41%, TSR 56% · hanya 23/100 sembuh.</div>
            </div>
          </div>
          <div class="mini-2">
            <div class="m2-c a"><h5 style="color:{PAL['crimson']};">MINI-KASUS KEPULAUAN RIAU (KAYA TAPI HILANG)</h5>IPM <b>80,5</b> &amp; kemiskinan hanya 4,4%, namun penemuan TB baru <b>50%</b> (41/100 sembuh)—membuktikan kasus hilang dipicu sistem deteksi pasif.</div>
            <div class="m2-c b"><h5 style="color:{PAL['navy']};">MINI-KASUS PAPUA PEGUNUNGAN (DUA CELAH EKSTREM)</h5>TC <b>41%</b> &amp; TSR <b>56%</b> (baru <b>23/100</b> sembuh; nasional 67/100)—memerlukan rontgen portabel tanpa HP warga sekaligus PMO &amp; logistik obat.</div>
          </div>
        </div>
      </div>
    </section>

    <!-- BOTTOM ILLUSTRATED ACTION HUB -->
    <section class="hub">
      <div>
        <div class="p-bar t" style="margin:-13px -16px 8px;border-radius:14px 14px 0 0;"><span>Fitur &amp; Alur Kerja T · E · M · U</span><span class="b">4 LANGKAH AKSI</span></div>
        <div class="step-track">
          <div class="st-row"><div class="st-let" style="background:{PAL['crimson']};">T</div><div><h5>TEMU-Peta · Telusuri Celah Resmi</h5><p>Petakan 38 prov &amp; kab/kota memakai TC BPS/Kemenkes + uji ketidakpastian penyebut Monte Carlo 20.000 skenario.</p></div></div>
          <div class="st-row"><div class="st-let" style="background:{PAL['amber']};">E</div><div><h5>Evaluasi Kawasan · Funnel Plot</h5><p>Pisahkan wilayah tertinggal nyata (Klaten 30%) dari bias lokasi faskes kota (&gt;100%); baca kinerja per kawasan (Solo Raya 70%).</p></div></div>
          <div class="st-row"><div class="st-let" style="background:{PAL['teal']};">M</div><div><h5>TEMU-Rute &amp; TEMU-Baca · Mobilisasi CAD</h5><p>Jadwalkan mobil rontgen keliling ke kawasan hasil tertinggi/hari, sasar kontak serumah &amp; DM, triase cepat dengan CAD.</p></div></div>
          <div class="st-row"><div class="st-let" style="background:{PAL['navy']};">U</div><div><h5>TEMU-Lacak · Ukur Hingga Sembuh</h5><p>Kawal setiap abnormal ke TCM &amp; tuntas pengobatan (PMO), validasi CAD lokal (TBScreen.AI UGM), &amp; mutakhirkan peta bulanan.</p></div></div>
        </div>
        <div style="margin-top:11px;background:#F4F8FA;border:1.2px solid {PAL['border']};border-radius:10px;padding:10px 12px;font-size:9.4px;line-height:1.42;">
          <b style="color:{PAL['teal']};display:block;font-family:'Montserrat',sans-serif;margin-bottom:3px;">SINERGI 4 STAKEHOLDER</b>
          • <b>Kemenkes (P2P) &amp; Dinkes:</b> Pemilik dasbor SITB &amp; jadwal rute mobil rontgen.<br/>
          • <b>Puskesmas &amp; Kader TB:</b> Mobilisasi kontak serumah, DM, lansia, &amp; PMO.<br/>
          • <b>BPJS &amp; Program CKG:</b> Integrasi rontgen CAD ke Cek Kesehatan Gratis.<br/>
          • <b>Kampus (TBScreen.AI UGM):</b> Validasi klinis lokal &amp; kalibrasi ambang CAD.
        </div>
        <div style="margin-top:9px;background:#FDF4F5;border:1.2px solid #EBC4CA;border-radius:10px;padding:9px 12px;font-size:9.1px;line-height:1.38;">
          <b style="color:{PAL['crimson']};display:block;font-family:'Montserrat',sans-serif;margin-bottom:2px;">STUDI KASUS KAWASAN SOLO RAYA (35 KAB/KOTA JATENG)</b>
          Kab. Klaten baru menemukan <b>30%</b> (outlier funnel plot 99,8%) sementara 6 kota &gt;100% akibat lokasi faskes; gabungan Solo Raya tetap <b>70%</b>—menegaskan jadwal wajib berbasis kawasan.
        </div>
      </div>

      <div style="display:flex;flex-direction:column;justify-content:space-between;align-items:center;">
        <div class="dual-phones">
          <div class="dp-1">{ph_1}</div>
          <div class="dp-2">{ph_2}</div>
        </div>
        <div style="width:100%;background:#F5F9FA;border:1.2px solid {PAL['border']};border-radius:11px;padding:9px 11px;">
          <div style="font-family:'Montserrat',sans-serif;font-weight:800;font-size:9.6px;color:{PAL['navy']};margin-bottom:4px;">DUA CELAH BERBEDA: DITEMUKAN ≠ DISEMBUHKAN</div>
          {casc}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="background:#EEF8F8;border:1.3px solid #B5DCDD;border-radius:11px;padding:9px 12px;font-size:10px;line-height:1.36;">
            <b style="color:{PAL['teal']};">TEMU-TB — Cari di Tempat Tepat, Baca dengan Cepat:</b> Dasbor keputusan Dinkes yang menyatukan peta prioritas tahan ketidakpastian, jadwal rontgen keliling, triase AI rekomendasi WHO, dan rantai tindak lanjut obat.
          </div>
          <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:12px;color:{PAL['navy']};margin-top:8px;">Dampak Utama &amp; Mitigasi (T · E · M)</div>
          <div class="impact-list">
            <div class="imp-item"><div class="imp-b">T</div><div><h5>Terarah &amp; Produktif (+139% di Simulasi Jateng)</h5><p>Median 2,36× lebih banyak kasus ditemukan dibanding alokasi proporsional penduduk (rentang 500 skenario 1,9–2,7×; dikalibrasi saat <i>pilot</i>).</p></div></div>
            <div class="imp-item"><div class="imp-b" style="background:{PAL['navy']};">E</div><div><h5>Efisien pada Lab TCM (Hemat 3–4× Tes/Kasus)</h5><p>Triase CAD memangkas beban tes TCM (simulasi ilustratif) dan ambang skornya bisa digeser harian; validasi lokal wajib sebelum klaim klinis.</p></div></div>
            <div class="imp-item"><div class="imp-b" style="background:{PAL['crimson']};">M</div><div><h5>Merata Tanpa Bergantung HP Pasien</h5><p>Menjangkau kawasan tertinggal &amp; 9 provinsi kaya-hilang; khusus Papua Pegunungan (TSR 56%) wajib dipadukan dengan PMO &amp; logistik obat.</p></div></div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;font-size:8.6px;line-height:1.28;">
            <div style="background:#F0F8F8;border-radius:8px;padding:6px 8px;border:1px solid {PAL['border']};"><b style="color:{PAL['teal']};">SWOT RINGKAS:</b> S: WHO CAD &amp; statistik jujur · O: CKG &amp; TBScreen.AI UGM · W: penyebut rapuh &amp; demo 1 prov · T: stigma &amp; antrean TCM.</div>
            <div style="background:#FDF4F5;border-radius:8px;padding:6px 8px;border:1px solid #EBC4CA;"><b style="color:{PAL['crimson']};">MITIGASI KUNCI:</b> Baca kab/kota per kawasan (Solo Raya); tampilkan interval ketidakpastian; cegah overdiagnosis tanpa konfirmasi lab TCM.</div>
          </div>
        </div>
        <div class="bot-concl">
          <div style="flex:1;">
            <h5>Kesimpulan</h5>
            <p>±241 ribu penderita TB hilang tiap tahun bukan karena kemiskinan, melainkan pencarian yang belum tepat sasaran. <b>TEMU-TB</b> mengubah data menjadi jadwal mobil rontgen, triase AI, dan rujukan hingga sembuh.</p>
          </div>
          <div style="text-align:center;flex-shrink:0;">
            {qr}
            <div style="font-size:7.2px;color:{PAL['ice']};margin-top:2px;font-family:'PlexMono',monospace;">DATA &amp; AUDIT</div>
          </div>
        </div>
      </div>
    </section>
  </main>

  {footer}
</div>
</body>
</html>'''


def main():
    d = TBData()
    name = "05_TEMU_TB_Humanist_Illustrated_Dashboard"
    html_path = OUT_DIR / f"{name}.html"
    png_path = OUT_DIR / f"{name}.png"
    html_path.write_text(build_poster_05(d), encoding="utf-8")
    sz, dims = render_html_to_a3_png(html_path, png_path)
    print(f"[OK] {png_path.name}: {dims[0]}x{dims[1]} px, {sz/1024/1024:.2f} MB")


if __name__ == "__main__":
    main()
