"""Uji folder figma: SVG sah, tanpa elemen yang tidak didukung, tidak ada id ganda atau rujukan putus, dan tampilannya sama dengan poster."""
import io,re,sys,xml.etree.ElementTree as ET,collections
from pathlib import Path
import numpy as np
from PIL import Image,ImageFilter
from playwright.sync_api import sync_playwright
Image.MAX_IMAGE_PIXELS=None; D=Path(__file__).resolve().parent; O=D.parent.parent/'paket_lengkap/02_aset_figma'; F=sorted(O.rglob('*.svg')); buruk=0; tag=collections.Counter()
for f in F:
    s=re.sub(r'data:image[^"]*','',f.read_text('utf8')); r=ET.fromstring(s); T={e.tag.split('}')[1] for e in r.iter()}; tag.update(T); ids=[e.get('id') for e in r.iter() if e.get('id')]
    x=T&{'foreignObject','pattern','filter','style','script','use','symbol','mask'}; teknis=[i for i in ids if re.match(r'(gr|cp|pl)\d|.*-\d+$',i)]; ganda=[i for i,n in collections.Counter(teknis).items() if n>1]; putus=set(re.findall(r'url\(#([^)]+)\)',s))-set(ids)
    if x or ganda or putus or 'NaN' in s or 'undefined' in s: buruk+=1; print('MASALAH',f.name,x,ganda[:3],list(putus)[:3],'NaN' in s)
print(len(F),'SVG,',buruk,'bermasalah,',round(sum(f.stat().st_size for f in F)/1e6,2),'MB'); print(dict(tag))
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome'); g=b.new_page(viewport=dict(width=1240,height=1754),device_scale_factor=1.6)
    g.set_content('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=block"><style>*{margin:0}svg{display:block}</style><b style="font:800 20px Outfit">x</b><i style="font:600 12px Plus Jakarta Sans">x</i>'); g.wait_for_timeout(1500)
    g.evaluate("s=>{document.body.innerHTML=s}",(O/'TB_Catch_A3.svg').read_text('utf8')); g.wait_for_timeout(1200); a=Image.open(io.BytesIO(g.screenshot(clip=dict(x=0,y=0,width=1240,height=1753)))).convert('RGB'); a.save(sys.argv[1]+'/svg.png')
    # lembar contoh semua berkas lepas
    g.set_viewport_size(dict(width=1600,height=1500)); g.evaluate("L=>{document.body.style.cssText='background:#5b4a50;display:flex;flex-wrap:wrap;gap:8px;padding:8px';document.body.innerHTML=L.map(([n,s])=>`<div style=\"width:${/panel/.test(n)?390:150}px;height:${/panel/.test(n)?110:112}px;display:flex;flex-direction:column;align-items:center;font:10px sans-serif;color:#fff\"><img style=\"max-width:100%;max-height:92px;flex:1;min-height:0;object-fit:contain\" src=\"data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(s)))}\">${n.split('/')[1].slice(0,28)}</div>`).join('')}",[[f.relative_to(O).as_posix(),f.read_text('utf8')] for f in F if f.parent!=O]); g.wait_for_timeout(800); g.screenshot(path=sys.argv[1]+'/lembar.png',full_page=True); b.close()
r=Image.open(D/'TB_Catch.png').convert('RGB').resize(a.size,Image.LANCZOS); h=lambda i:np.asarray(i.filter(ImageFilter.GaussianBlur(2)),float); d=np.abs(h(a)-h(r)).max(2); print('piksel beda > 24:',round((d>24).mean()*100,2),'%'); Image.fromarray(np.clip(d*4,0,255).astype('uint8')).save(sys.argv[1]+'/beda.png')
