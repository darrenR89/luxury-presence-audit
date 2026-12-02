// Brand recipes: a few inputs per agent; the system derives accessible text colours from them.
const recipes = {
  estate: {
    name: 'Jane Doe Estates', head: 'Homes of distinction',
    primary: '#0d0d0d', accent: '#e5b86c', bg: '#f6f1e7',
    display: "'Italiana', serif", displayWeight: 400, track: '.02em', case: 'none',
    body: 'Inter, sans-serif', radius: '4px', btnRadius: '2px',
    photo: 'linear-gradient(170deg,#2b2a26 0%,#6b5a43 45%,#c7a879 100%)',
    shape: 'Soft · 4px', motion: 'Slow fades'
  },
  modern: {
    name: 'NORTH/WEST', head: 'Live in the line',
    primary: '#111111', accent: '#ff5a1f', bg: '#ffffff',
    display: "'Space Grotesk', sans-serif", displayWeight: 600, track: '-.03em', case: 'none',
    body: 'Inter, sans-serif', radius: '0px', btnRadius: '0px',
    photo: 'linear-gradient(150deg,#1c1c1c 0%,#4a4a4a 50%,#bdbdbd 100%)',
    shape: 'Sharp · 0px', motion: 'Snappy'
  },
  coastal: {
    name: 'Shoreline Homes', head: 'Life by the water',
    primary: '#0f3b4c', accent: '#7fc8d6', bg: '#f3f7f6',
    display: "'Cormorant Garamond', serif", displayWeight: 600, track: '0', case: 'none',
    body: 'Inter, sans-serif', radius: '28px', btnRadius: '999px',
    photo: 'linear-gradient(175deg,#9fd3df 0%,#e8dcc4 58%,#c2a57d 100%)',
    shape: 'Rounded · 28px', motion: 'Gentle drift'
  }
};

const hex = h => { h = h.replace('#', ''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); };
const toHex = rgb => '#' + rgb.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
const lum = h => { const c = hex(h).map(v => v / 255).map(v => v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4)); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const onColor = bg => ratio('#ffffff', bg) >= ratio('#000000', bg) ? '#ffffff' : '#000000';
// Darken the accent toward black until it reads as text on the background (4.5:1).
const accentText = (accent, bg) => { let c = hex(accent), t = toHex(c); for (let i = 0; i < 40 && ratio(t, bg) < 4.5; i++) { c = c.map(v => v * .94); t = toHex(c); } return t; };

function apply(key) {
  const r = recipes[key];
  const at = accentText(r.accent, r.bg), op = onColor(r.primary);
  const vars = {
    '--b-bg': r.bg, '--b-ink': onColor(r.bg) === '#000000' ? '#111' : '#fff', '--b-primary': r.primary, '--b-on-primary': op,
    '--b-accent': r.accent, '--b-accent-text': at, '--b-display': r.display, '--b-display-weight': r.displayWeight,
    '--b-display-track': r.track, '--b-display-case': r.case, '--b-body': r.body, '--b-radius': r.radius,
    '--b-btn-radius': r.btnRadius, '--b-photo': r.photo
  };
  const root = document.getElementById('recipes');
  Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
  document.getElementById('sname').textContent = r.name;
  document.getElementById('aname').textContent = r.name;
  document.getElementById('shead').textContent = r.head;
  document.getElementById('inputs').innerHTML =
    `<dt>Primary</dt><dd>${r.primary}</dd><dt>Accent</dt><dd>${r.accent}</dd><dt>Background</dt><dd>${r.bg}</dd>` +
    `<dt>Display</dt><dd>${r.display.split(',')[0].replace(/'/g, '')}</dd><dt>Shape</dt><dd>${r.shape}</dd><dt>Motion</dt><dd>${r.motion}</dd>`;
  const raw = ratio(r.accent, r.bg), fixed = ratio(at, r.bg), btn = ratio(op, r.primary);
  const badge = (v, ok) => `<span class="lp-badge ${ok ? 'lp-badge--success' : 'lp-badge--alert'}">${v.toFixed(1)}:1</span>`;
  document.getElementById('guard').innerHTML =
    `<div><span>Accent as text, raw</span>${badge(raw, raw >= 4.5)}</div>` +
    `<div><span>Accent text, generated <code>${at}</code></span>${badge(fixed, fixed >= 4.5)}</div>` +
    `<div><span>Button label on primary</span>${badge(btn, btn >= 4.5)}</div>`;
  document.querySelectorAll('.recipe-pick button').forEach(b => b.setAttribute('aria-pressed', b.dataset.r === key));
}
document.querySelectorAll('.recipe-pick button').forEach(b => b.addEventListener('click', () => apply(b.dataset.r)));
apply('estate');
