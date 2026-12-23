"""Genera assets/logo.jpg (1200x1200) y assets/catalogo.pdf.
Uso (desde la raíz del proyecto):  python tools/build_assets.py [logo|pdf]
Requisitos: pip install playwright && python -m playwright install chromium
Fuente única de datos: config.js (vitrina + catalogo). Logo: assets/logo.svg
"""
import json, subprocess, sys, html, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
BG = "#0B0E12"

def load_config():
    js = "global.window={};require(process.argv[1]);console.log(JSON.stringify(window.CONFIG))"
    out = subprocess.check_output(["node", "-e", js, str(ROOT / "config.js")], text=True, encoding="utf-8")
    return json.loads(out)

def build_logo(browser):
    svg = (ROOT / "assets" / "logo.svg").read_text(encoding="utf-8")
    page = browser.new_page(viewport={"width": 1200, "height": 1200})
    page.set_content(f"""<style>html,body{{margin:0;background:{BG};width:1200px;height:1200px}}
    body{{display:flex;align-items:center;justify-content:center}} svg{{width:900px;height:900px}}</style>{svg}""")
    page.screenshot(path=str(ROOT / "assets" / "logo.jpg"), type="jpeg", quality=95)
    page.close(); print("OK assets/logo.jpg")

CSS = f"""
@page{{size:A4;margin:0}}
*{{box-sizing:border-box;margin:0}}
body{{font-family:'Inter','Segoe UI',Arial,sans-serif;color:#E7ECF2;background:{BG}}}
.pg{{width:210mm;height:297mm;padding:14mm;page-break-after:always;position:relative;overflow:hidden;background:{BG}}}
h1,h2{{font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif;text-transform:uppercase;letter-spacing:.02em}}
.cover{{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10mm}}
.cover img{{width:90mm;height:90mm;border-radius:10mm;border:1px solid #262F3B}}
.cover h1{{font-size:46pt;line-height:1}} .cover h1 b{{color:#E04F1D}}
.cover p{{font-size:15pt;color:#C4CCD6;max-width:150mm}}
.badge{{border:2px solid #E04F1D;border-radius:10mm;padding:5mm 10mm;font-size:16pt;font-weight:700;color:#fff}}
.hd{{display:flex;align-items:center;gap:6mm;border-bottom:1px solid #262F3B;padding-bottom:4mm;margin-bottom:8mm}}
.hd img{{width:14mm;height:14mm;border-radius:2.5mm;border:1px solid #262F3B}} .hd h2{{font-size:20pt}} .hd span{{margin-left:auto;font-size:9pt;color:#98A3B1;text-align:right}}
.grid{{display:grid;grid-template-columns:1fr 1fr;gap:8mm}}
.it{{background:#131820;border:1px solid #262F3B;border-radius:4mm;overflow:hidden}}
.it img{{width:100%;height:84mm;object-fit:cover;display:block}}
.it div{{padding:4mm 5mm 5mm}} .it b{{display:block;font-size:12pt}} .it i{{font-style:normal;font-size:9pt;color:#98A3B1;letter-spacing:.08em}}
.ft{{position:absolute;left:14mm;right:14mm;bottom:9mm;font-size:8.5pt;color:#98A3B1;border-top:1px solid #262F3B;padding-top:3mm;display:flex;justify-content:space-between}}
.end{{display:flex;flex-direction:column;justify-content:center;gap:8mm;text-align:center;align-items:center}}
.end h2{{font-size:34pt}} .end h2 b{{color:#E04F1D}} .end img{{width:50mm;border-radius:6mm;border:1px solid #262F3B}}
.end .c{{font-size:14pt;line-height:1.9}} .end a{{color:#F08A5D;text-decoration:none}}
"""

def build_pdf(browser, cfg):
    stock = cfg["stockTexto"]
    items = [(p["image"], p["title"]) for p in cfg["vitrina"]] + [tuple(x) for x in cfg["catalogo"]]
    seen, uniq = set(), []
    for img, t in items:
        if img not in seen: seen.add(img); uniq.append((img, t))
    uri = lambda rel: (ROOT / rel).as_uri()
    ft = f'<div class="ft"><span>Carburadores Pinedo · WhatsApp {cfg["telefonoVisible"]}</span><span>Muestra del catálogo · {stock}</span></div>'
    pages = [f"""<section class="pg cover"><img src="{uri('assets/logo.jpg')}">
      <h1>Carburadores <b>Pinedo</b></h1>
      <p>Venta de carburadores nuevos y seminuevos · Repuestos de carburador · Reparación y armado · Para automóviles</p>
      <div class="badge">+300 productos en stock</div>
      <p>Este catálogo es una muestra. Consulta por tu modelo, código o chasis y confirmamos compatibilidad por WhatsApp.</p></section>"""]
    n = (len(uniq) + 3) // 4
    for i in range(n):
        chunk = uniq[i*4:(i+1)*4]
        cards = "".join(f'<div class="it"><img src="{uri(img)}"><div><b>{html.escape(t)}</b><i>REF. FOTO {pathlib.Path(img).stem.upper()}</i></div></div>' for img, t in chunk)
        pages.append(f'<section class="pg"><div class="hd"><img src="{uri("assets/logo.jpg")}"><h2>Muestra del catálogo</h2><span>Página {i+1} de {n}<br>{stock}</span></div><div class="grid">{cards}</div>{ft}</section>')
    pages.append(f"""<section class="pg end"><img src="{uri('assets/logo.jpg')}">
      <h2>¿No ves tu <b>modelo</b>?</h2><p style="font-size:14pt;color:#C4CCD6">Tenemos {stock}. Carburadores nuevos y seminuevos, repuestos, reparación y armado para automóviles. Escríbenos con tu código, modelo o chasis.</p>
      <div class="c">WhatsApp / Tel.: <a href="https://wa.me/{cfg['whatsapp']}">{cfg['telefonoVisible']}</a><br>
      {cfg['correo']}<br>{cfg['direccion']}<br>
      Facebook: <a href="{cfg['facebook']}">{cfg['facebook']}</a><br>Pagos: {', '.join(cfg['pagos'])}</div></section>""")
    page = browser.new_page()
    f = ROOT / "tools" / "_catalogo.html"
    f.write_text(f'<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Inter:wght@400;600;700&display=swap" rel="stylesheet"><style>{CSS}</style>{"".join(pages)}', encoding="utf-8")
    page.goto(f.as_uri(), wait_until="networkidle")
    page.evaluate("document.fonts.ready")
    page.pdf(path=str(ROOT / "assets" / "catalogo.pdf"), prefer_css_page_size=True, print_background=True)
    page.close(); f.unlink()
    print(f"OK assets/catalogo.pdf ({len(uniq)} fotos, {n+2} páginas)")

if __name__ == "__main__":
    what = sys.argv[1] if len(sys.argv) > 1 else "all"
    with sync_playwright() as p:
        b = p.chromium.launch()
        if what in ("all", "logo"): build_logo(b)
        if what in ("all", "pdf"): build_pdf(b, load_config())
        b.close()


