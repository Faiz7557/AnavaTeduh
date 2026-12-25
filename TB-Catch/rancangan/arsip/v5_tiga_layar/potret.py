"""Potret tiga layar asli prototipe untuk poster. Jalankan server prototype-tb di port 5173 lebih dulu, lalu: python draf/potret.py
Huruf aplikasi diperbesar 1,3 kali (setara setelan huruf besar di ponsel) supaya terbaca saat dicetak kecil. Isi layar tidak diubah.
"""
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
O=Path(__file__).resolve().parent/'layar'; O.mkdir(exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome'); c=b.new_context(viewport=dict(width=360,height=536),device_scale_factor=2.5,is_mobile=True,has_touch=True,color_scheme='dark'); g=c.new_page()
    def buka(u): g.goto('http://localhost:5173/'+u,wait_until='load'); g.wait_for_timeout(2200)
    def potret(n,teks):
        # potongan: baris logo aplikasi (0-52) disambung dengan isi mulai dari judul bagian yang dipilih
        g.add_style_tag(content='html{font-size:130%!important;scroll-behavior:auto!important}*{animation:none!important;transition:none!important}'); g.wait_for_timeout(700)
        y=g.evaluate("t=>{const e=[...document.querySelectorAll('main *')].find(e=>e.textContent.includes(t)&&![...e.children].some(c=>c.textContent.includes(t)));return e.getBoundingClientRect().top+scrollY}",teks); f=O/f'{n}_penuh.png'; g.screenshot(path=str(f),full_page=True)
        m=Image.open(f).convert('RGB'); w=m.width; m=m.resize((900,round(m.height*900/w)),Image.LANCZOS); k=2.5*900/w; h=Image.new('RGB',(900,1340),(31,13,19)); h.paste(m.crop((0,0,900,int(56*k))),(0,0)); h.paste(m.crop((0,int((y-26)*k),900,int((y-26)*k)+1340-int(56*k))),(0,int(56*k))); h.save(O/f'{n}.png'); f.unlink(); print(n,round(y))
    buka('?peran=dinkes&modul=petakan'); potret('petakan','Belum terjaring')
    buka('?peran=dinkes&modul=cocokkan'); potret('cocokkan','dari 100 catatan')
    buka('?peran=dinkes&modul=cocokkan')
    for _ in range(3): g.get_by_role('button',name='Minta faskes melapor').first.click(); g.wait_for_timeout(250)
    g.get_by_role('button',name='Menunggu faskes').first.click(); g.wait_for_timeout(250)
    for _ in range(3): g.get_by_role('button',name='faskes sudah melapor').first.click(); g.wait_for_timeout(250)
    buka('?peran=lapangan&modul=lacak')
    t=g.get_by_role('button',name='Tunjuk pendamping'); t.first.click(); g.wait_for_timeout(400)
    for _ in range(4): g.locator('main button',has_text='bulan').first.click(); g.wait_for_timeout(300)
    potret('lacak','orang dikawal'); b.close()
