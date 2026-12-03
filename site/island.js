// Floating island header: shows the section you're in, opens a section menu, and traces
// its outline as you scroll down the page.
(() => {
  const wrap = document.getElementById('isl-wrap'); if (!wrap) return;
  const btn = document.getElementById('isl'), menu = document.getElementById('isl-menu');
  const nm = document.getElementById('isl-nm'), num = document.getElementById('isl-n'), t = document.getElementById('isl-t');
  const rects = wrap.querySelectorAll('.isl-trace rect');
  const links = [...menu.querySelectorAll('a')];
  const secs = links.map(a => document.getElementById(a.getAttribute('href').split('#').pop()));
  let len = 0, cur = -1;
  function size() {
    const w = wrap.offsetWidth, h = wrap.offsetHeight;
    rects.forEach(r => { r.setAttribute('width', w - 1); r.setAttribute('height', h - 1); r.setAttribute('rx', (h - 1) / 2); });
    len = 2 * (w - h) + Math.PI * (h - 1); t.style.strokeDasharray = len; update();
  }
  function update() {
    const max = document.documentElement.scrollHeight - innerHeight, k = max > 0 ? Math.min(1, scrollY / max) : 0;
    t.style.strokeDashoffset = len * (1 - k);
    let i = 0; secs.forEach((s, j) => { if (s && s.getBoundingClientRect().top < innerHeight * .4) i = j; });
    if (i !== cur) {
      const first = cur < 0; cur = i;
      links.forEach((a, j) => a.classList.toggle('cur', j === i));
      const label = links[i].textContent.replace(/^\d+/, '');
      num.textContent = `${String(i).padStart(2, '0')} / ${String(links.length - 1).padStart(2, '0')}`;
      btn.setAttribute('aria-label', `${label}. Open section menu`);
      if (first) nm.textContent = label;
      else { nm.classList.add('swap'); setTimeout(() => { nm.textContent = label; nm.classList.remove('swap'); size(); }, 180); }
    }
  }
  const open = on => { menu.hidden = !on; btn.setAttribute('aria-expanded', on); };
  btn.addEventListener('click', e => { e.stopPropagation(); open(menu.hidden); if (!menu.hidden) links[Math.max(cur, 0)].focus(); });
  links.forEach(a => a.addEventListener('click', () => open(false)));
  document.addEventListener('click', e => { if (!wrap.contains(e.target)) open(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { open(false); btn.focus(); } });
  addEventListener('scroll', update, { passive: true }); addEventListener('resize', size);
  if (document.fonts) document.fonts.ready.then(size);
  if ('ResizeObserver' in window) new ResizeObserver(size).observe(wrap);
  addEventListener('load', size);
  size();
})();
