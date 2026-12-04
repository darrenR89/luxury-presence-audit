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

// keep the last two words of a text block together so no line ends with one orphan word
(() => {
  document.querySelectorAll('h1,h2,h3,h4,p,li,td,dd,summary,figcaption,b').forEach(el => {
    if (el.closest('.pv,svg,#builder,code,pre,.num,.cap,.eyebrow')) return;
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let last = null, n;
    while ((n = tw.nextNode())) if (n.textContent.trim()) last = n;
    if (!last || last.parentElement.closest('code')) return;
    const m = last.textContent.match(/^([\s\S]*\S)[ ]+(\S+\s*)$/); if (!m) return;
    const tail = m[1].split(/\s/).pop() + ' ' + m[2].trim(); if (tail.length > 22) return;
    const before = last.textContent; last.textContent = m[1] + '\u00A0' + m[2];
    const rg = document.createRange(); rg.selectNodeContents(last); const box = el.getBoundingClientRect();
    if ([...rg.getClientRects()].some(r => r.right > box.right + 1 || r.right > document.documentElement.clientWidth)) last.textContent = before;
  });
})();
