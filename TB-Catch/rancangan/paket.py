"""Rakit paket lengkap TB Catch. Jalankan: python -X utf8 TB-Catch/rancangan/paket.py
Keluaran publik  : TB-Catch/paket_lengkap (karya, aset Figma, analisis, dokumen).
Keluaran pribadi : "Berkas Pendaftaran/Kirim" (ZIP lomba; memuat surat orisinalitas, jadi tidak ikut git).
Aset Figma dibuat oleh draf/figma.py + SVGO; skrip ini tidak menyentuhnya."""
import shutil,zipfile
from pathlib import Path
from PIL import Image
D=Path(__file__).resolve().parent; R=D.parents[1]; P=D.parent/'paket_lengkap'; KODE='KIS_015_49-51'
def salin(asal,tujuan): tujuan.parent.mkdir(parents=True,exist_ok=True); shutil.copy2(asal,tujuan)
karya,des=D/f'KIS_Karya_{KODE}.png',D/f'KIS_Deskripsi_{KODE}.pdf'
Image.MAX_IMAGE_PIXELS=None; g=Image.open(karya); assert g.size==(3508,4961) and round(g.info['dpi'][0])==300,(g.size,g.info.get('dpi')); assert karya.read_bytes()==(D/'draf/TB_Catch.png').read_bytes(),'PNG resmi belum sama dengan draf'
for f in (karya,des): salin(f,P/'01_karya'/f.name)
for f in (D/'Rancangan_Cerita_TB_Catch.docx',D/f'KIS_Deskripsi_{KODE}.docx'): salin(f,P/'04_dokumen_editable'/f.name)
# analisis: susunan folder asli dipertahankan supaya skrip berjalan tanpa diubah
A=P/'03_analisis_statistik'; T=A/'TB-Catch/rancangan'; N=R/'analysis'
for f in ('analisis.py','perkuat.py','uji_model.py','uji_serangan.py'): salin(D/f,T/f)
for f in [*(D/'data').rglob('*'),*(D/'gambar').glob('*')]:
    if f.is_file(): salin(f,T/f.relative_to(D))
for pola in ('modeling_v2/*.py','data/processed/tb_*.csv','data/processed/v2/*','data/raw_gonogo/tb/*','data/shared/indo_38_prov.geojson','gonogo/siapkan_data_tb.py','gonogo/uji_paradoks_tb.py','gonogo/latih_cad_tbx11k.py','03_TB_KASUS_HILANG_EndToEnd.ipynb','exports/tb_kasus_hilang.json','figures/tb_*.png'):
    L=[f for f in N.glob(pola) if f.is_file()]; assert L,pola; [salin(f,A/'analysis'/f.relative_to(N)) for f in L]
# ZIP lomba: pedoman hal. 9, tiga berkas, paling besar 15 MB
K=R/'Berkas Pendaftaran/Kirim'; K.mkdir(parents=True,exist_ok=True); surat=K/f'KIS_Orisinalitas_{KODE}.pdf'; ada=surat.exists()
for z in K.glob(f'KIS_{KODE}*.zip'): z.unlink()
Z=K/f"KIS_{KODE}{'' if ada else '_BELUM_LENGKAP'}.zip"
with zipfile.ZipFile(Z,'w',zipfile.ZIP_DEFLATED) as z: [z.write(f,f.name) for f in ([karya,des]+([surat] if ada else []))]
with zipfile.ZipFile(Z) as z: assert z.testzip() is None
assert Z.stat().st_size<=15e6; print(Z.name,round(Z.stat().st_size/1e6,2),'MB','| surat orisinalitas:','ada' if ada else 'BELUM ADA'); print('paket_lengkap',sum(f.is_file() for f in P.rglob('*')),'berkas',round(sum(f.stat().st_size for f in P.rglob('*') if f.is_file())/1e6,1),'MB')
