"""Periksa ulang angka edisi lengkap dan ambil tampilan prototipe lokal."""
import csv,json,os,threading,http.server,functools
from pathlib import Path
from statistics import median
from itertools import combinations
from scipy.stats import spearmanr
from playwright.sync_api import sync_playwright
import qrcode
os.chdir(Path(__file__).resolve().parent)
read=lambda f:list(csv.DictReader(Path('../data/'+f+'.csv').read_text('utf-8-sig').splitlines()))
p=read('provinsi')
p.sort(key=lambda r:float(r['indeks_keterpencilan']))
assert len(p)==38
tc=[int(r['tc_2025']) for r in p]
ts=[int(r['tsr_2025']) for r in p]
ipm=[float(r['ipm']) for r in p]
score=[float(r['indeks_keterpencilan']) for r in p]
pairs=[(p[i]['provinsi'],p[j]['provinsi'],abs(ts[i]-ts[j])) for i,j in combinations(range(len(p)),2) if tc[i]==tc[j]]
m=[[median(v[:10]),median(v[-10:])] for v in [tc,ts]]
corr=[round(float(spearmanr(x,y).statistic),3) for x,y in [(tc,ts),(tc,ipm),(score,tc),(score,ts)]]
assert m==[[76,73.5],[85.5,76]] and corr==[.019,-.031,-.189,-.559]
assert len(pairs)==19 and sum(v>=10 for _,_,v in pairs)==5
h=read('hari')
delta={r['kab_norm']:int(r['terarah35'])-int(r['terarah0']) for r in h if r['terarah0']!=r['terarah35']}
assert delta=={'Kab. Semarang':35,'Kab. Kebumen':-35}
assert sum(int(r['terarah35']) for r in h)==880
qr='https://www.who.int/teams/global-programme-on-tuberculosis-and-lung-health/tb-reports/global-tuberculosis-report-2024/featured-topics/the-second-national-tb-inventory-study-in-indonesia'
code=qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M,border=4)
code.add_data(qr)
code.make()
Path('temuan.json').write_text(json.dumps(dict(notifikasi=[443235,724309,821200,856420,860814],spearman=corr,median=m,kelompok_rendah=[r['provinsi'] for r in p[:10]],kelompok_tinggi=[r['provinsi'] for r in p[-10:]],pasangan=pairs,perubahan=delta,qr=qr,matriks=[''.join(str(int(x)) for x in row) for row in code.get_matrix()]),indent=2),'utf8')
print('Statistik OK',corr,m,delta,flush=True)
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory='../../prototype-tb/dist'))
threading.Thread(target=server.serve_forever,daemon=True).start()
try:
 with sync_playwright() as pw:
    b=pw.chromium.launch(channel='chrome',headless=True)
    pg=b.new_page(viewport={'width':398,'height':1200},device_scale_factor=2,reduced_motion='reduce')
    pg.set_default_timeout(65000)
    pg.goto('http://127.0.0.1:'+str(server.server_port),wait_until='domcontentloaded')
    root=pg.locator('section[aria-labelledby="catch-title"]')
    root.wait_for()
    pg.add_style_tag(content='header{visibility:hidden !important}')
    pg.evaluate('document.fonts.ready')
    card=root.locator('div').filter(has=pg.get_by_role('group',name='Jatah minimum per kabupaten prioritas')).last
    assert '2.602' in card.inner_text()
    card.screenshot(path='layar.png',animations='disabled')
    b.close()
finally:server.shutdown()
