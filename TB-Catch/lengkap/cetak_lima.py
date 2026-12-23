from pathlib import Path
from playwright.sync_api import sync_playwright
import cv2, pymupdf, os, json, struct, zlib, zipfile, sys
os.chdir(Path(__file__).resolve().parent / 'opsi')
files=sorted(f.stem for f in Path('.').glob('0?_*.html'))
assert len(files)==5,files
qr=json.loads(Path('../temuan.json').read_text(encoding='utf-8'))['qr']
audit="""() => {
 let boxes=[...document.querySelectorAll('g[data-area]')], errors=[];
 for(let b of boxes){
    let [x,y,w,h]=b.dataset.area.split(',').map(Number)
    let z=[...b.querySelectorAll('text')]
    if(z[0].textContent!==b.id.split('-')[1]) errors.push('seq '+b.id+' '+z[0].textContent)
    for(let t of z){let r=t.getBoundingClientRect()
      if(r.left<x-6||r.right>x+w+8||r.bottom>y+h+9||r.top<y-7)errors.push([b.id,t.textContent,Math.round(r.right-x-w),Math.round(r.bottom-y-h)])
    }
 }
 let a=[...document.querySelectorAll('text')].map(t=>[t.textContent,t.getBoundingClientRect()])
 for(let [i,[t,r]] of a.entries()){
    if(r.right>1498||r.left<0||(r.top>1687 && r.top<1760 && r.left<1300 && r.right>1316)) errors.push(t)
    for(let [u,s] of a.slice(i+1)){
      let dx=Math.min(r.right,s.right)-Math.max(r.left,s.left),dy=Math.min(r.bottom,s.bottom)-Math.max(r.top,s.top)
      if(dx>3 && dy>Math.min(r.height,s.height)*.27) errors.push([t,u,Math.round(dx),Math.round(dy)])
    }
 }
 return [boxes.map(b=>Number(b.dataset.bukti)),errors]
}"""
quick='--cek' in sys.argv
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome",headless=True)
    page=b.new_page(viewport={'width':1500,'height':2122})
    for fn in files:
        page.set_viewport_size({'width':1500,'height':2122})
        page.goto(Path(fn+'.html').resolve().as_uri())
        page.evaluate('document.fonts.ready')
        order,issues=page.evaluate(audit)
        print(fn,order,issues[:15],flush=True)
        assert sorted(order)==list(range(1,13))
        assert all(t in page.locator('svg').text_content() for t in ('Angka Sama, Jalan Berbeda','TB Catch','Semarang','AI hanya','1,85','1,54%','Bengkulu','Kepulauan Riau','132.000','15,6%','14%','9,5 poin','5 dari 19','0,02'))
        if not quick:
            page.pdf(path=fn+'.pdf',prefer_css_page_size=True,print_background=True)
        page.add_style_tag(content='svg {max-width:none;width:100vw;height:100vh}')
        page.set_viewport_size({'width':1000,'height':1414})
        page.screenshot(path=fn+'.jpg',quality=94)
        if quick:continue
        page.set_viewport_size({'width':3508,'height':4961})
        raw=page.screenshot()
        assert struct.unpack('>II',raw[16:24])==(3508,4961)
        phys=b'pHYs'+struct.pack('>IIB',11811,11811,1)
        Path(fn+'.png').write_bytes(raw[:33]+struct.pack('>I',9)+phys+struct.pack('>I',zlib.crc32(phys))+raw[33:])
        im=cv2.imread(fn+'.png',0)[3895:4226,3098:3440]
        assert any(cv2.QRCodeDetector().detectAndDecode(cv2.resize(im,None,fx=s,fy=s))[0]==qr for s in (1,1.5,2,.8)),fn
    if quick:
        b.close()
        sys.exit(0)

    names=['Sama-sama 80%','Atlas akses','Perjalanan pasien','Empat mobil','Dua celah']
    colors=['#79273d','#164e63','#53263f','#125048','#8b392d']
    tips=['Pilihan utama · Analisis statistik','Geografi · Cakupan layanan','Kisah warga · Jam layanan','Kebijakan · Simulasi armada','Edukasi · Diagnosis dan laporan']
    intros=[
        'Sulawesi Barat dan Maluku Utara sama-sama mencapai angka penemuan TB 80%. Mengapa keberhasilan pengobatan mereka terpaut 12 poin persentase?',
        'Baru dua provinsi mencapai angka penemuan 90%. Telusuri peta 38 provinsi dan lihat bagaimana TB Catch membantu memilih prioritas lokal.',
        'Bagaimana seorang pekerja bisa memeriksakan diri saat jam layanan bertepatan dengan jam kerja? Ilustrasi ini mengantar pembaca dari skrining hingga tindak lanjut.',
        'Bagaimana membagi 880 hari layanan untuk 35 kabupaten dan kota? Ubah jaminan hari untuk tujuh kabupaten prioritas dan bandingkan estimasi temuan.',
        'Kasus yang belum terdiagnosis dan diagnosis yang belum dilaporkan memerlukan tindakan berbeda. Dua angka studi inventori WHO membuka cerita ini.'
    ]
    css="""*{box-sizing:border-box}body{margin:0;background:#f7f3eb;color:#302330;font:16px/1.5 'Segoe UI',sans-serif}
    main{margin:auto;width:min(96%,1770px);padding:24px 0}header,footer{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
    h1,h2,p{margin:0}h1{font:700 clamp(32px,4vw,54px)/1.2 Georgia,serif;letter-spacing:-.04em}
    small{font-size:13px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:#84425a}
    a{color:inherit;text-underline-offset:4px}nav{display:flex;gap:12px;flex-wrap:wrap;font-weight:650}
    header a{color:#fff;background:#63293e;padding:9px 16px;border-radius:6px;text-decoration:none}
    section{display:grid;grid-template-columns:repeat(5,1fr);gap:18px;margin:28px 0}article{display:flex;flex-direction:column;border-top:5px solid var(--c);padding-top:10px}
    img{display:block;width:100%;box-shadow:0 4px 10px #32213726;transition:transform .2s}
    a:hover img,a:focus img{transform:translateY(-3px)}h2{font:700 clamp(19px,1.66vw,30px)/1.2 Georgia,serif;color:var(--c);margin:15px 0 6px}
    strong{font-size:14px;color:var(--c)}article p{margin:8px 0 18px;line-height:1.45;font-size:15px}
    article nav{margin-top:auto;border-top:1px solid #cebdad;padding-top:10px;font-size:15px;color:var(--c)}
    footer{border-top:1px solid #cebdad;padding-top:14px;font-size:14px}header p{margin-top:7px}
    @media(max-width:1190px){section{grid-template-columns:repeat(3,1fr)}}@media(max-width:800px){section{grid-template-columns:repeat(2,1fr)}}
    @media(max-width:550px){main{width:91%}section{grid-template-columns:1fr}}"""
    html='<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TB Catch • Lima sudut cerita</title><style>'+css+'</style><main><header><div><small>Tim Niche &nbsp; / &nbsp; KIS ANAVA #21 &nbsp; / &nbsp; Infografis A3</small><h1>TB Catch, lima sudut cerita</h1><p>Pilih gambar untuk membaca poster penuh. Setiap opsi memuat 12 bagian dengan urutan berbeda.</p></div><nav><a href="Lima_Opsi.pdf">Lihat kelimanya</a><a href="../Pembahasan.pdf">Baca analisis</a></nav></header><section>'
    for i,fn in enumerate(files):
        html+=f'<article style="--c:{colors[i]}"><a href="{fn}.html"><img src="{fn}.jpg" alt="Buka poster {names[i]}"></a><h2>0{i+1} &nbsp;{names[i]}</h2><strong>{tips[i]}</strong><p>{intros[i]}</p><nav>'
        html+=''.join(f'<a href="{fn}.{s}">{s.upper()}</a>' for s in ['pdf','png','svg','html'])+'</nav></article>'
    html+='</section><footer><p>Angka pembagian armada merupakan simulasi Jawa Tengah. Dampak di lapangan belum diukur. QR mengarah ke studi WHO.</p><b>Periksa nomor peserta KIS21-NICHE sebelum mengirim karya.</b></footer></main></html>'
    Path('Galeri.html').write_text(html,encoding='utf-8')
    page.set_viewport_size({'width':1700,'height':750})
    page.goto(Path('Galeri.html').resolve().as_uri())
    page.screenshot(path='Ringkasan.jpg',full_page=True,quality=94)
    b.close()
with pymupdf.open() as doc:
    for fn in files:
        with pymupdf.open(fn+'.pdf') as pdf:
            assert len(pdf)==1 and 'Semarang' in pdf[0].get_text()
            assert abs(pdf[0].rect.width*25.4/72-297)<1 and abs(pdf[0].rect.height*25.4/72-420)<1
            doc.insert_pdf(pdf)
    doc.set_toc([[1,f'0{i+1}  {s}',i+1] for i,s in enumerate(names)])
    doc.save('Lima_Opsi.pdf',garbage=4,deflate=True)
with pymupdf.open('Lima_Opsi.pdf') as doc:
    print('Halaman',len(doc),'Tautan', [len(p.get_links()) for p in doc])
    assert len(doc)==5
with zipfile.ZipFile('TB_Catch_5_Opsi.zip','w',zipfile.ZIP_DEFLATED,compresslevel=5) as z:
    for ff in ['Galeri.html','Lima_Opsi.pdf','Ringkasan.jpg']+[fn+'.'+s for fn in files for s in ('html','svg','pdf','png','jpg')]:
        z.write(ff,'opsi/'+ff)
    for ff in ['Pembahasan.pdf','Pembahasan.md','temuan.json']:
        z.write('../'+ff,ff)
    z.write('../../Register.md','Register.md')
with zipfile.ZipFile('TB_Catch_5_Opsi.zip') as z:
    assert z.testzip() is None
    print('ZIP',len(z.namelist()),Path('TB_Catch_5_Opsi.zip').stat().st_size)
