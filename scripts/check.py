"""Smoke-test built pages in headless Chrome: screenshots, console errors, HTTP >= 400, external requests.
Setup:  pip install playwright && playwright install chromium
Run:    npm run build && python3 scripts/serve.py &   then   python3 scripts/check.py [page.html ...]
Env:    CHROME_PATH=/path/to/chrome (optional; defaults to Playwright's Chromium), PORT=4173"""
import sys, os
from playwright.sync_api import sync_playwright
PORT = os.environ.get('PORT', '4173')
BASE = f'http://127.0.0.1:{PORT}/jg-ui-showroom/'
OUT = os.path.join(os.path.dirname(__file__), '..', 'shots'); os.makedirs(OUT, exist_ok=True)
pages = sys.argv[1:] or ['index.html', 'lcars.html', 'materia.html', 'warcraftcn.html', 'snes.html']
with sync_playwright() as p:
    kw = {'args': ['--no-sandbox']}
    if os.environ.get('CHROME_PATH'): kw['executable_path'] = os.environ['CHROME_PATH']
    b = p.chromium.launch(**kw)
    for name in pages:
        ctx = b.new_context(viewport={'width': 1440, 'height': 900}); pg = ctx.new_page()
        errs, ext, bad = [], set(), []
        pg.on('console', lambda m, e=errs: e.append(f'{m.type}: {m.text[:300]}') if m.type in ('error', 'warning') else None)
        pg.on('pageerror', lambda e, E=errs: E.append('PAGEERROR: ' + str(e)[:400]))
        pg.on('request', lambda r, ext=ext: ext.add(r.url) if not r.url.startswith((BASE, 'data:', 'blob:')) else None)
        pg.on('response', lambda r, bad=bad: bad.append(f'{r.status} {r.url}') if r.status >= 400 else None)
        pg.goto(BASE + name, wait_until='networkidle'); pg.wait_for_timeout(1500)
        stem = name.replace('.html', '')
        pg.screenshot(path=f'{OUT}/{stem}-top.png'); pg.screenshot(path=f'{OUT}/{stem}-full.png', full_page=True)
        print(f'== {name}')
        print('  external requests:', sorted(ext) or 'none')
        print('  http>=400:', bad or 'none')
        print('  console:', errs[:12] or 'clean')
        ctx.close()
    b.close()
