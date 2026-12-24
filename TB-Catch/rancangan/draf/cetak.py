"""Ekspor draf ke PNG A3 300 ppi. Butuh Chrome dan Playwright."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
D=Path(__file__).resolve().parent; h=(D/'TB_Catch.html').as_uri(); q='--cepat' in sys.argv
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True); g=b.new_page(viewport=dict(width=1240,height=1754),device_scale_factor=1.6 if q else 3508/1240)
    for coba in range(3):                                                # Google Fonts kadang macet; coba lagi, jangan cetak dengan huruf pengganti
        g.goto(h,wait_until='commit',timeout=15000)
        try: g.wait_for_function("document.readyState==='complete'&&['800 20px Outfit','600 12px \\'Plus Jakarta Sans\\''].every(f=>document.fonts.check(f))&&[...document.fonts].some(f=>f.family.includes('Outfit')&&f.status==='loaded')",timeout=12000); break
        except Exception: print('huruf belum termuat, coba lagi')
    else: raise SystemExit('Outfit tidak termuat: periksa koneksi internet')
    g.wait_for_timeout(300)
    luber=g.evaluate("""()=>[...document.querySelectorAll('.box,.lb,.sw,.balon')].flatMap(e=>{const r=e.getBoundingClientRect();return [...e.querySelectorAll('p,h3,small,.cara,.tugas span,.resep,li')].filter(c=>{const s=c.getBoundingClientRect();return s.bottom>r.bottom+1||s.right>r.right+1}).map(c=>c.textContent.slice(0,40))})"""); print('teks keluar kotak:',luber)
    if '--visual' in sys.argv:                                         # tiap ilustrasi menjadi SVG dan PNG terpisah untuk docx
        N='header logo berkas pil orang85 jam jaring odds bocor wilayah tali kapal gedung kapsul paru1 paru2 paru3 paru4 peta kota ponsel tangga kartu antrean penutup qr'.split(); V=D.parent/'visual'; V.mkdir(exist_ok=True)
        # bagian yang di poster ditimpa teks dipotong; di docx teksnya diketik langsung
        P={'header':(745,58,495,146),'jaring':(396,-14,448,194),'kota':(0,74,830,228),'berkas':(0,-10,290,114),'antrean':(0,-6,404,100),**{f'paru{k}':(108,33,48,31.5) for k in (1,2,3,4)}}
        L=g.evaluate("""()=>[...document.querySelectorAll('body svg')].filter(e=>!e.parentElement.closest('svg')).map(e=>{const r=e.getBoundingClientRect(),c=e.cloneNode(true);c.setAttribute('xmlns','http://www.w3.org/2000/svg');c.setAttribute('font-family','Plus Jakarta Sans');c.removeAttribute('style');return [r.width,r.height,c.outerHTML]})"""); assert len(L)==len(N),(len(L),len(N))
        g.evaluate("()=>[...document.body.children].forEach(e=>{if(!e.matches('.bingkai')&&e.style.top!=='1610px')e.remove()})"); g.wait_for_timeout(200); g.screenshot(path=str(V/'latar.jpg'),type='jpeg',quality=88,clip=dict(x=0,y=0,width=1240,height=1753.6))
        g.evaluate("()=>{document.documentElement.style.background='none';document.body.style.cssText='background:none;margin:0'}")
        for n,(w,t,x) in zip(N,L):
            x=g.evaluate("""([x,w,t,p])=>{document.body.innerHTML=x;const s=document.body.firstElementChild;if(p){s.setAttribute('viewBox',p.join(' '));w=p[2];t=p[3]}s.setAttribute('width',w);s.setAttribute('height',t);s.style.display='block';const y=s.outerHTML;return y}""",[x,w,t,P.get(n)])
            w,t=P[n][2:] if n in P else (w,t); (V/f'{n}.svg').write_text(x.replace(' style="display: block;"','',1),'utf8'); g.screenshot(path=str(V/f'{n}.png'),omit_background=True,clip=dict(x=0,y=0,width=w,height=t))
        print('visual',len(L)); b.close(); raise SystemExit
    o=D/('pratinjau.png' if q else 'TB_Catch.png'); g.screenshot(path=str(o),clip=dict(x=0,y=0,width=1240,height=1753.6)); b.close()
if not q:
    from PIL import Image
    m=Image.open(o).convert('RGB'); m=m if m.size==(3508,4961) else m.resize((3508,4961),Image.LANCZOS); m.save(o,dpi=(300,300)); print(m.size,o.stat().st_size//1024,'KB')
