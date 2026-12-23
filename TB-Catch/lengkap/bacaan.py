"""Susun uraian beranotasi untuk diskusi tim dan pemeriksaan sumber."""
from pathlib import Path
from html import escape
import os, re, json,base64
import pymupdf
from playwright.sync_api import sync_playwright
os.chdir(Path(__file__).resolve().parent)
text=Path('Pembahasan.md').read_text('utf8')
parts=text.strip().split('\n## ')
assert len(parts)==16
def content(i):
    title,*lines=parts[i].strip().splitlines()
    s='<h2>'+escape(title)+'</h2>' if i!=1 else ''
    for v in lines:
        if not v:continue
        if 'https://' in v:
            name,url=v.split('https://')
            s+='<p class="ref"><a href="https://'+escape(url)+'">'+escape(name.strip())+' ↗</a></p>'
        else:s+='<p>'+escape(v)+'</p>'
    return s
css="""
@page{size:A4;margin:0}*{box-sizing:border-box}body{font-family:"Segoe UI",sans-serif;color:#39252c;background:#f4e9e2;margin:0;font-size:10.8pt;line-height:1.39}main{margin:0 auto}article{width:210mm;height:297mm;margin:8mm auto;background:#fffcf7;padding:14mm 17mm 16mm;position:relative;break-after:page}article:last-child{break-after:auto}header,footer{display:flex;justify-content:space-between;font-size:9.6pt;font-weight:700;color:#18594e;border-bottom:1.5px solid #18594e;padding-bottom:2.6mm}footer{position:absolute;bottom:9mm;width:176mm;border:0;border-top:1px solid #cdafa5;color:#753045;padding-top:2mm}h1{font: bold 24pt/1.16 Georgia;color:#70243e;margin:6mm 0 4mm}h2{font-size:13.5pt;line-height:1.25;color:#135b53;margin:4.5mm 0 1.8mm}p{margin:0 0 2.4mm}strong{font-weight:750}aside{padding:3mm 4mm;border-left:4px solid #ab3f51;background:#f7e4dd;font-weight:650;color:#65273a;margin:4mm 0;font-size:11pt}.ref{font-size:10pt;line-height:1.27;margin:0 0 2mm}a{color:#12534b}table{border-collapse:collapse;margin:3mm 0;font-variant-numeric:tabular-nums;width:100%;font-size:10pt}td,th{text-align:right;padding:1.7mm 2mm;border-bottom:1px solid #c9b9ad}td:first-child,th:first-child{text-align:left}th{color:#fff;background:#175a53}tr:nth-child(2n){background:#f9eae2}tr.hl{background:#dceee6;font-weight:700}@media print{article{margin:0}body{background:white}}@media screen and (max-width:820px){article{width:auto;height:auto;margin:0 0 8px;padding:20px}footer{position:static;width:100%;margin-top:20px}table{font-size:9pt}}
"""
def table(labels,rows):
    return '<table><thead><tr>'+''.join('<th>'+h+'</th>' for h in labels)+'</tr></thead><tbody>'+''.join('<tr class="'+('hl' if a[0]=='35 hari' else '')+'">'+''.join('<td>'+str(x)+'</td>' for x in a)+'</tr>' for a in rows)+'</tbody></table>'
d=json.loads(Path('../data/ringkasan.json').read_text('utf8'))
data=json.loads(Path('temuan.json').read_text('utf8'))
gap=table(['Pasangan dengan selisih terbesar','Penemuan','Keberhasilan'],[['Sulawesi Barat','80%','87%'],['Maluku Utara','80%','75%']])
jadwal=table(['Minimum','Prioritas','Estimasi temuan','Semarang','Kebumen'],[[str(m['minimum'])+' hari',str(m['prioritas'])+'/7',format(round(m['kasus']),',').replace(',','.'),str(m['minimum'])+' hari',str(89-m['minimum'])+' hari'] for m in d['model'][1:]])
intro='<aside>Dalam 38 provinsi, lima dari 19 pasangan dengan angka penemuan yang sama memiliki selisih keberhasilan pengobatan setidaknya sepuluh poin persentase.</aside>'
groups='<aside>Sepuluh indeks terendah — '+', '.join(data['kelompok_rendah'])+'.<br>Sepuluh indeks tertinggi — '+', '.join(data['kelompok_tinggi'])+'.</aside>'
sections=[
 ('Angka Sama, Jalan Berbeda',content(1)+gap+content(2)+content(3)+content(4)),
 ('Apa yang luput dari angka penemuan?',content(5)+content(6)+content(7)),
 ('Dari dugaan ke tindakan lokal',content(8)+content(9)+content(10)+'<aside>Urutan kerja TB Catch &nbsp; → &nbsp; Petakan, pilih sasaran, jadwalkan, periksa hasil, cocokkan laporan, dan dampingi pasien.</aside>'),
 ('Membagi 880 hari layanan',content(11)+content(12)+content(13)+jadwal+'<p class="ref">Simulasi tim pada sasaran terarah. Dua kolom akhir menyatakan alokasi mobil tambahan di Kabupaten Semarang dan Kabupaten Kebumen.</p>'),
 ('Apa yang berubah bagi pasien?',content(14)+'<h2>Kelompok pembanding pada bagian 6</h2>'+groups+content(15)+'<aside>Seluruh angka alokasi berasal dari simulasi tim. Dampak terhadap pasien dan biaya operasi menyeluruh belum diukur. Kode peserta pada poster mengikuti draf sebelumnya dan perlu diverifikasi sebelum pengumpulan.</aside>')]
doc='<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TB Catch • Pembahasan lengkap</title><style>'+css+'</style><main>'
for i,(title,body) in enumerate(sections):
 doc+='<article><header><span>TB Catch &nbsp; / &nbsp; Niche</span><span>KIS ANAVA #21 &nbsp; • &nbsp; Ketimpangan sosial</span></header><section><h1>'+title+'</h1>'+body+'</section><footer><span>Angka Sama, Jalan Berbeda</span><span>'+str(i+1)+' &nbsp; / &nbsp; 5</span></footer></article>'
Path('Pembahasan.html').write_text(doc+'</main></html>','utf8')
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True)
    pg=b.new_page()
    pg.goto(Path('Pembahasan.html').resolve().as_uri())
    pg.emulate_media(media='print')
    for j in range(3):
        heights=pg.evaluate("""() => Array.from(document.querySelectorAll('article'), a => a.querySelector('footer').getBoundingClientRect().top-a.querySelector('section').getBoundingClientRect().bottom)""")
        print(heights)
        if min(heights)>16:break
        pg.add_style_tag(content=''.join('article:nth-child('+str(i+1)+'){font-size:'+str(10.45-j*.25)+'pt;line-height:'+str(1.35-j*.035)+'}' for i,x in enumerate(heights) if x<=16))
    assert min(heights)>10
    Path('Pembahasan.html').write_text('<!doctype html>'+pg.content().split('<html',1)[0].replace('<!DOCTYPE html>','')+'<html'+pg.content().split('<html',1)[1],'utf8')
    pg.pdf(path='Pembahasan.pdf',prefer_css_page_size=True,print_background=True)
    b.close()
with pymupdf.open('Pembahasan.pdf') as pdf:
    print('Jumlah halaman',len(pdf),'tautan',len(pdf[-1].get_links()))
    assert len(pdf)==5 and len(pdf[-1].get_links())>=7
    for i,p in enumerate(pdf):
        p.get_pixmap(matrix=pymupdf.Matrix(.7,.7)).save('cek'+str(i+1)+'.jpg')
