// Hero concept prototypes. One concept shows at a time; the switcher keeps #concept in the address.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // ---------- shared copy ----------
  const bar = `<nav class="topbar" aria-label="About me"><b>Darren Russell · Product Designer &amp; Design Engineer</b><a href="https://www.linkedin.com/in/darren-russell-design">LinkedIn</a><a href="https://github.com/darrenR89">GitHub</a><a href="mailto:darren@darren-russell.com">darren@darren-russell.com</a></nav>`;
  const copy = `<p class="eyebrow">Design system audit · Staff Product Designer, Design Systems</p>
    <h1>Luxury Presence, from the <em>outside in</em></h1>
    <p class="lede">Before asking to help shape the system, I wanted to see it the way an agent's client does. So I signed up on an agent's site, used the app on my phone, and looked at what ships to the browser.</p>
    <p class="lede lede-2">The foundation is good. It just doesn't reach every product yet.</p>`;
  const stats = `<div class="stats"><div><b>4</b><span>products, each built on its own stack</span></div><div><b>~1,000</b><span>design tokens sent with every home-search page</span></div><div><b>5</b><span>different words for saving a home</span></div><div><b>3</b><span>text colours that fail WCAG AA contrast</span></div></div>`;
  $$('.hx').forEach(h => {
    const slot = $('.hx-bar-slot', h);
    if (slot) slot.outerHTML = bar; else $('.wrap', h).insertAdjacentHTML('afterbegin', bar);
    $$('.hx-copy-slot', h).forEach(s => s.innerHTML = copy);
    $$('.hx-stats-slot', h).forEach(s => s.innerHTML = stats);
  });

  // ---------- switcher ----------
  const CONCEPTS = [['xray', 'c-xray'], ['house', 'c-house'], ['turn', 'c-turn'], ['stack', 'c-stack']];
  const sw = $('.hx-switch');
  sw.innerHTML = `<span>Hero concept</span>` + CONCEPTS.map(([k, id], i) => `<button type="button" data-c="${k}">${i + 1} · ${$('#' + id).dataset.name}</button>`).join('');
  const started = {};
  function show(k) {
    if (!CONCEPTS.some(c => c[0] === k)) k = 'xray';
    CONCEPTS.forEach(([c, id]) => { $('#' + id).hidden = c !== k; });
    $$('button', sw).forEach(b => b.setAttribute('aria-pressed', b.dataset.c === k));
    if (!started[k]) { started[k] = true; INIT[k](); }
    // Some previews (htmlpreview) rewrite the base URL, where replaceState throws. The address is a nicety, so skip it there.
    try { history.replaceState(null, '', '#' + k); } catch (e) { /* ignore */ }
    window.scrollTo(0, 0);
    dispatchEvent(new Event('scroll'));
  }
  sw.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b.dataset.c); });

  // ---------- 1. X-ray lens ----------
  // Positions are percentages of the screenshot. Every note is from the audit.
  const FIND = [
    { x: 88, y: 1.5, w: 11.5, h: 6, k: 'Words', v: '"My Home Search" here, "Saved" in the app. I counted five words for saving a home.', s: 'One shared list of UI words' },
    { x: 83.5, y: 9.5, w: 7.5, h: 5.5, k: 'Structure', v: 'The List/Map switch is in the page twice, with opposite states, because desktop and mobile both ship.', s: 'One toggle, one state' },
    { x: 1.2, y: 27.4, w: 7.4, h: 5, k: 'Status', v: 'One of four ways the products show status: pill, dot, chip and photo label.', s: 'One status list on semantic tokens' },
    { x: 14.6, y: 27, w: 4.6, h: 6.6, k: 'Actions', v: 'Icon-only like and share buttons. On iOS the share button moves somewhere else.', s: 'One listing card spec' },
    { x: 0.8, y: 47.6, w: 7.8, h: 4.6, k: 'Headings', v: 'Every price in the results is an h2, so the heading outline is a list of prices. WCAG 1.3.1.', s: 'A heading rule in the page templates' },
    { x: 0.8, y: 52.2, w: 20.4, h: 3.6, k: 'Formatting', v: '"3 bd · 2 ba · 1,911 sqft". Beds and baths are written four ways across the products, and "2,860" sometimes loses its comma.', s: 'One shared formatter' },
    { x: 0.8, y: 57, w: 9.5, h: 3, k: 'Contrast', v: 'Small grey text. Three text colours sit under the 4.5:1 AA minimum, the lowest at 1.8:1.', s: 'Contrast checks on token pairs in CI' },
    { x: 67, y: 55, w: 18.5, h: 7.5, k: 'Map pins', v: '18 pins with no accessible name, and 16px targets where 24px is the minimum. WCAG 4.1.2 and 2.5.8.', s: 'A map pin component with a label and a real target' }
  ];
  const INIT_xray = () => {
    const root = $('#xr'), frame = $('.xr-frame', root), marks = $('.xr-marks', root);
    const card = $('.xr-card', root), count = $('.xr-count b', root);
    $('.xr-count span', root).textContent = FIND.length;
    marks.innerHTML = FIND.map((f, i) => `<i style="left:${f.x}%;top:${f.y}%;width:${f.w}%;height:${f.h}%"><em>${String(i + 1).padStart(2, '0')}</em></i>`).join('');
    const found = new Set();
    let pos = { x: 0, y: 0 }, target = { x: 0, y: 0 }, auto = !reduce, autoI = 0, last = -1, R = 96;
    const size = () => { const r = frame.getBoundingClientRect(); R = Math.max(64, Math.min(110, r.width * .13)); frame.style.setProperty('--r', R + 'px'); return r; };
    let rect = size();
    addEventListener('resize', () => { rect = size(); });
    const centre = f => ({ x: (f.x + f.w / 2) / 100 * rect.width, y: (f.y + f.h / 2) / 100 * rect.height });
    function hit() {
      let best = -1, bd = 1e9;
      FIND.forEach((f, i) => { const c = centre(f), d = Math.hypot(c.x - pos.x, c.y - pos.y); if (d < R * .8 && d < bd) { bd = d; best = i; } });
      $$('i', marks).forEach((m, i) => m.classList.toggle('on', i === best));
      if (best !== -1 && best !== last) {
        last = best; found.add(best); count.textContent = found.size;
        const f = FIND[best];
        card.innerHTML = `<p class="xr-k">${String(best + 1).padStart(2, '0')} · ${f.k}</p><p class="xr-v">${f.v}</p><p class="xr-s"><b>What I'd do</b> ${f.s}</p>`;
        card.classList.remove('in'); void card.offsetWidth; card.classList.add('in');
        if (found.size === FIND.length) root.classList.add('all');
      }
      if (best === -1) last = -1;
    }
    function place() { frame.style.setProperty('--x', pos.x + 'px'); frame.style.setProperty('--y', pos.y + 'px'); hit(); }
    // Before anyone touches it, the lens tours the findings on its own.
    function nextAuto() { const c = centre(FIND[autoI % FIND.length]); target = c; autoI++; }
    const c0 = centre(FIND[5]); pos = { ...c0 }; target = { ...c0 }; place();
    if (auto) { nextAuto(); setInterval(() => { if (auto && !document.hidden) nextAuto(); }, 2600); }
    (function tick() {
      pos.x += (target.x - pos.x) * (auto ? .06 : .35); pos.y += (target.y - pos.y) * (auto ? .06 : .35);
      place(); requestAnimationFrame(tick);
    })();
    const fromEvent = e => { rect = frame.getBoundingClientRect(); return { x: Math.max(0, Math.min(rect.width, e.clientX - rect.left)), y: Math.max(0, Math.min(rect.height, e.clientY - rect.top)) }; };
    const take = () => { auto = false; root.classList.add('live'); };
    frame.addEventListener('pointermove', e => { take(); target = fromEvent(e); });
    frame.addEventListener('pointerdown', e => { take(); target = fromEvent(e); });
    frame.addEventListener('keydown', e => {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (e.key === 'Tab') return;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); take(); target = centre(FIND[(last + 1) % FIND.length]); return; }
      if (!d) return; e.preventDefault(); take();
      target = { x: Math.max(0, Math.min(rect.width, target.x + d[0] * 28)), y: Math.max(0, Math.min(rect.height, target.y + d[1] * 28)) };
    });
  };

  // ---------- 2. Walk-in house (CSS 3D, no library) ----------
  const INIT_house = () => {
    const sec = $('#c-house'), view = $('.hs-view', sec), world = $('.hs-world', sec), house = $('.hs-house', sec);
    const W = 560, H = 300, D = 960, ROOF = 170, DOOR_W = 130, DOOR_H = 220, N = 8;
    const pl = (w, h, t, cls = '', inner = '') => `<div class="pl ${cls}" style="width:${w}px;height:${h}px;margin:${-h / 2}px 0 0 ${-w / 2}px;transform:${t}">${inner}</div>`;
    let html = '';
    // Side walls, floor and roof are cut into strips so the camera can pass through cleanly.
    for (let i = 0; i < N; i++) {
      const z = -D / 2 + D / N * (i + .5), d = D / N;
      html += pl(d, H, `translate3d(${-W / 2}px,0,${z}px) rotateY(90deg)`, 'w side');
      html += pl(d, H, `translate3d(${W / 2}px,0,${z}px) rotateY(-90deg)`, 'w side');
      html += pl(W, d, `translate3d(0,${H / 2}px,${z}px) rotateX(90deg)`, 'w floor');
      const L = Math.hypot(W / 2, ROOF), a = Math.atan2(ROOF, W / 2) * 180 / Math.PI;
      html += pl(L, d, `translate3d(${-W / 4}px,${-H / 2 - ROOF / 2}px,${z}px) rotateZ(${-a}deg) rotateX(90deg)`, 'w roof');
      html += pl(L, d, `translate3d(${W / 4}px,${-H / 2 - ROOF / 2}px,${z}px) rotateZ(${a}deg) rotateX(90deg)`, 'w roof');
    }
    const side = (W - DOOR_W) / 2;
    html += pl(side, H, `translate3d(${-(DOOR_W / 2 + side / 2)}px,0,${D / 2}px)`, 'w front');
    html += pl(side, H, `translate3d(${DOOR_W / 2 + side / 2}px,0,${D / 2}px)`, 'w front');
    html += pl(DOOR_W, H - DOOR_H, `translate3d(0,${-H / 2 + (H - DOOR_H) / 2}px,${D / 2}px)`, 'w front');
    html += pl(DOOR_W, DOOR_H, `translate3d(0,${H / 2 - DOOR_H / 2}px,${D / 2}px)`, 'door');
    const gable = `<svg viewBox="0 0 ${W} ${ROOF}" preserveAspectRatio="none"><polygon points="0,${ROOF} ${W / 2},1 ${W},${ROOF}"/></svg>`;
    html += pl(W, ROOF, `translate3d(0,${-H / 2 - ROOF / 2}px,${D / 2}px)`, 'gable', gable);
    html += pl(W, ROOF, `translate3d(0,${-H / 2 - ROOF / 2}px,${-D / 2}px)`, 'gable', gable);
    html += pl(W, H, `translate3d(0,0,${-D / 2}px)`, 'w back');
    // Inside: the system on the back wall, the products on the side walls.
    const sw = ['#000', '#262626', '#595959', '#bababa', '#f2f2f2', '#e5b86c', '#9c4dff', '#2e7d32', '#c62828', '#1565c0'];
    const tokens = `<div class="in-tokens"><p>The system</p><div class="sw">${sw.map(c => `<i style="background:${c}"></i>`).join('')}</div><div class="names"><code>color.brand.accent</code><code>system.surface</code><code>space.400</code><code>radius.md</code><code>component.button.bg</code></div><b>~1,000 tokens</b></div>`;
    html += pl(W - 60, H - 40, `translate3d(0,0,${-D / 2 + 3}px)`, 'inside', tokens);
    const shot = (src, k) => `<figure><img src="${src}" alt=""><figcaption>${k}</figcaption></figure>`;
    html += pl(D - 140, H - 70, `translate3d(${-W / 2 + 3}px,0,${-40}px) rotateY(90deg)`, 'inside walls', shot('img/site-jade-hero.jpg', 'Agent websites') + shot('img/web-search-desktop.jpg', 'Home search'));
    html += pl(D - 140, H - 70, `translate3d(${W / 2 - 3}px,0,${-40}px) rotateY(-90deg)`, 'inside walls', shot('img/agent-dashboard.jpg', 'Agent dashboard') + shot('img/ios-for-you.jpg', 'iOS app'));
    house.innerHTML = html;

    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const mix = (a, b, t) => a + (b - a) * t;
    const KEY = [ // p, rotateY, rotateX, translateZ, translateY
      [0, -32, -14, -760, 30, 330],
      [.55, -4, -6, 120, -10, 0],
      [1, 0, -2, 860, -30, 0]
    ];
    function frame(p) {
      let i = 0; while (i < KEY.length - 2 && p > KEY[i + 1][0]) i++;
      const a = KEY[i], b = KEY[i + 1], t = ease(Math.min(1, Math.max(0, (p - a[0]) / (b[0] - a[0]))));
      const s = Math.max(innerWidth < 700 ? .55 : 0, Math.min(1, innerWidth / 1180) * Math.min(1, innerHeight / 760));
      view.style.perspective = 900 * s + 'px';
      world.style.transform = `translate3d(${mix(a[5], b[5], t) * s * (innerWidth > 900 ? 1 : 0)}px,${mix(a[4], b[4], t) * s}px,${mix(a[3], b[3], t) * s}px) rotateX(${mix(a[2], b[2], t)}deg) rotateY(${mix(a[1], b[1], t)}deg)`;
      house.style.transform = `scale3d(${s},${s},${s})`;
      sec.style.setProperty('--p', p.toFixed(3));
      sec.classList.toggle('in', p > .82);
    }
    if (reduce) { sec.classList.add('still'); frame(.12); return; }
    const onScroll = () => {
      if (sec.hidden) return;
      const track = $('.hs-track', sec), r = track.getBoundingClientRect(), run = track.offsetHeight - innerHeight;
      frame(Math.min(1, Math.max(0, -r.top / Math.max(1, run))));
    };
    addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
  };

  // ---------- 3. Product turntable ----------
  const PRODUCTS = [
    { src: 'img/site-jade-hero.jpg', k: 'Agent websites', v: 'jQuery and Handlebars, with their own CSS variables', cls: 'wide' },
    { src: 'img/web-search-desktop.jpg', k: 'Home search', v: 'Next.js, Tailwind and Base UI, with ~1,000 tokens', cls: 'wide' },
    { src: 'img/ios-for-you.jpg', k: 'iOS app', v: 'React Native and Expo', cls: 'phone' },
    { src: 'img/agent-dashboard.jpg', k: 'Agent dashboard', v: 'React, single-spa and styled-components', cls: 'wide short' }
  ];
  const INIT_turn = () => {
    const root = $('#tt'), ring = $('.tt-ring', root), label = $('.tt-label', root);
    ring.innerHTML = PRODUCTS.map((p, i) => `<figure class="tt-card ${p.cls}" data-i="${i}"><img src="${p.src}" alt="${p.k}" draggable="false"><figcaption>${p.k}</figcaption></figure>`).join('');
    const cards = $$('.tt-card', ring), step = 360 / PRODUCTS.length;
    let a = 0, target = null, vel = 0, drag = null, cur = -1, idle = 0;
    const R = () => Math.min(400, Math.max(230, root.clientWidth * .34));
    function render() {
      const r = R();
      cards.forEach((c, i) => {
        const ang = i * step + a, rad = ang * Math.PI / 180, depth = (Math.cos(rad) + 1) / 2;
        c.style.transform = `rotateY(${i * step}deg) translateZ(${r}px)`;
        c.style.opacity = (.35 + depth * .65).toFixed(2);
        c.style.filter = `brightness(${(.45 + depth * .55).toFixed(2)})`;
      });
      ring.style.transform = `translateZ(${-r}px) rotateY(${a}deg)`;
      const front = ((Math.round(-a / step) % PRODUCTS.length) + PRODUCTS.length) % PRODUCTS.length;
      if (front !== cur) { cur = front; label.innerHTML = `<b>${PRODUCTS[front].k}</b><span>${PRODUCTS[front].v}</span>`; cards.forEach((c, i) => c.classList.toggle('front', i === front)); }
    }
    (function tick() {
      if (!drag) {
        if (target !== null) { a += (target - a) * .12; if (Math.abs(target - a) < .05) { a = target; target = null; } }
        else a += vel;
      }
      render(); requestAnimationFrame(tick);
    })();
    const go = d => { const base = Math.round(a / step) * step; target = base - d * step; };
    // Rests on each product, then turns to the next. Any interaction pauses it for a while.
    if (!reduce) setInterval(() => { if (!drag && !document.hidden && Date.now() - idle > 6000) go(1); }, 3200);
    const touch = () => { idle = Date.now(); };
    root.addEventListener('pointerdown', touch); root.addEventListener('keydown', touch); root.addEventListener('click', touch);
    $('.tt-prev', root).onclick = () => go(-1);
    $('.tt-next', root).onclick = () => go(1);
    const view = $('.tt-view', root);
    view.addEventListener('pointerdown', e => { drag = { x: e.clientX, a }; vel = 0; target = null; view.setPointerCapture(e.pointerId); root.classList.add('drag'); });
    view.addEventListener('pointermove', e => { if (drag) a = drag.a + (e.clientX - drag.x) * .35; });
    const end = () => { if (!drag) return; drag = null; root.classList.remove('drag'); target = Math.round(a / step) * step; };
    view.addEventListener('pointerup', end); view.addEventListener('pointercancel', end);
    root.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); });
  };

  // ---------- 4. Layer stack ----------
  const INIT_stack = () => {
    const sec = $('#c-stack'), slot = $('.hx-copy-slot', sec);
    const sw = ['#000', '#595959', '#bababa', '#f2f2f2', '#e5b86c', '#9c4dff', '#2e7d32', '#c62828'];
    slot.insertAdjacentHTML('afterend', `<div class="stk" aria-hidden="true"><div class="stk-s">
      <div class="lay l1"><div class="sw">${sw.map(c => `<i style="background:${c}"></i>`).join('')}</div><span>Tokens</span></div>
      <div class="lay l2"><div class="cmps"><b class="lp-btn lp-btn--fill">Save search</b><b class="lp-chip">For sale</b><b class="lp-badge lp-badge--success">Active</b><b class="lp-chip">Any price</b></div><span>Words, components, behaviour</span></div>
      <div class="lay l3"><div class="prods"><img src="img/site-jade-hero.jpg" alt=""><img src="img/web-search-desktop.jpg" alt=""><img src="img/ios-for-you.jpg" alt=""><img src="img/agent-dashboard.jpg" alt=""></div><span>Four products</span></div>
    </div><p class="stk-hint">Hover to line the products up</p></div>`);
    const stk = $('.stk', sec), s = $('.stk-s', sec);
    let tx = 0, ty = 0, cx = 0, cy = 0;
    stk.addEventListener('pointermove', e => { const r = stk.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - .5; ty = (e.clientY - r.top) / r.height - .5; });
    stk.addEventListener('pointerleave', () => { tx = ty = 0; });
    if (reduce) return;
    (function tick() { cx += (tx - cx) * .08; cy += (ty - cy) * .08; s.style.setProperty('--tx', cx.toFixed(3)); s.style.setProperty('--ty', cy.toFixed(3)); requestAnimationFrame(tick); })();
  };

  const INIT = { xray: () => INIT_xray(), house: INIT_house, turn: INIT_turn, stack: INIT_stack };
  show(location.hash.slice(1) || new URLSearchParams(location.search).get('c'));
})();
