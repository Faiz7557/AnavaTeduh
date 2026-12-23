from pathlib import Path
from playwright.sync_api import sync_playwright
import os,struct,zlib
os.chdir(Path(__file__).resolve().parent)
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome",headless=True)
    page=b.new_page(viewport={'width':1500,'height':2122})
    page.goto(Path('TB_Catch.html').resolve().as_uri())
    page.evaluate('document.fonts.ready')
    print('Naskah',len(page.locator('svg').text_content().split()),flush=True)
    print(page.evaluate("""() => Array.from(document.querySelectorAll('text')).map(t=>[t.textContent, t.getBoundingClientRect()]).filter(([s,r])=>r.right>1496||r.left<0||(r.top>1687 && r.top<1760 && r.left<1300 && r.right>1316))"""))
    page.screenshot(path='Pratinjau.jpg',quality=94)
    page.pdf(path='TB_Catch.pdf',prefer_css_page_size=True,print_background=True)
    page.add_style_tag(content='svg {max-width:none;width:100vw;height:100vh}')
    page.set_viewport_size({'width':3508,'height':4961})
    raw=page.screenshot()
    assert struct.unpack('>II',raw[16:24])==(3508,4961)
    phys=b'pHYs'+struct.pack('>IIB',11811,11811,1)
    Path('TB_Catch.png').write_bytes(raw[:33]+struct.pack('>I',9)+phys+struct.pack('>I',zlib.crc32(phys))+raw[33:])
    b.close()
import pymupdf
with pymupdf.open('TB_Catch.pdf') as doc:
    print(len(doc),doc[0].rect)
    assert len(doc)==1
    assert 'Semarang' in doc[0].get_text() and 'TB Catch' in doc[0].get_text()
    assert abs(doc[0].rect.width*25.4/72-297)<1
    print('PDF satu halaman A3. PNG',Path('TB_Catch.png').stat().st_size)
