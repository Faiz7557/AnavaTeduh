"""Potret halaman depan prototipe untuk HP di poster. Jalankan server prototype-tb di port 5173 lebih dulu, lalu: python draf/potret.py"""
from pathlib import Path
from playwright.sync_api import sync_playwright
O=Path(__file__).resolve().parent/'layar'; O.mkdir(exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome'); c=b.new_context(viewport=dict(width=360,height=634),device_scale_factor=3,is_mobile=True,has_touch=True,color_scheme='dark'); g=c.new_page()
    g.goto('http://localhost:5173/',wait_until='load'); g.wait_for_timeout(9000)          # model paru 3D butuh waktu
    g.screenshot(path=str(O/'beranda.png')); print('beranda'); b.close()
