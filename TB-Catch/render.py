"""Render HTML/SVG lokal memakai Chrome dan tambahkan metadata kepadatan cetak."""
from pathlib import Path
import struct,zlib,sys
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parent
preview=base/'preview'
preview.mkdir(exist_ok=True)
def print_png(f,raw):
    size=struct.unpack('>II',raw[16:24])
    if f.parent.name=='poster':assert size==(3508,4961), size
    chunk=b'pHYs'+struct.pack('>IIB',11811,11811,1)
    f.write_bytes(raw[:33]+struct.pack('>I',9)+chunk+struct.pack('>I',zlib.crc32(chunk))+raw[33:])
    print(f.name,size,flush=True)
with sync_playwright() as p:
    browser=p.chromium.launch(channel='chrome',headless=True)
    page=browser.new_page()
    for f in sorted((base/'poster').glob('*.html')):
        if len(sys.argv)>1 and f.name[:2] not in sys.argv and 'preview' not in sys.argv: continue
        page.set_viewport_size(dict(width=900,height=1273))
        page.goto(f.as_uri())
        page.add_style_tag(content='svg{max-width:none;width:100vw;height:100vh}')
        page.evaluate('document.fonts.ready')
        page.screenshot(path=str(preview/(f.stem+'.jpg')),quality=91)
        if 'preview' in sys.argv:continue
        page.set_viewport_size(dict(width=3508,height=4961))
        print_png(f.with_suffix('.png'),page.screenshot())
    if len(sys.argv)==1:
        for f in (base/'aset').glob('*.svg'):
            page.goto(f.as_uri())
            w,h=page.evaluate('document.documentElement.getAttribute("viewBox").split(" ").slice(2).map(Number)')
            page.set_viewport_size(dict(width=w*3,height=h*3))
            page.evaluate('document.documentElement.setAttribute("width","100%");document.documentElement.setAttribute("height","100%")')
            print_png(f.with_suffix('.png'),page.screenshot(omit_background=True))
    browser.close()
