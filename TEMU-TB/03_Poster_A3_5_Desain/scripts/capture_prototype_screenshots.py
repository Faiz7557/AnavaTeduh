"""
Serve prototype-tb/dist locally in-process and capture crisp 2x UI screenshots
for the TEMU-TB v2.0 A3 Infographic Poster (offline-safe local font injection).
"""
from __future__ import annotations

import functools
import http.server
import socketserver
import threading
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(r"C:\Uner\Lomba\Anava UGM\2026")
DIST_DIR = ROOT / "prototype-tb" / "dist"
OUT_DIR = ROOT / "TEMU-TB" / "03_Poster_A3_5_Desain" / "screenshots"
OUT_DIR.mkdir(parents=True, exist_ok=True)


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def start_server(directory: Path):
    handler = functools.partial(QuietHandler, directory=str(directory))
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, port


def local_font_override_css() -> str:
    uf = Path(r"C:\Users\Faiz Iqbal\AppData\Local\Microsoft\Windows\Fonts")
    rf_cal = ROOT / "ref-lomba" / "CALIBER-2026" / "penyisihan" / "videos" / "plantpulse-demo" / "assets" / "fonts"
    rules = []
    pairs = [
        ("Outfit", 600, uf / "Montserrat-SemiBold.ttf", "truetype"),
        ("Outfit", 700, uf / "Montserrat-Bold.ttf", "truetype"),
        ("Outfit", 800, uf / "Montserrat-ExtraBold.ttf", "truetype"),
        ("Plus Jakarta Sans", 400, uf / "PlusJakartaSans-Regular.ttf", "truetype"),
        ("Plus Jakarta Sans", 600, uf / "PlusJakartaSans-Bold.ttf", "truetype"),
        ("Plus Jakarta Sans", 700, uf / "PlusJakartaSans-Bold.ttf", "truetype"),
        ("JetBrains Mono", 400, rf_cal / "plex-mono-400.woff2", "woff2"),
        ("JetBrains Mono", 600, rf_cal / "plex-mono-600.woff2", "woff2"),
    ]
    for fam, wt, fp, fmt in pairs:
        if fp.exists():
            rules.append(f"@font-face{{font-family:'{fam}';font-weight:{wt};src:url('{fp.as_uri()}') format('{fmt}');}}")
    rules.append("body::-webkit-scrollbar{display:none;} html{scrollbar-width:none;}")
    return "\n".join(rules)


def main():
    assert DIST_DIR.exists(), f"Missing build folder: {DIST_DIR}"
    httpd, port = start_server(DIST_DIR)
    base = f"http://127.0.0.1:{port}"
    print(f"[INFO] Serving prototype-tb/dist at {base}")

    font_css = local_font_override_css()

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(
                headless=True,
                executable_path=r"C:\Program Files\Google\Chrome\Application\chrome.exe",
            )
            ctx = browser.new_context(viewport={"width": 1280, "height": 1180}, device_scale_factor=2)
            # Block external Google Fonts so offline sandbox doesn't hang
            ctx.route("https://fonts.googleapis.com/**", lambda route: route.abort())
            ctx.route("https://fonts.gstatic.com/**", lambda route: route.abort())

            page = ctx.new_page()

            # 1) Dinkes — Jadwalkan (MILP Adil v2b + NNS presets)
            page.goto(f"{base}/?peran=dinkes&modul=jadwalkan", wait_until="domcontentloaded")
            page.add_style_tag(content=font_css)
            page.wait_for_selector("main", timeout=15000)
            time.sleep(1.5)
            out1 = OUT_DIR / "ss_dinkes_jadwalkan.png"
            page.screenshot(path=str(out1), clip={"x": 0, "y": 0, "width": 1240, "height": 760})
            print(f"[OK] Captured {out1.name}")

            # 2) Dinkes — Petakan (38 prov map + 6 Segmen MATCH + Papua Pegunungan)
            page.goto(
                f"{base}/?peran=dinkes&modul=petakan&lapisan=match&prov=Papua%20Pegunungan",
                wait_until="domcontentloaded",
            )
            page.add_style_tag(content=font_css)
            page.wait_for_selector("svg", timeout=15000)
            time.sleep(1.6)
            out2 = OUT_DIR / "ss_dinkes_petakan_match.png"
            page.screenshot(path=str(out2), clip={"x": 0, "y": 0, "width": 1280, "height": 900})
            out2_crop = OUT_DIR / "ss_poster_dinkes.png"
            page.screenshot(path=str(out2_crop), clip={"x": 20, "y": 485, "width": 1240, "height": 405})
            print(f"[OK] Captured {out2.name} & {out2_crop.name}")

            # 3) Lapangan — Baca (WHO Clinical Gate + CAD-Agnostic 3-Zone + Grad-CAM)
            page.goto(f"{base}/?peran=lapangan&modul=baca", wait_until="domcontentloaded")
            page.add_style_tag(content=font_css)
            page.wait_for_selector("main", timeout=15000)
            time.sleep(2.0)
            out3 = OUT_DIR / "ss_lapangan_baca_cad.png"
            page.screenshot(path=str(out3), clip={"x": 0, "y": 0, "width": 1280, "height": 1060})
            out3_crop = OUT_DIR / "ss_poster_cad.png"
            page.screenshot(path=str(out3_crop), clip={"x": 20, "y": 595, "width": 1240, "height": 395})
            print(f"[OK] Captured {out3.name} & {out3_crop.name}")

            # 4) Lapangan — Lacak Papua Pegunungan 3T (6-month OAT retention + TPT 3HP)
            page.goto(f"{base}/?peran=lapangan&modul=lacak&kab=9700", wait_until="domcontentloaded")
            page.add_style_tag(content=font_css)
            page.wait_for_selector("main", timeout=15000)
            time.sleep(1.5)
            out4 = OUT_DIR / "ss_lapangan_lacak_papua.png"
            page.screenshot(path=str(out4), clip={"x": 0, "y": 0, "width": 1240, "height": 760})
            print(f"[OK] Captured {out4.name}")

            browser.close()
    finally:
        httpd.shutdown()
        print("[DONE] Local preview server stopped cleanly.")


if __name__ == "__main__":
    main()
