"""Ukur ukuran huruf nyata di poster A3 (pt). Jalankan: python -X utf8 draf/ukur.py  -> daftar teks di bawah 7 pt."""
import re,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
JS='''()=>{const o=[],w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const t=n.textContent.trim(),e=n.parentElement;if(!/[\\p{L}\\p{N}]/u.test(t)||e.closest('style,defs'))continue;let k=1;if(e.closest('svg')&&e.getScreenCTM){const m=e.getScreenCTM();k=Math.sqrt(Math.abs(m.a*m.d-m.b*m.c))}const r=e.getBoundingClientRect();o.push([t,parseFloat(getComputedStyle(e).fontSize)*k,Math.round(r.x),Math.round(r.y)])}return o}'''
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome'); g=b.new_page(viewport=dict(width=1240,height=1754)); g.goto((Path(__file__).resolve().parent/'TB_Catch.html').as_uri(),wait_until='load'); g.wait_for_timeout(600); T=g.evaluate(JS); b.close()
pt=297/1240/.35278; W=[(len(t.split()),s*pt,t,x,y) for t,s,x,y in T]; n=sum(w[0] for w in W); kecil=[w for w in W if w[1]<6.995]
print('kata',n,'| di bawah 7 pt',sum(w[0] for w in kecil),f'({100*sum(w[0] for w in kecil)/n:.0f}%)')
for a,s,t,x,y in sorted(kecil,key=lambda w:(w[4]//40,w[3])): print(f'{s:.2f} pt  y{y:<5}x{x:<5}{t[:60]}')
