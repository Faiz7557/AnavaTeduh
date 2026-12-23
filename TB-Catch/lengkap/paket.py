from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import os, struct, json, cv2, pymupdf
from xml.etree import ElementTree
os.chdir(Path(__file__).resolve().parent)
im=cv2.imread('TB_Catch.png',0)
assert im.shape==(4961,3508)
assert struct.unpack('>IIB',Path('TB_Catch.png').read_bytes()[41:50])==(11811,11811,1)
qr=cv2.QRCodeDetector().detectAndDecode(im[3895:4226,3098:3440])[0]
assert qr==json.loads(Path('temuan.json').read_text('utf8'))['qr']
ElementTree.parse('TB_Catch.svg')
for fn,k in [('TB_Catch.pdf',1),('Pembahasan.pdf',5)]:
    with pymupdf.open(fn) as pdf:
        assert len(pdf)==k
        assert all(pg.get_text().strip() for pg in pdf)
        print(fn,k,len(pdf[-1].get_links()))
with ZipFile('TB_Catch_Lengkap.zip','w',ZIP_DEFLATED,compresslevel=6) as z:
    for name in ('TB_Catch.png','TB_Catch.pdf','TB_Catch.html','TB_Catch.svg','Pembahasan.pdf','Pembahasan.md','Pembahasan.html','README.md','Pratinjau.jpg','temuan.json'):
        z.write(name)
    z.write('../Register.md','Register.md')
    for file in Path('../data').glob('*.csv'):
        z.write(file,'data/'+file.name)
with ZipFile('TB_Catch_Lengkap.zip') as z:
    assert z.testzip() is None
    print(len(z.namelist()),Path('TB_Catch_Lengkap.zip').stat().st_size,qr)
