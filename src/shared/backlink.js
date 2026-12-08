// Small floating "back to showroom" pill, styled inline so it is immune to each kit's global CSS.
const a = document.createElement('a');
a.href = '/jg-ui-showroom/';
a.textContent = '← UI Showroom';
a.setAttribute('aria-label', 'Back to UI Showroom');
a.style.cssText = [
  'position:fixed','top:10px','left:10px','z-index:2147483000',
  'font:600 12px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif',
  'letter-spacing:.04em','color:#fff','background:rgba(15,15,20,.88)',
  'border:1px solid rgba(255,255,255,.25)','border-radius:999px',
  'padding:8px 14px','text-decoration:none','backdrop-filter:blur(6px)',
  'box-shadow:0 2px 10px rgba(0,0,0,.4)'
].join(';');
document.body.appendChild(a);
