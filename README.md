# jg-ui-showroom

Internal showcase of third-party, game/franchise-themed UI kits. Each kit gets its own
**Kitchen Sink** page, and the landing page has a card (description + screenshot) per kit.
None of the kits are authored here; they are fan-made libraries shown for internal evaluation.

| Kit | Franchise | Page | Source |
| --- | --- | --- | --- |
| warcraftcn/ui | Warcraft | `warcraftcn.html` | vendored from https://www.warcraftcn.com (copy-paste shadcn-style source) in `src/warcraftcn/` |
| LCARS Core | Star Trek | `lcars.html` | npm `@openfantasymap/lcars-core` + `lcars-react` |
| Materia UI | Final Fantasy VII | `materia.html` | npm `@bruceblay/materia-ui` |
| SNES.css | Super Nintendo | `snes.html` | npm `snes.css` (CSS copied to `src/snes/snes.css` with its Google Fonts `@import` removed) |
| react-warcraft-ui | Warcraft III | landing card only | not embedded: needs game assets from a licensed install |

## How it works

- Vite multi-page build: every kit is its own HTML entry (`*.html` → `src/<kit>/main.jsx`) so global CSS
  (Tailwind 4 in warcraftcn, resets in the others) never collides.
- No runtime calls to outside services: fonts come from Fontsource, images are copied into the bundle.
- `base` is `/jg-ui-showroom/` in `vite.config.js` (Spin serves the app under that path).
- `src/shared/backlink.js` adds the floating "← UI Showroom" pill to every kit page.
- Landing page screenshots live in `public/previews/<kit>.png` (960×600).

## Run

```bash
npm install
npm run dev      # http://localhost:5173/jg-ui-showroom/
npm run build    # outputs dist/
```

## Test helpers (`scripts/`)

```bash
pip install playwright pillow && playwright install chromium
npm run build
python3 scripts/serve.py &                 # serves dist/ at http://127.0.0.1:4173/jg-ui-showroom/
python3 scripts/check.py                   # screenshots + console/network checks for every page (-> shots/)
python3 scripts/make-previews.py snes      # rebuild a landing-card preview from shots/
```

## Add a kit

1. `npm i <package>` (or vendor its source under `src/<kit>/`).
2. Create `<kit>.html` (copy an existing one) and `src/<kit>/main.jsx` with the kitchen sink; import `../shared/backlink.js`.
3. Add the entry to `build.rollupOptions.input` in `vite.config.js`.
4. Add a card to `index.html` and a `public/previews/<kit>.png`.
5. Grep the build output for `https://` to confirm there are no external URLs.

## Deploy to Spin

Spin app name: `jg-ui-showroom` (Rocket SSO, internal only). Build, then upload the files in `dist/`
(text and binary) with the Spin MCP tools `get-upload-url` → PUT each file → `finalize-upload`.
Spin injects `<base href="/jg-ui-showroom/">`, which is why Vite `base` is absolute.

## Licenses / credits

Each kit keeps its own license (MIT for the ones used here). Franchise names and artwork belong to their owners.
