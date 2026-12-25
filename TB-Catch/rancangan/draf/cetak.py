"""Ekspor draf ke PNG A3 300 ppi. Butuh Chrome dan Playwright."""
import sys,time
from pathlib import Path
from playwright.sync_api import sync_playwright
D=Path(__file__).resolve().parent; n0=next((a for a in sys.argv[1:] if a[0]!='-'),'TB_Catch'); h=(D/f'{n0}.html').as_uri(); q='--cepat' in sys.argv
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True); g=b.new_page(viewport=dict(width=1240,height=1754),device_scale_factor=1.6 if q else 3508/1240)
    for coba in range(3):                                                # Google Fonts kadang macet; coba lagi, jangan cetak dengan huruf pengganti
        g.goto(h,wait_until='commit',timeout=15000)
        try: g.wait_for_function("document.readyState==='complete'&&['800 20px Outfit','600 12px \\'Plus Jakarta Sans\\''].every(f=>document.fonts.check(f))&&[...document.fonts].some(f=>f.family.includes('Outfit')&&f.status==='loaded')",timeout=12000); break
        except Exception: print('huruf belum termuat, coba lagi')
    else: raise SystemExit('Outfit tidak termuat: periksa koneksi internet')
    g.wait_for_timeout(300)
    luber=g.evaluate("""()=>[...document.querySelectorAll('.box,.lb,.sw,.balon')].flatMap(e=>{const r=e.getBoundingClientRect();return [...e.querySelectorAll('p,h3,small,.cara,.tugas span,.resep,li')].filter(c=>{const s=c.getBoundingClientRect();return s.bottom>r.bottom+1||s.right>r.right+1}).map(c=>c.textContent.slice(0,40))}).concat([...document.querySelectorAll('.fit')].filter(e=>e.scrollWidth>e.clientWidth||e.getBoundingClientRect().right>e.closest('.box').getBoundingClientRect().right-4||e.lastElementChild.offsetHeight>e.clientHeight-2).map(e=>e.textContent)).concat([...document.querySelectorAll('.sel')].filter(e=>e.scrollHeight>e.clientHeight+1).map(e=>e.textContent.slice(0,40)))"""); print('teks keluar kotak:',luber)
    if '--visual' in sys.argv:                                         # tiap ilustrasi menjadi SVG dan PNG terpisah untuk docx
        N='header logo berkas orang85 jam jaring rentan ciri timpang tambal kapal gedung kapsul paru1 paru2 paru3 paru4 peta pemandangan - - - - - - undak penutup qr'.split(); V=D.parent/'visual'; V.mkdir(exist_ok=True)
        # bagian yang di poster ditimpa teks dipotong; di docx teksnya diketik langsung
        P={'header':(745,58,495,146),'jaring':(396,-14,448,190),**{f'paru{k}':(108,33,48,31.5) for k in (1,2,3,4)}}
        z=b.new_page(viewport=dict(width=1240,height=1754),device_scale_factor=6); z.goto(h,wait_until='load'); z.wait_for_timeout(600); z.add_style_tag(content='.fit{visibility:hidden}'); z.evaluate("()=>{document.querySelector('.ponsel').closest('.box').style.borderRadius=0}"); e=z.locator('.ponsel').bounding_box(); z.screenshot(path=str(V/'layar_beranda.png'),clip=dict(x=e['x']-1,y=e['y']-1,width=e['width']+2,height=e['height']+2))   # halaman depan asli prototipe, sudah berbingkai
        for i in range(4): g.locator('.fit > span:first-child').nth(i).screenshot(path=str(V/f'ikon{i+1}.png')); g.locator('.fit > svg').nth(i).screenshot(path=str(V/f'cincin{i+1}.png'))
        L=g.evaluate("""()=>[...document.querySelectorAll('body svg')].filter(e=>!e.parentElement.closest('svg,.ponsel,.fit')).map(e=>{const r=e.getBoundingClientRect(),c=e.cloneNode(true);c.setAttribute('xmlns','http://www.w3.org/2000/svg');c.setAttribute('font-family','Plus Jakarta Sans');c.removeAttribute('style');return [r.width,r.height,c.outerHTML]})"""); assert len(L)==len(N),(len(L),len(N))
        g.evaluate("()=>[...document.body.children].forEach(e=>{if(!e.matches('.bingkai')&&e.style.top!=='1610px')e.remove()})"); g.wait_for_timeout(200); g.screenshot(path=str(V/'latar.jpg'),type='jpeg',quality=88,clip=dict(x=0,y=0,width=1240,height=1753.6))
        g.evaluate("()=>{document.documentElement.style.background='none';document.body.style.cssText='background:none;margin:0'}")
        for n,(w,t,x) in zip(N,L):
            if n=='-': continue
            x=g.evaluate("""([x,w,t,p])=>{document.body.innerHTML=x;const s=document.body.firstElementChild;if(p){s.setAttribute('viewBox',p.join(' '));w=p[2];t=p[3]}s.setAttribute('width',w);s.setAttribute('height',t);s.style.display='block';const y=s.outerHTML;return y}""",[x,w,t,P.get(n)])
            w,t=P[n][2:] if n in P else (w,t); x=x.replace(' style="display: block;"','',1); m=g.screenshot(omit_background=True,clip=dict(x=0,y=0,width=w,height=t))
            for coba in range(8):                                        # Windows kadang mengunci berkas sesaat (Errno 22)
                try: (V/f'{n}.svg').write_text(x,'utf8'); (V/f'{n}.png').write_bytes(m); break
                except OSError:
                    if coba==7: raise
                    time.sleep(.5)
        print('visual',len(L)); b.close(); raise SystemExit
    o=D/(f'{n0}.png' if n0!='TB_Catch' or not q else 'pratinjau.png'); g.screenshot(path=str(o),clip=dict(x=0,y=0,width=1240,height=1753.6)); b.close()
if not q:
    from PIL import Image
    m=Image.open(o).convert('RGB'); m=m if m.size==(3508,4961) else m.resize((3508,4961),Image.LANCZOS); m.save(o,dpi=(300,300)); print(m.size,o.stat().st_size//1024,'KB')
