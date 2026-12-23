"""Validasi silang data, galeri offline, keluaran cetak dan dokumen."""
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZipFile,ZIP_DEFLATED
import csv,json,struct,os
from playwright.sync_api import sync_playwright
import pymupdf
root=Path(__file__).resolve().parent
os.chdir(root)
rows=lambda f:list(csv.DictReader(Path(f).read_text('utf-8-sig').splitlines()))
bps={r['provinsi']:(int(r['tc_2025']),int(r['tsr_2025'])) for r in rows('sumber/BPS_2025.csv')}
assert len(bps)==39 and bps.pop('Indonesia')==(79,85)
d=json.loads(Path('data/ringkasan.json').read_text('utf8'))
assert {r['provinsi']:(r['tc_2025'],r['tsr_2025']) for r in d['provinsi']}==bps
assert (d['sama'],d['lebar'],d['ambang'])==(19,5,2)
a,b=d['model'][1],d['model'][4]
assert round(100*(1-b['kasus']/a['kasus']),2)==1.54
assert (a['prioritas'],b['prioritas'],b['jangkauan'])==(6,7,10)
assert round(b['kasus']/d['model'][0]['kasus'],2)==1.85
aplikasi=json.loads((root.parent/'prototype-tb/src/lib/tb-catch.json').read_text('utf8'))
assert aplikasi['model']==d['model']
posters=sorted(Path('poster').glob('*.png'))
assert len(posters)==5 and len(list(Path('aset').glob('*.png')))==10
for f in posters+list(Path('aset').glob('*.png')):
    raw=f.read_bytes()
    wh=struct.unpack('>II',raw[16:24])
    if f in posters:assert wh==(3508,4961)
    assert raw[37:41]==b'pHYs' and struct.unpack('>IIB',raw[41:50])==(11811,11811,1)
    tree=ET.parse(f.with_suffix('.svg'))
    if f in posters:
        txt=' '.join(tree.getroot().itertext())
        for s in ('TB Catch','80%','Sulawesi Barat','Maluku Utara','14%','15,6%','1.408','2.602','2.643','1,54%','860.814','Simulasi','Semarang','2025'):
            assert s in txt,(f,s)
    print(f,wh)
for name,n in [('Blueprint',8),('Deskripsi',2)]:
    with pymupdf.open(name+'.pdf') as pdf:
        print(name,len(pdf))
        assert len(pdf)==n and all(pg.get_text().strip() for pg in pdf)
        if name=='Deskripsi': assert 150<=len(pdf[1].get_text().split())-11<=300
    with ZipFile(name+'.docx') as z: assert z.testzip() is None
with sync_playwright() as p:
    browser=p.chromium.launch(channel='chrome',headless=True)
    page=browser.new_page()
    page.goto((root/'Galeri.html').as_uri())
    assert page.locator('nav button').count()==6
    for k in range(6):
        page.locator('nav button').nth(k).click()
        page.evaluate('Promise.all(Array.from(document.images, im=>im.decode()))')
        assert page.locator('figure').count()==(5 if k==5 else 1)
    browser.close()
with ZipFile('Paket_TB_Catch.zip','w',ZIP_DEFLATED,compresslevel=5) as z:
    for f in sorted(root.rglob('*')):
        if not f.is_file() or f.suffix not in {'.md','.docx','.pdf','.json','.py','.mjs','.svg','.png','.html','.csv','.jpg'} or f.name.startswith('~'): continue
        if f.parent.name=='preview' and f.suffix!='.jpg':continue
        z.write(f,'TB-Catch/'+f.relative_to(root).as_posix())
with ZipFile('Paket_TB_Catch.zip') as z:assert z.testzip() is None
print('Validasi selesai. Paket kerja',Path('Paket_TB_Catch.zip').stat().st_size)
