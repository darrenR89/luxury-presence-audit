// Brand recipe builder: two styles, rearrangeable sections with layout variants, and tokens generated from a few inputs.
(() => {
  const root = document.getElementById('builder');
  if (!root) return;

  const STYLES = {
    estate: {
      label: 'Estate', primary: '#0d0d0d', surface: '#f6f1e7', ink: '#1b1a17', accent: '#e5b86c',
      display: "'Italiana', serif", displayWeight: 400, displayTrack: '.02em', body: "'Inter', sans-serif",
      radiusMedia: '2px', radiusControl: '2px', btnCase: 'uppercase', btnTrack: '.14em', section: '72px',
      photos: ['#2b2a26,#6b5a43,#c7a879', '#3a3329,#8a7558,#e0c9a0', '#1f2326,#55585a,#b9a88a', '#4a3b2c,#9b7f5d,#efd9b4'],
      img: { hero: '1756435292384-1bf32eff7baf', list: ['1599696848652-f0ff23bc911f', '1600210491892-03d54c0aaf87', '1580587771525-78b9dba3b914', '1613545325278-f24b0cae1224'], areas: ['1512917774080-9991f1c4c750', '1757361652977-218a1173e8d6', '1762811054950-b74e0a055c80', '1628744448839-a475cc0e90c3'] },
      tag: 'Beverly Hills · Bel Air · Malibu', head: 'Homes of distinction', sub: 'Twenty-five years selling the Westside\'s finest homes.'
    },
    modern: {
      label: 'Modern', primary: '#111111', surface: '#ffffff', ink: '#111111', accent: '#ff5a1f',
      display: "'Space Grotesk', sans-serif", displayWeight: 600, displayTrack: '-.035em', body: "'Inter', sans-serif",
      radiusMedia: '22px', radiusControl: '999px', btnCase: 'none', btnTrack: '0', section: '56px',
      photos: ['#1c1c1c,#4a4a4a,#bdbdbd', '#25303a,#5d7486,#c9d6df', '#2d2d2d,#6e6e6e,#dcdcdc', '#203038,#47697a,#a8c3cf'],
      img: { hero: '1613977257592-4871e5fcd7c4', list: ['1762811054947-605b20298615', '1758565811176-ccd94357a844', '1706808849780-7a04fbac83ef', '1564078516393-cf04bd966897'], areas: ['1766603636700-e9d80473f40f', '1771366260867-7e07094579d7', '1679364297777-1db77b6199be', '1723110994499-df46435aa4b3'] },
      tag: 'Los Angeles · Modern homes', head: 'Live in the line', sub: 'Architect-designed homes, sold by people who love them.'
    }
  };
  const ACCENTS = [['Gold', '#e5b86c'], ['Ember', '#ff5a1f'], ['Coast', '#7fc8d6'], ['Rose', '#e8a0a8'], ['Sage', '#9bb68a']];

  const TYPES = {
    hero: { name: 'Hero', variants: { full: 'Full photo', split: 'Split', type: 'Big type' } },
    stats: { name: 'Stats', variants: { row: 'Row', band: 'Dark band' } },
    listings: { name: 'Listings', variants: { grid: 'Grid', feature: 'Feature', carousel: 'Carousel' } },
    about: { name: 'About', variants: { left: 'Photo left', right: 'Photo right' } },
    areas: { name: 'Areas', variants: { tiles: 'Tiles', list: 'List' } },
    press: { name: 'Press', variants: { logos: 'Logos', quote: 'Quote' } },
    contact: { name: 'Contact', variants: { band: 'Band', form: 'Form' } },
    // Home search is an app page: fixed order, but each part has its own settings.
    header: { name: 'Header', variants: { center: 'Logo centre', left: 'Logo left' } },
    filters: { name: 'Filters', variants: { full: 'Full bar', compact: 'Compact' } },
    results: { name: 'Results', variants: { grid: 'Grid', list: 'List' } },
    map: { name: 'Map', variants: { right: 'Map right', left: 'Map left' } }
  };

  // What each section can change. Every option maps to a token or a token multiple, so nothing leaves the system.
  const BG = { surface: 'Surface', tint: 'Tint', dark: 'Dark', photo: 'Photo' };
  function optionsFor(s) {
    const o = [['variant', 'Layout', Object.keys(TYPES[s.type].variants), TYPES[s.type].variants]];
    if (s.type === 'header') {
      o.push(['bg', 'Background', ['surface', 'dark'], BG]);
      if (state.surface === 'site' && heroFirst()) o.push(['over', 'Over photo', ['transparent', 'solid'], { transparent: 'Transparent', solid: 'Solid' }]);
      return o;
    }
    if (s.type === 'filters') { o.push(['bg', 'Background', ['surface', 'tint'], BG]); return o; }
    if (s.type === 'results') {
      if (s.variant === 'grid') o.push(['cols', 'Columns', ['1', '2'], { 1: '1', 2: '2' }]);
      o.push(['card', 'Cards', ['open', 'framed'], { open: 'Open', framed: 'Framed' }]);
      return o;
    }
    if (s.type === 'map') {
      o.push(['width', 'Width', ['narrow', 'even', 'wide'], { narrow: 'Narrow', even: 'Even', wide: 'Wide' }]);
      o.push(['mstyle', 'Map style', ['light', 'natural', 'dark'], { light: 'Light', natural: 'Natural', dark: 'Dark' }]);
      o.push(['pins', 'Pins', ['price', 'dot'], { price: 'Price', dot: 'Dot' }]);
      return o;
    }
    const heroPhoto = s.type === 'hero' && s.variant === 'full';
    if (!heroPhoto) o.push(['bg', 'Background', ['stats', 'press', 'contact'].includes(s.type) ? ['surface', 'tint', 'dark', 'photo'] : ['surface', 'tint', 'dark'], BG]);
    if (heroPhoto) o.push(['overlay', 'Overlay', ['light', 'medium', 'strong'], { light: 'Light', medium: 'Medium', strong: 'Strong' }]);
    o.push(['pad', 'Spacing', ['compact', 'regular', 'airy'], { compact: 'Compact', regular: 'Regular', airy: 'Airy' }]);
    o.push(['align', 'Align', ['left', 'center'], { left: 'Left', center: 'Center' }]);
    if (s.type === 'listings' && s.variant === 'grid') o.push(['cols', 'Columns', ['2', '3', '4'], { 2: '2', 3: '3', 4: '4' }]);
    if (s.type === 'listings') o.push(['card', 'Cards', ['open', 'framed'], { open: 'Open', framed: 'Framed' }]);
    if (s.type === 'areas' && s.variant === 'tiles') o.push(['cols', 'Columns', ['2', '4'], { 2: '2', 4: '4' }]); // four areas, so 3 would leave one orphan
    return o;
  }

  const state = {
    style: 'estate', accent: null, surface: 'site', device: 'desktop',
    open: null,
    sections: [
      { id: 's1', type: 'hero', variant: 'full', on: true, bg: 'surface', pad: 'regular', align: 'center', overlay: 'medium' },
      { id: 's2', type: 'stats', variant: 'row', on: true, bg: 'tint', pad: 'compact', align: 'center' },
      { id: 's3', type: 'listings', variant: 'grid', on: true, bg: 'surface', pad: 'regular', align: 'left', cols: '3', card: 'open' },
      { id: 's4', type: 'about', variant: 'left', on: true, bg: 'surface', pad: 'airy', align: 'left' },
      { id: 's5', type: 'areas', variant: 'tiles', on: true, bg: 'dark', pad: 'regular', align: 'left', cols: '4' },
      { id: 's6', type: 'press', variant: 'logos', on: false, bg: 'surface', pad: 'compact', align: 'center' },
      { id: 's7', type: 'contact', variant: 'band', on: true, bg: 'surface', pad: 'regular', align: 'left' }
    ],
    // One header, shared by the website and home search
    header: { id: 'hd', type: 'header', variant: 'center', on: true, bg: 'surface', over: 'transparent' },
    search: [
      { id: 'q2', type: 'filters', variant: 'full', on: true, bg: 'surface' },
      { id: 'q3', type: 'results', variant: 'grid', on: true, cols: '2', card: 'open' },
      { id: 'q4', type: 'map', variant: 'right', on: true, width: 'even', mstyle: 'natural', pins: 'price' }
    ]
  };
  const rows = () => state.surface === 'site' ? [state.header, ...state.sections] : [state.header, ...state.search];
  const canHide = s => s.type !== 'header' && (state.surface === 'site' || s.type === 'filters' || s.type === 'map');
  const heroFirst = () => { const f = state.sections.find(x => x.on); return f && f.type === 'hero' && f.variant === 'full'; };

  // ---------- colour maths ----------
  const hex = h => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); };
  const toHex = c => '#' + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const lum = h => { const c = hex(h).map(v => v / 255).map(v => v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4)); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const onColor = bg => ratio('#ffffff', bg) >= ratio('#000000', bg) ? '#ffffff' : '#000000';
  const readable = (c, bg) => { let v = hex(c), t = toHex(v); for (let i = 0; i < 60 && ratio(t, bg) < 4.5; i++) { v = v.map(x => x * .94); t = toHex(v); } return t; };
  const lighten = (c, bg) => { let v = hex(c), t = toHex(v); for (let i = 0; i < 60 && ratio(t, bg) < 4.5; i++) { v = v.map(x => x + (255 - x) * .08); t = toHex(v); } return t; };
  const tint = (c, bg, amt) => { const a = hex(c), b = hex(bg); return toHex(a.map((x, i) => x * amt + b[i] * (1 - amt))); };

  function tokens() {
    const s = STYLES[state.style];
    const accent = state.accent || s.accent;
    return {
      '--brand-primary': s.primary,
      '--brand-on-primary': onColor(s.primary),
      '--brand-accent': accent,
      '--brand-on-accent': onColor(accent),
      '--brand-accent-text': readable(accent, s.surface),
      '--brand-accent-on-dark': lighten(accent, s.primary),
      '--brand-accent-soft': tint(accent, s.surface, .18),
      '--brand-surface': s.surface,
      '--brand-ink': s.ink,
      '--brand-font-display': s.display,
      '--brand-display-weight': String(s.displayWeight),
      '--brand-display-track': s.displayTrack,
      '--brand-font-body': s.body,
      '--brand-radius-media': s.radiusMedia,
      '--brand-radius-control': s.radiusControl,
      '--brand-button-case': s.btnCase,
      '--brand-button-track': s.btnTrack,
      '--brand-space-section': s.section
    };
  }
  const SHOWN = ['--brand-primary', '--brand-on-primary', '--brand-accent', '--brand-accent-text', '--brand-accent-on-dark', '--brand-accent-soft', '--brand-surface', '--brand-font-display', '--brand-radius-media', '--brand-radius-control', '--brand-space-section'];
  let lastTokens = {};

  // ---------- preview pieces ----------
  const IMG = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;
  const PORTRAIT = '1772987438485-ac832640c8a5';
  const photoOf = (id, extra = '', w = 800, i = 0) => { const p = STYLES[state.style].photos[i % 4].split(','); return `<div class="pv-photo ${extra}" style="--p1:${p[0]};--p2:${p[1]};--p3:${p[2]}"><img src="${IMG(id, w)}" alt="" loading="lazy"></div>`; };
  const photo = (i, extra = '', w = 800) => photoOf(STYLES[state.style].img.list[i % 4], extra, w, i);
  const icon = { bed: '<svg viewBox="0 0 24 24"><path d="M3 18V7m0 6h18v5M7 13V9h7a4 4 0 0 1 4 4"/></svg>', bath: '<svg viewBox="0 0 24 24"><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM6 12V5a2 2 0 0 1 4 0"/></svg>', area: '<svg viewBox="0 0 24 24"><path d="M4 4h16v16H4zM4 9h5V4"/></svg>', heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9.3-8.8A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 9.3 5.2C19 15.6 12 20 12 20z"/></svg>' };
  const btn = (t, kind = '') => `<span class="pv-btn ${kind}">${t}</span>`;
  const listings = [
    ['$4,250,000', 4, 5, '4,100', '1020 Summit Dr', 'Beverly Hills, CA 90210', 'Active', 34.0937, -118.4167, '$4.25M'],
    ['$2,799,999', 3, 3, '2,860', '708 Hampton Dr', 'Venice, CA 90291', 'New', 33.9962, -118.4776, '$2.8M'],
    ['$6,950,000', 5, 6, '6,200', '412 Copa de Oro Rd', 'Bel Air, CA 90077', 'Active', 34.0809, -118.4473, '$6.95M'],
    ['$3,180,000', 3, 4, '3,050', '28 Malibu Colony Rd', 'Malibu, CA 90265', 'Pending', 34.0318, -118.6983, '$3.18M']
  ];
  const card = (l, i, big = false) => `<article class="pv-card${big ? ' big' : ''}" data-li="${i}"><div class="pv-media">${photo(i, '', big ? 1000 : 640)}<span class="pv-status s-${l[6].toLowerCase()}">${l[6]}</span><span class="pv-like" aria-hidden="true">${icon.heart}</span></div><div class="pv-price">${l[0]}</div><div class="pv-facts"><span>${icon.bed}${l[1]} bd</span><span>${icon.bath}${l[2]} ba</span><span>${icon.area}${l[3]} sqft</span></div><div class="pv-addr"><b>${l[4]}</b> ${l[5]}</div></article>`;
  const head = (eyebrow, title, link) => `<div class="pv-head"><div><small>${eyebrow}</small><h4>${title}</h4></div>${link ? '<span class="pv-link">View all →</span>' : ''}</div>`;
  // Same link, placed under the content. Shown instead of the header link when centred or narrow.
  const more = () => '<div class="pv-more"><span class="pv-link">View all →</span></div>';

  const S = () => STYLES[state.style];
  const search = () => `<div class="pv-searchbar"><span>${'Search by city, neighbourhood or ZIP'}</span>${btn('Search', 'primary')}</div>`;
  const RENDER = {
    hero: {
      full: () => `<div class="pv-hero full">${photoOf(S().img.hero, 'bg', 1800)}<div class="pv-hero-in"><small>${S().tag}</small><h3>${S().head}</h3><p>${S().sub}</p>${search()}</div></div>`,
      split: () => `<div class="pv-hero split"><div class="pv-hero-in"><small>${S().tag}</small><h3>${S().head}</h3><p>${S().sub}</p><div class="pv-row">${btn('Search all homes', 'primary')}${btn("What's my home worth", 'ghost')}</div></div>${photoOf(S().img.hero, 'tall', 1200)}</div>`,
      type: () => `<div class="pv-hero type"><small>${S().tag}</small><h3>${S().head}</h3><div class="pv-strip">${photoOf(S().img.hero, '', 1200)}${photo(1, '', 600)}${photo(3, '', 600)}</div></div>`
    },
    stats: {
      row: () => `<div class="pv-stats row"><div><b>$1.2B</b><span>Career sales</span></div><div><b>Top 1%</b><span>Agents nationwide</span></div><div><b>25 yrs</b><span>On the Westside</span></div><div><b>340+</b><span>Homes sold</span></div></div>`,
      band: () => `<div class="pv-stats band"><div><b>$1.2B</b><span>Career sales</span></div><div><b>Top 1%</b><span>Agents nationwide</span></div><div><b>25 yrs</b><span>On the Westside</span></div><div><b>340+</b><span>Homes sold</span></div></div>`
    },
    listings: {
      grid: c => `${head('Exclusive listings', 'Featured homes', true)}<div class="pv-grid3">${listings.slice(0, Math.min(+c || 3, 4)).map((l, i) => card(l, i)).join('')}</div>${more()}`,
      feature: () => `${head('Exclusive listings', 'Featured homes', true)}<div class="pv-feature">${card(listings[2], 2, true)}<div class="pv-stack">${card(listings[0], 0)}${card(listings[1], 1)}</div></div>${more()}`,
      carousel: () => `${head('Exclusive listings', 'Featured homes', true)}<div class="pv-carousel">${listings.map((l, i) => card(l, i)).join('')}</div><div class="pv-dots"><i class="on"></i><i></i><i></i></div>${more()}`
    },
    about: {
      left: () => `<div class="pv-about">${photoOf(PORTRAIT, 'portrait', 700)}<div><small>Meet Jane</small><h4>Discreet, direct and very good at her job</h4><p>Jane has represented buyers and sellers across the Westside since 2000, from first homes to some of the city's largest sales.</p><div class="pv-sig">Jane Doe</div>${btn('Get to know Jane', 'ghost')}</div></div>`,
      right: () => `<div class="pv-about rev"><div><small>Meet Jane</small><h4>Discreet, direct and very good at her job</h4><p>Jane has represented buyers and sellers across the Westside since 2000, from first homes to some of the city's largest sales.</p><div class="pv-sig">Jane Doe</div>${btn('Get to know Jane', 'ghost')}</div>${photoOf(PORTRAIT, 'portrait', 700)}</div>`
    },
    areas: {
      tiles: () => `${head('Where we work', 'Neighbourhoods', true)}<div class="pv-tiles">${['Beverly Hills', 'Bel Air', 'Malibu', 'Holmby Hills'].map((n, i) => `<div class="pv-tile">${photoOf(S().img.areas[i], '', 600, i)}<span>${n}<em>${[42, 31, 27, 12][i]} homes</em></span></div>`).join('')}</div>${more()}`,
      list: () => `${head('Where we work', 'Neighbourhoods', true)}<ul class="pv-list">${['Beverly Hills', 'Bel Air', 'Malibu', 'Holmby Hills'].map((n, i) => `<li>${photoOf(S().img.areas[i], 'thumb', 200, i)}<span>${n}</span><em>${[42, 31, 27, 12][i]} homes for sale</em></li>`).join('')}</ul>${more()}`
    },
    press: {
      logos: () => `<div class="pv-press"><small>As featured in</small><div class="pv-logos"><b style="font-family:Georgia,serif;font-style:italic">The Ledger</b><b style="letter-spacing:.3em">MERIDIAN</b><b style="font-family:'Cormorant Garamond',serif;font-size:1.3em">Westside</b><b style="font-weight:800;letter-spacing:-.04em">ESTATE&amp;CO</b></div></div>`,
      quote: () => `<div class="pv-quote"><p>"The most discreet agent in Los Angeles, and the one other agents call for advice."</p><small>The Ledger</small></div>`
    },
    contact: {
      band: () => `<div class="pv-contact band">${photoOf(S().img.list[1], 'bg', 1400)}<div class="pv-contact-in"><small>Thinking of selling?</small><h4>Find out what your home is worth</h4>${btn('Get a valuation', 'accent')}</div></div>`,
      form: () => `<div class="pv-contact form"><div><small>Get in touch</small><h4>Let's talk about your next move</h4><p>Jane replies within the day.<br>310 555 0142 · jane@janedoe.com</p></div><div class="pv-form"><span class="pv-input">Full name</span><span class="pv-input">Email</span><span class="pv-input tall">How can we help?</span>${btn('Send message', 'primary')}</div></div>`
    }
  };
  function renderSite() {
    const hd = state.header;
    const overlay = heroFirst() && hd.over === 'transparent';
    const nav = `<div class="pv-nav hd-${hd.variant} bg-${hd.bg}${overlay ? ' over' : ''}" data-sid="${hd.id}"><nav class="m" role="presentation"><span class="pv-burger" role="img" aria-label="Menu"><i></i><i></i><i></i></span><span class="pv-menu">Menu</span></nav><b class="pv-logo">Jane Doe<i>${state.style === 'estate' ? 'Estates' : 'Group'}</i></b><nav class="r" role="presentation"><span>310 555 0142</span>${btn('Contact', overlay ? 'light' : 'primary')}</nav></div>`;
    const body = state.sections.filter(s => s.on).map((s, i) => {
      const heroPhoto = s.type === 'hero' && s.variant === 'full';
      const bg = heroPhoto ? 'photo-hero' : s.bg;
      const cls = `pv-sec t-${s.type} v-${s.variant} bg-${bg} pad-${s.pad} al-${s.align} ov-${s.overlay || 'medium'} card-${s.card || 'open'}`;
      const photoBg = bg === 'photo' ? photoOf(S().img.areas[i % 4], 'bg secbg', 1600) : '';
      return `<section class="${cls}" style="--cols:${s.cols || 3}" data-sid="${s.id}">${photoBg}<div class="pv-in">${RENDER[s.type][s.variant](s.cols)}</div></section>`;
    }).join('');
    const foot = `<div class="pv-foot"><div class="pv-foot-top"><div><b class="pv-logo">Jane Doe<i>${state.style === 'estate' ? 'Estates' : 'Group'}</i></b><p>9450 Wilshire Blvd, Beverly Hills, CA 90212<br>310 555 0142 · jane@janedoe.com</p></div><ul><li>Properties</li><li>Home search</li><li>Neighbourhoods</li></ul><ul><li>About</li><li>Home valuation</li><li>Contact</li></ul></div><div class="pv-foot-bot"><span>DRE #01234567 · Equal Housing Opportunity · Listing data deemed reliable but not guaranteed.</span><span>Powered by Luxury Presence</span></div></div>`;
    return nav + body + foot;
  }
  function renderSearch() {
    const sub = state.style === 'estate' ? 'Estates' : 'Group';
    const hd = state.header, [fl, rs, mp] = state.search;
    const header = `<div class="pv-nav pv-appnav hd-${hd.variant} bg-${hd.bg}" data-sid="${hd.id}"><nav role="presentation"><span>Buy</span><span>Sell</span><span>Neighbourhoods</span></nav><b class="pv-logo">Jane Doe<i>${sub}</i></b><nav class="r" role="presentation"><span>Saved</span><span class="pv-chip on">My Search</span></nav></div>`;
    const filters = !fl.on ? '' : fl.variant === 'full'
      ? `<div class="pv-search bg-${fl.bg}" data-sid="${fl.id}"><span class="pv-input wide">City, neighbourhood or ZIP</span><span class="pv-chip">For sale</span><span class="pv-chip">Any price</span><span class="pv-chip">All beds</span>${btn('Save search', 'primary')}</div>`
      : `<div class="pv-search compact bg-${fl.bg}" data-sid="${fl.id}"><span class="pv-input wide">City, neighbourhood or ZIP</span><span class="pv-chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>Filters</span>${btn('Save', 'primary')}</div>`;
    // Fewer, larger cards next to the map; more columns when the map is hidden.
    const rc = mp.on ? +rs.cols : +rs.cols + 1;
    const res = `<div class="pv-res" data-sid="${rs.id}"><p class="pv-count">1,075 homes · <span class="pv-feat">Featured by Jane</span></p><div class="pv-grid2 res-${rs.variant} card-${rs.card}" style="--rc:${rs.variant === 'list' ? (mp.on ? 1 : 2) : rc}">${listings.map((l, i) => card(l, i)).join('')}</div></div>`;
    const mapEl = mp.on ? `<div class="pv-map-wrap" data-sid="${mp.id}"><div class="pv-map" id="pv-leaflet" aria-label="Map of listings"></div></div>` : '';
    return `${header}${filters}<div class="pv-results map-${mp.on ? mp.variant : 'off'} mw-${mp.width} ms-${mp.mstyle} pins-${mp.pins}">${res}${mapEl}</div>`;
  }

  // ---------- controls ----------
  const $ = s => root.querySelector(s);
  const canvas = $('#bld-canvas'), list = $('#bld-sections'), tokList = $('#bld-tokens'), guard = $('#bld-guard');

  function seg(el, options, value, onPick, label) {
    el.innerHTML = options.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${v === value}">${t}</button>`).join('');
    el.setAttribute('role', 'group'); el.setAttribute('aria-label', label);
    el.onclick = e => { const b = e.target.closest('button'); if (b) onPick(b.dataset.v); };
  }

  function renderControls() {
    seg($('#bld-style'), Object.entries(STYLES).map(([k, s]) => [k, s.label]), state.style, v => { state.style = v; state.accent = null; update(true); }, 'Brand style');
    seg($('#bld-surface'), [['site', 'Website'], ['search', 'Home search']], state.surface, v => { state.surface = v; state.open = null; update(true); }, 'Page you are editing');
    seg($('#bld-device'), [['desktop', 'Desktop'], ['mobile', 'Mobile']], state.device, v => { state.device = v; update(false); }, 'Device');
    const cur = state.accent || STYLES[state.style].accent;
    const acc = $('#bld-accent');
    acc.innerHTML = ACCENTS.map(([n, c]) => `<button type="button" aria-label="${n} accent" aria-pressed="${c === cur}" style="--c:${c}"></button>`).join('');
    acc.onclick = e => { const b = e.target.closest('button'); if (!b) return; state.accent = b.style.getPropertyValue('--c').trim(); update(true); };
  }

  function renderList() {
    const site = state.surface === 'site';
    root.classList.toggle('is-search', !site);
    $('#bld-list-h').innerHTML = site ? 'Website · sections <em>drag to reorder</em>' : 'Home search · parts <em>fixed order</em>';
    $('#bld-note').textContent = site
      ? "Open a section's settings to change its layout, background, spacing and more."
      : 'Home search is an app page, so the order stays put. Open each part to change its layout, the map style and the pins.';
    list.setAttribute('aria-label', site ? 'Page sections' : 'Search page parts');
    list.innerHTML = rows().map((s, i, arr) => {
      const t = TYPES[s.type], fixed = s.type === 'header';
      return `<li draggable="${site && !fixed}" data-i="${i}" class="${s.on ? '' : 'off'}${fixed ? ' fixed' : ''}">
        <span class="grip" aria-hidden="true">⋮⋮</span>
        <span class="nm" data-lay="${t.variants[s.variant]}">${t.name}</span>
        <span class="ctl">
          <button type="button" class="gear" aria-expanded="${state.open === s.id}" aria-controls="opt-${s.id}" aria-label="Customise ${t.name}" ${s.on ? '' : 'disabled'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg></button>
          ${site && !fixed ? `<button type="button" class="up" aria-label="Move ${t.name} up" ${i <= 1 ? 'disabled' : ''}>↑</button>
          <button type="button" class="dn" aria-label="Move ${t.name} down" ${i === arr.length - 1 ? 'disabled' : ''}>↓</button>` : ''}
          ${fixed ? '<span class="fixtag">Always on top</span>' : `<button type="button" class="eye" aria-pressed="${s.on}" aria-label="${s.on ? 'Hide' : 'Show'} ${t.name}" ${canHide(s) ? '' : 'disabled'}>${s.on ? '●' : '○'}</button>`}
        </span>${state.open === s.id && s.on ? `<div class="opts" id="opt-${s.id}">${optionsFor(s).map(([k, label, vals, names]) => `<div class="opt" role="group" aria-label="${t.name} ${label}"><span>${label}</span><span class="bld-mini">${vals.map(v => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${String(s[k]) === v}">${names[v]}</button>`).join('')}</span></div>`).join('')}</div>` : ''}</li>`;
    }).join('');
  }

  function move(from, to) { from -= 1; to = Math.max(0, to - 1);
    if (to < 0 || to >= state.sections.length || from === to) return;
    const [m] = state.sections.splice(from, 1); state.sections.splice(to, 0, m);
    update(true, m.id);
  }

  list.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const i = +b.closest('li').dataset.i, s = rows()[i];
    if (b.dataset.k) { s[b.dataset.k] = b.dataset.v; update(true, s.id); canvas.querySelector(`[data-sid="${s.id}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); list.querySelector(`li[data-i="${i}"] button[data-k="${b.dataset.k}"][data-v="${b.dataset.v}"]`)?.focus(); return; }
    if (b.classList.contains('gear')) { state.open = state.open === s.id ? null : s.id; renderList(); list.querySelector(`li[data-i="${i}"] .gear`)?.focus(); const el = canvas.querySelector(`[data-sid="${s.id}"]`); if (el && state.open) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return; }
    if (b.classList.contains('up')) { move(i, i - 1); focusRow(i - 1, 'up'); }
    else if (b.classList.contains('dn')) { move(i, i + 1); focusRow(i + 1, 'dn'); }
    else if (b.classList.contains('eye')) { s.on = !s.on; update(true, s.on ? s.id : null); focusRow(i, 'eye'); }
  });
  const focusRow = (i, cls) => { const el = list.querySelector(`li[data-i="${i}"] .${cls}`); if (el && !el.disabled) el.focus(); else list.querySelector(`li[data-i="${i}"] .eye`)?.focus(); };

  let dragFrom = null;
  list.addEventListener('dragstart', e => { if (state.surface !== 'site') { e.preventDefault(); return; } if (e.target.closest && e.target.closest('.opts, select, button')) { e.preventDefault(); return; } const li = e.target.closest('li'); if (!li || li.classList.contains('fixed')) { e.preventDefault(); return; } dragFrom = +li.dataset.i; li.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', li.dataset.i); });
  list.addEventListener('dragend', e => { e.target.closest('li')?.classList.remove('dragging'); list.querySelectorAll('.over').forEach(x => x.classList.remove('over')); });
  list.addEventListener('dragover', e => { e.preventDefault(); const li = e.target.closest('li'); list.querySelectorAll('.over').forEach(x => x !== li && x.classList.remove('over')); li?.classList.add('over'); });
  list.addEventListener('drop', e => { e.preventDefault(); const li = e.target.closest('li'); if (li && dragFrom !== null) move(dragFrom, +li.dataset.i); dragFrom = null; });

  list.addEventListener('mouseover', e => { const li = e.target.closest('li'); highlight(li ? rows()[+li.dataset.i].id : null); });
  list.addEventListener('mouseleave', () => highlight(null));
  list.addEventListener('focusin', e => { const li = e.target.closest('li'); highlight(li ? rows()[+li.dataset.i].id : null); });
  function highlight(id) { canvas.querySelectorAll('[data-sid]').forEach(s => s.classList.toggle('hl', s.dataset.sid === id)); }

  // ---------- map (Leaflet + OpenStreetMap tiles, no key needed) ----------
  let map = null;
  function selectListing(i, pan) {
    canvas.querySelectorAll('.pv-pin').forEach(p => p.classList.toggle('on', +p.dataset.li === i));
    canvas.querySelectorAll('.pv-grid2 .pv-card').forEach(c => c.classList.toggle('on', +c.dataset.li === i));
    if (pan && map) map.panTo([listings[i][7], listings[i][8]], { animate: true });
    if (!pan) canvas.querySelector(`.pv-grid2 .pv-card[data-li="${i}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  let leafletLoading = null;
  const loadLeaflet = () => leafletLoading || (leafletLoading = new Promise((res, rej) => {
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'; document.head.appendChild(css);
    const js = document.createElement('script'); js.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'; js.onload = res; js.onerror = rej; document.head.appendChild(js);
  }));
  function initMap() {
    if (map) { map.remove(); map = null; }
    const el = canvas.querySelector('#pv-leaflet');
    if (!el) return;
    if (!window.L) { loadLeaflet().then(() => { if (canvas.querySelector('#pv-leaflet') === el) initMap(); }).catch(() => {}); return; }
    map = L.map(el, { scrollWheelZoom: false, zoomControl: true });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(map);
    listings.forEach((l, i) => L.marker([l[7], l[8]], { keyboard: true, title: `${l[4]}, ${l[0]}`, icon: L.divIcon({ className: 'pv-pin-icon', iconSize: [0, 0], html: `<span class="pv-pin" data-li="${i}">${l[9]}</span>` }) }).on('click', () => selectListing(i, false)).addTo(map));
    map.fitBounds(listings.map(l => [l[7], l[8]]), { padding: [56, 56] });
    setTimeout(() => map && map.invalidateSize(), 80);
  }
  canvas.addEventListener('click', e => { const c = e.target.closest('.pv-grid2 .pv-card'); if (c) selectListing(+c.dataset.li, true); });

  // ---------- update ----------
  function update(animate, focusId) {
    const t = tokens();
    Object.entries(t).forEach(([k, v]) => canvas.style.setProperty(k, v));
    canvas.classList.toggle('mobile', state.device === 'mobile');
    canvas.dataset.style = state.style;
    canvas.innerHTML = state.surface === 'site' ? renderSite() : renderSearch();
    if (state.surface === 'search') initMap(); else if (map) { map.remove(); map = null; }
    if (animate) { canvas.classList.remove('flip'); void canvas.offsetWidth; canvas.classList.add('flip'); }
    if (focusId) { const el = canvas.querySelector(`[data-sid="${focusId}"]`); if (el) { el.classList.add('pulse'); setTimeout(() => el.classList.remove('pulse'), 1400); } }

    tokList.innerHTML = SHOWN.map(k => {
      const v = t[k], isColor = v.startsWith('#'), chg = lastTokens[k] !== undefined && lastTokens[k] !== v;
      return `<li class="${chg ? 'chg' : ''}"><code>${k.replace('--brand-', '')}</code>${isColor ? `<i style="background:${v}"></i>` : '<i class="none"></i>'}<span>${isColor ? v : v.split(',')[0].replace(/'/g, '')}</span></li>`;
    }).join('');
    const changed = SHOWN.filter(k => lastTokens[k] !== undefined && lastTokens[k] !== t[k]).length;
    $('#bld-tok-count').textContent = `${SHOWN.length} generated${changed ? ` · ${changed} changed` : ''}`;
    const s = STYLES[state.style], acc = t['--brand-accent'];
    const r1 = ratio(acc, s.surface), r2 = ratio(t['--brand-accent-text'], s.surface), r3 = ratio(t['--brand-on-primary'], s.primary);
    const b = (v, ok) => `<span class="lp-badge ${ok ? 'lp-badge--success' : 'lp-badge--alert'}">${v.toFixed(1)}:1</span>`;
    guard.innerHTML = `<div><span>Accent as text</span>${b(r1, r1 >= 4.5)}</div><div><span>Generated accent text</span>${b(r2, r2 >= 4.5)}</div><div><span>Button label</span>${b(r3, r3 >= 4.5)}</div>`;
    lastTokens = t;
    renderControls(); renderList(); foldSum();
  }

  // phones: show only the mobile preview, and fold the editing panel behind a toggle (as on the portfolio)
  const mq = matchMedia('(max-width: 760px)');
  const side = root.querySelector('.bld-side');
  side.id = 'bld-side';
  const fold = document.createElement('button');
  fold.type = 'button'; fold.className = 'bld-fold'; fold.setAttribute('aria-expanded', 'false'); fold.setAttribute('aria-controls', 'bld-side');
  side.parentNode.insertBefore(fold, side);
  fold.onclick = () => { const o = root.classList.toggle('fold-open'); fold.setAttribute('aria-expanded', o); };
  function foldSum() {
    const on = rows().filter(x => x.on !== false).length;
    fold.innerHTML = `<span><b>Edit sections</b><small>${on} sections · layouts, contrast and tokens</small></span><i class="chev" aria-hidden="true"></i>`;
  }
  if (mq.matches) state.device = 'mobile';
  mq.addEventListener && mq.addEventListener('change', () => { state.device = mq.matches ? 'mobile' : 'desktop'; update(false); });

  root.__bld = { state, update }; // used by the layout test script
  update(false);
})();

