# Carburadores Pinedo
Landing estática (HTML/CSS/JS, sin build). Datos editables en `config.js`.

## Regenerar logo JPG y catálogo PDF
Requisitos: Node, Python, `pip install playwright` y `python -m playwright install chromium`.
```
python tools/build_assets.py        # logo.jpg + catalogo.pdf
python tools/build_assets.py logo   # solo assets/logo.jpg (1200x1200 desde assets/logo.svg)
python tools/build_assets.py pdf    # solo assets/catalogo.pdf (usa config.js: vitrina + catalogo)
```
Despliegue: GitHub Pages (main, raíz), Netlify o Cloudflare Pages (sin build, directorio raíz).
