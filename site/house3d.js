// House to blueprint. A modern house in its yard, modelled and lit with three.js.
// Scrolling turns the house; the yard fades away and the house becomes a blueprint.
(() => {
  const stage = document.querySelector('.h3-stage'), sec = document.getElementById('h3');
  const canvas = document.querySelector('.h3-canvas'), track = document.querySelector('.h3-track');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!window.THREE) return;
  const T = THREE;

  // ---------- renderer, scene, camera ----------
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene();
  scene.fog = new T.Fog(0xd9c7ae, 160, 620);
  const camera = new T.PerspectiveCamera(32, 1, 0.5, 900);
  // Image-based light from a golden-hour sky, so glass, water and paint pick up reflections.
  {
    const skyScene = new T.Scene();
    const skyMat = new T.ShaderMaterial({ side: T.BackSide, uniforms: {}, vertexShader: 'varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
      fragmentShader: 'varying vec3 v; void main(){ float h = v.y; vec3 top = vec3(.30,.47,.78); vec3 hor = vec3(1.,.80,.58); vec3 gnd = vec3(.28,.30,.22); vec3 c = h > 0. ? mix(hor, top, pow(h, .55)) : mix(hor, gnd, pow(-h, .4)); vec3 sd = normalize(vec3(-.7,.45,.55)); c += vec3(1.,.75,.45) * pow(max(dot(v, sd), 0.), 64.) * 6.; gl_FragColor = vec4(c,1.); }' });
    skyScene.add(new T.Mesh(new T.SphereGeometry(10, 32, 16), skyMat));
    const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(skyScene, .02).texture; pm.dispose();
  }

  // ---------- procedural textures ----------
  const tex = (w, h, draw, rx = 1, ry = 1) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry);
    t.encoding = T.sRGBEncoding; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t;
  };
  const noise = (g, w, h, base, vary, n, size = 2) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) { const v = (Math.random() - .5) * vary; g.fillStyle = `rgba(${v > 0 ? 255 : 0},${v > 0 ? 255 : 0},${v > 0 ? 255 : 0},${Math.abs(v)})`; g.fillRect(Math.random() * w, Math.random() * h, size, size); }
  };
  const grassT = tex(256, 256, (g, w, h) => {
    noise(g, w, h, '#47702e', .14, 9000, 2);
    for (let i = 0; i < 2600; i++) { g.strokeStyle = `rgba(${Math.random() > .5 ? '120,170,70' : '40,80,25'},.35)`; const x = Math.random() * w, y = Math.random() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (Math.random() - .5) * 2, y - 3 - Math.random() * 3); g.stroke(); }
    // mowing stripes
    for (let x = 0; x < w; x += 64) { g.fillStyle = 'rgba(255,255,255,.035)'; g.fillRect(x, 0, 32, h); }
  }, 22, 22);
  const woodT = tex(512, 256, (g, w, h) => {
    for (let x = 0; x < w; x += 16) {
      const l = 34 + Math.random() * 12; g.fillStyle = `hsl(26,${38 + Math.random() * 10}%,${l}%)`; g.fillRect(x, 0, 15, h);
      for (let k = 0; k < 14; k++) { g.strokeStyle = `rgba(40,20,8,${.08 + Math.random() * .1})`; g.beginPath(); const xx = x + Math.random() * 15; g.moveTo(xx, 0); g.bezierCurveTo(xx + 2, h * .3, xx - 2, h * .7, xx + 1, h); g.stroke(); }
      g.fillStyle = 'rgba(20,10,4,.55)'; g.fillRect(x + 15, 0, 1, h);
    }
  }, 3, 1);
  const deckT = tex(256, 256, (g, w, h) => {
    for (let y = 0; y < h; y += 16) { g.fillStyle = `hsl(28,${30 + Math.random() * 8}%,${46 + Math.random() * 8}%)`; g.fillRect(0, y, w, 15); g.fillStyle = 'rgba(30,15,5,.5)'; g.fillRect(0, y + 15, w, 1); }
    noise(g, w, h, 'rgba(0,0,0,0)', .08, 2000, 1);
  }, 4, 4);
  const stuccoT = tex(256, 256, (g, w, h) => noise(g, w, h, '#efebe4', .05, 12000, 1), 4, 4);
  const stoneT = tex(256, 256, (g, w, h) => {
    noise(g, w, h, '#d9cfbf', .07, 8000, 2);
    g.strokeStyle = 'rgba(90,75,55,.25)'; for (let y = 0; y < h; y += 64) for (let x = (y / 64) % 2 * 64; x < w; x += 128) g.strokeRect(x, y, 128, 64);
  }, 3, 3);
  const pavT = tex(256, 256, (g, w, h) => { noise(g, w, h, '#cfc8bd', .06, 6000, 2); g.strokeStyle = 'rgba(80,70,60,.25)'; for (let i = 0; i <= w; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, 6, 6);
  const waterT = tex(256, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#3fb6d8'); gr.addColorStop(1, '#1f86b0'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(220,250,255,${.04 + Math.random() * .07})`; g.lineWidth = .8 + Math.random(); g.beginPath(); const x = Math.random() * w, y = Math.random() * h; g.moveTo(x, y); g.bezierCurveTo(x + 8, y - 6, x + 16, y + 6, x + 26, y); g.stroke(); }
  }, 2, 1);

  const roomT = tex(128, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f6c98a'); gr.addColorStop(.55, '#d9995a'); gr.addColorStop(1, '#5c3d24'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,240,210,.9)'; g.fillRect(w * .2, h * .06, w * .6, 4);               // ceiling light
    g.fillStyle = 'rgba(60,40,25,.75)'; g.fillRect(w * .1, h * .7, w * .8, h * .08); g.fillRect(w * .15, h * .62, w * .25, h * .1); // sofa
    g.fillStyle = 'rgba(80,55,35,.6)'; g.fillRect(w * .7, h * .3, w * .18, h * .45);          // shelf
  });
  // ---------- materials ----------
  const M = {
    stucco: new T.MeshStandardMaterial({ map: stuccoT, color: 0xffffff, roughness: .92 }),
    slab: new T.MeshStandardMaterial({ color: 0xf6f3ee, roughness: .8 }),
    wood: new T.MeshStandardMaterial({ map: woodT, roughness: .75 }),
    stone: new T.MeshStandardMaterial({ map: stoneT, roughness: .9 }),
    glass: new T.MeshStandardMaterial({ color: 0x1d2a33, roughness: .04, metalness: .9, envMapIntensity: 1.4 }),
    glow: new T.MeshStandardMaterial({ color: 0x111111, emissive: 0xffffff, emissiveMap: roomT, emissiveIntensity: .9, roughness: .05, metalness: .6 }),
    frame: new T.MeshStandardMaterial({ color: 0x1c1c1c, roughness: .5, metalness: .4 }),
    found: new T.MeshStandardMaterial({ color: 0xbdb5a8, roughness: .95 }),
    grass: new T.MeshStandardMaterial({ map: grassT, roughness: 1, color: 0xb9c9a4, envMapIntensity: .35 }),
    hedge: new T.MeshStandardMaterial({ color: 0x2f5a25, roughness: 1 }),
    leaf: new T.MeshStandardMaterial({ color: 0x3b6b2a, roughness: .95 }),
    leaf2: new T.MeshStandardMaterial({ color: 0x4f7f34, roughness: .95 }),
    palm: new T.MeshStandardMaterial({ color: 0x4a6e2c, roughness: .9, side: T.DoubleSide }),
    trunk: new T.MeshStandardMaterial({ color: 0x7a6449, roughness: 1 }),
    deck: new T.MeshStandardMaterial({ map: deckT, roughness: .85 }),
    pave: new T.MeshStandardMaterial({ map: pavT, roughness: .9, color: 0xc9c0b2 }),
    water: new T.MeshStandardMaterial({ map: waterT, roughness: .03, metalness: .3, envMapIntensity: 1.2, emissive: 0x0b4f6b, emissiveIntensity: .2 }),
    white: new T.MeshStandardMaterial({ color: 0xffffff, roughness: .6 }),
    cushion: new T.MeshStandardMaterial({ color: 0xece4d6, roughness: 1 })
  };

  // ---------- builders ----------
  const house = new T.Group(), yard = new T.Group(); scene.add(house, yard);
  const box = (w, h, d, mat, x, y, z, parent = house, shadow = true) => {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat); m.position.set(x, y, z);
    m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
  };
  // House: ground floor in stucco and glass, a wood-clad upper floor that cantilevers, flat roofs.
  box(19, .5, 12.4, M.found, 0, .25, 0).userData.part = 'base';
  box(16, 3.3, .35, M.stucco, 0, 2.15, -5);                 // back wall
  box(.35, 3.3, 10, M.stucco, -8, 2.15, 0);                  // left wall
  box(.35, 3.3, 10, M.stucco, 8, 2.15, 0);                   // right wall
  box(15.6, .1, 9.6, M.slab, 0, .55, 0, house, false);       // floor
  // front glazing: tall panes with dark frames, some lit from inside
  for (let i = 0; i < 8; i++) {
    const x = -7 + i * 2 + 0;
    box(1.9, 3.1, .06, i % 3 === 1 ? M.glow : M.glass, x, 2.1, 4.95, house, false);
    box(.08, 3.3, .14, M.frame, x - 1, 2.15, 4.98, house, false);
  }
  box(.08, 3.3, .14, M.frame, 8 - .04, 2.15, 4.98, house, false);
  box(16, .12, .14, M.frame, 0, .62, 4.98, house, false);
  box(.06, 2.6, 9.4, M.glow, -7.78, 2.1, 0, house, false);   // lit interior seen through the side
  // first-floor slab, overhanging the glass
  box(17.4, .32, 11.6, M.slab, 0, 3.96, .4).userData.part = 'frame';
  // upper floor, wood-clad, shifted left and back
  const up = new T.Group(); up.position.set(-1.8, 0, -.8); house.add(up);
  box(11, 3, .3, M.wood, 0, 5.62, 4.2, up);                    // front (with ribbon window below)
  box(11, 3, .3, M.wood, 0, 5.62, -4.2, up);
  box(.3, 3, 8.4, M.wood, -5.5, 5.62, 0, up);
  box(.3, 3, 8.4, M.wood, 5.5, 5.62, 0, up);
  box(9.6, 1.4, .08, M.glass, .3, 5.55, 4.38, up, false);       // ribbon window
  box(3.2, 1.4, .08, M.glow, -2.6, 5.55, 4.4, up, false);
  box(9.8, .08, .14, M.frame, .3, 4.83, 4.42, up, false); box(9.8, .08, .14, M.frame, .3, 6.27, 4.42, up, false);
  const roof = box(12.6, .34, 10, M.slab, 0, 7.29, 0, up); roof.userData.part = 'roof';
  // garage wing in stone
  box(6.4, 3.4, 8.2, M.stone, 11.4, 2.2, -.9);
  box(5.2, 2.6, .06, M.frame, 11.4, 1.9, 3.22, house, false);
  for (let i = 0; i < 6; i++) box(5.1, .03, .08, M.glass, 11.4, .8 + i * .42, 3.27, house, false);
  box(7, .3, 9, M.slab, 11.4, 4.05, -.9);
  // entry steps
  for (let i = 0; i < 3; i++) box(3.2, .18, .7, M.stone, 3, .09 + i * .18 * 0 + .09 * i, 7.2 - i * .7, house);

  // Yard: lawn, terrace, pool, loungers, hedges, trees and palms.
  const ground = new T.Mesh(new T.PlaneGeometry(400, 400), M.grass); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; yard.add(ground);
  const terrace = new T.Mesh(new T.PlaneGeometry(26, 6), M.pave); terrace.rotation.x = -Math.PI / 2; terrace.position.set(2, .02, 9); terrace.receiveShadow = true; yard.add(terrace);
  box(15, .18, 7.6, M.stone, -2.5, .09, 15.6, yard);              // pool coping
  const pool = new T.Mesh(new T.PlaneGeometry(13.4, 6), M.water); pool.rotation.x = -Math.PI / 2; pool.position.set(-2.5, .19, 15.6); yard.add(pool);
  const deck = new T.Mesh(new T.PlaneGeometry(7, 8), M.deck); deck.rotation.x = -Math.PI / 2; deck.position.set(9, .03, 15.6); deck.receiveShadow = true; yard.add(deck);
  for (let i = 0; i < 3; i++) { const l = new T.Group(); l.position.set(7.4 + i * 1.6, 0, 15.2); yard.add(l); box(1, .35, 2.2, M.white, 0, .3, 0, l); box(.9, .14, 2, M.cushion, 0, .54, 0, l); const back = box(.9, .1, .9, M.cushion, 0, .85, -.8, l); back.rotation.x = .9; }
  const driveway = new T.Mesh(new T.PlaneGeometry(7, 30), M.pave); driveway.rotation.x = -Math.PI / 2; driveway.position.set(11.4, .02, 18); driveway.receiveShadow = true; yard.add(driveway);
  [[-17, 2, 34, 1.3], [26, 2, 34, 1.3]].forEach(([x, z, len, h]) => { const vert = x !== -2.5; box(vert ? 1.4 : len, h, vert ? len : 1.4, M.hedge, x, h / 2, z, yard); });
  // A lumpy sphere reads as foliage rather than a polygon.
  const leafy = r => {
    const geo = new T.SphereGeometry(r, 28, 18), pos = geo.attributes.position, v = new T.Vector3(), k = Math.random() * 10;
    for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); const u = v.clone().normalize(); const n = 1 + .16 * Math.sin(u.x * 5 + k) * Math.cos(u.z * 4.3 + k) + .08 * Math.sin(u.y * 11 + u.x * 7 + k); v.multiplyScalar(n); pos.setXYZ(i, v.x, v.y, v.z); }
    geo.computeVertexNormals(); return geo;
  };
  const tree = (x, z, s = 1) => {
    const g = new T.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); yard.add(g);
    const tr = new T.Mesh(new T.CylinderGeometry(.18, .28, 3, 8), M.trunk); tr.position.y = 1.5; tr.castShadow = true; g.add(tr);
    for (let i = 0; i < 9; i++) { const m = new T.Mesh(leafy(1.1 + Math.random() * .8), Math.random() > .5 ? M.leaf : M.leaf2); m.position.set((Math.random() - .5) * 2.6, 3.4 + Math.random() * 2, (Math.random() - .5) * 2.6); m.castShadow = true; m.receiveShadow = true; g.add(m); }
  };
  const frondT = tex(512, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.strokeStyle = '#3f5f22'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
    for (let x = 6; x < w - 4; x += 7) { const len = (h / 2 - 4) * Math.sin(Math.PI * (x / w)) ** .6; const c = `hsl(${88 + Math.random() * 14},${38 + Math.random() * 12}%,${26 + Math.random() * 10}%)`; g.strokeStyle = c; g.lineWidth = 3;
      g.beginPath(); g.moveTo(x, h / 2); g.quadraticCurveTo(x + 10, h / 2 - len * .6, x + 16, h / 2 - len); g.stroke(); g.beginPath(); g.moveTo(x, h / 2); g.quadraticCurveTo(x + 10, h / 2 + len * .6, x + 16, h / 2 + len); g.stroke(); }
  });
  frondT.wrapS = frondT.wrapT = T.ClampToEdgeWrapping;
  M.palm = new T.MeshStandardMaterial({ map: frondT, alphaTest: .35, alphaToCoverage: true, side: T.DoubleSide, roughness: .9 });
  const frondGeo = (() => { // a 4.6m strip that arches up and droops at the tip
    const geo = new T.PlaneGeometry(4.6, 1.5, 12, 2), pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) { const x = pos.getX(i) + 2.3, y = pos.getY(i); pos.setXYZ(i, x, .55 * x - .16 * x * x, y); }
    geo.rotateX(-Math.PI / 2 * 0); geo.computeVertexNormals(); return geo;
  })();
  const palm = (x, z, h = 11, lean = .25) => {
    const g = new T.Group(); g.position.set(x, 0, z); yard.add(g);
    const pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(new T.Vector3(Math.sin(t * 1.4) * lean * h * .3, t * h, 0)); }
    const curve = new T.CatmullRomCurve3(pts), trunk = new T.Mesh(new T.TubeGeometry(curve, 24, .22, 8), M.trunk); trunk.castShadow = true; g.add(trunk);
    const top = curve.getPoint(1);
    for (let i = 0; i < 14; i++) {
      const f = new T.Mesh(frondGeo, M.palm);
      const piv = new T.Group(); piv.position.copy(top); piv.rotation.y = i / 14 * Math.PI * 2 + Math.random() * .3; g.add(piv);
      piv.add(f); f.rotation.z = .35 - Math.random() * .5; f.castShadow = true;
    }
    g.rotation.y = Math.random() * Math.PI * 2;
  };
  palm(-12, 4, 12, .3); palm(-11, -6, 14, .2); palm(17, 6, 11, .35); palm(16, -8, 13, .25); palm(-13.5, 14, 10, .4);
  tree(-17, -14, 1.3); tree(6, -13, 1.4); tree(-4, -14, 1.2); tree(22, -12, 1.5); tree(-20, 10, 1.2); tree(25, 16, 1.3);

  const hillMat = new T.MeshStandardMaterial({ color: 0x4d5f3c, roughness: 1, envMapIntensity: .2 });
  for (let i = 0; i < 9; i++) { const a = -1.2 + i * .45, r = 270 + Math.random() * 60; const hill = new T.Mesh(new T.SphereGeometry(1, 24, 12), hillMat); hill.scale.set(70 + Math.random() * 50, 14 + Math.random() * 16, 40); hill.position.set(Math.sin(a) * r, -4, -Math.cos(a) * r); yard.add(hill); }
  // Background trees only behind the house, never between it and the camera.
  for (let i = 0; i < 26; i++) { const a = Math.random() * Math.PI * 2, r = 45 + Math.random() * 40; if (Math.cos(a) < .25) continue; tree(Math.sin(a) * r, -Math.cos(a) * r * .9, 1.4 + Math.random()); }
  // ---------- light ----------
  const hemi = new T.HemisphereLight(0xcfe0ff, 0x5b6b3c, .75); scene.add(hemi);
  const sun = new T.DirectionalLight(0xffd3a0, 2.4); sun.position.set(-34, 26, 26); sun.target.position.set(0, 0, 2);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02;
  Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 30, bottom: -30, near: 5, far: 120 });
  scene.add(sun, sun.target);
  const fill = new T.DirectionalLight(0x9fb8ff, .35); fill.position.set(30, 18, -20); scene.add(fill);

  // ---------- blueprint layer ----------
  // Every house part gets a line drawing of its edges; the foundation is drawn in gold.
  const lines = [];
  house.traverse(o => {
    if (!o.isMesh) return;
    const part = o.userData.part;
    const mat = new T.LineBasicMaterial({ color: part === 'base' ? 0xe5b86c : 0xcfe6ff, transparent: true, opacity: 0, depthWrite: false });
    const l = new T.LineSegments(new T.EdgesGeometry(o.geometry, 25), mat); o.add(l); lines.push(l);
  });
  const grid = new T.GridHelper(120, 60, 0x9fd0ff, 0x4f86c6); grid.material.transparent = true; grid.material.opacity = 0; grid.position.y = .01; scene.add(grid);
  const fade = [];   // materials that fade out, with their starting state
  const reg = (root, kind) => root.traverse(o => { if (o.isMesh) [].concat(o.material).forEach(m => { if (!fade.some(f => f.m === m)) fade.push({ m, kind, op: 1 }); }); });
  reg(yard, 'yard'); reg(house, 'house');

  // ---------- notes pinned to the house ----------
  const notesEl = document.querySelector('.h3-notes'), notes = [...notesEl.querySelectorAll('li')];
  const anchor = { roof: new T.Vector3(), frame: new T.Vector3(), base: new T.Vector3() };
  const anchorLocal = { roof: [-5.5, 7.45, 4.2], frame: [-8.7, 3.96, 6.2], base: [-9.5, .3, 6.2] };

  // ---------- camera path ----------
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const lerp = (a, b, t) => a + (b - a) * t;
  const KEYS = [ // p, azimuth°, elevation°, distance, target y, screen shift (house to the right of the copy)
    [0, 30, 7, 46, 3.2, 1],
    [.45, -8, 18, 50, 3.2, .35],
    [1, -58, 32, 54, 3.4, 1.15]
  ];
  const tgt = new T.Vector3(1.5, 3, 2);
  function cameraAt(p) {
    let i = 0; while (i < KEYS.length - 2 && p > KEYS[i + 1][0]) i++;
    const a = KEYS[i], b = KEYS[i + 1], t = smooth(0, 1, (p - a[0]) / (b[0] - a[0]));
    const az = lerp(a[1], b[1], t) * Math.PI / 180, el = lerp(a[2], b[2], t) * Math.PI / 180, d = lerp(a[3], b[3], t);
    const wide = innerWidth > 800, shift = lerp(a[5], b[5], t) * (wide ? 1 : 0);
    const portrait = innerHeight > innerWidth;
    const dist = d * (portrait ? 1.55 : 1);
    tgt.set(1.5, lerp(a[4], b[4], t) + (portrait ? lerp(5, -6, smooth(.05, .7, p)) : 0), 2);
    camera.position.set(tgt.x + Math.sin(az) * Math.cos(el) * dist, tgt.y + Math.sin(el) * dist, tgt.z + Math.cos(az) * Math.cos(el) * dist);
    camera.lookAt(tgt);
    // Shift the picture so the house sits right of the headline at the start.
    const w = innerWidth, h = innerHeight;
    camera.setViewOffset(w, h, -w * .17 * shift, 0, w, h);
  }

  // ---------- frame ----------
  let pTarget = 0, p = -1, last = -2;
  function render(force) {
    if (!force && Math.abs(p - last) < .0005) return;
    last = p;
    const b = smooth(.3, .62, p), y = smooth(.14, .4, p), n = p > .74;
    stage.style.setProperty('--p', p.toFixed(3)); stage.style.setProperty('--b', b.toFixed(3));
    fade.forEach(f => {
      const o = f.kind === 'yard' ? 1 - y : lerp(1, .07, b);
      const tr = o < .999;
      if (f.m.transparent !== tr) { f.m.transparent = tr; f.m.needsUpdate = true; }
      f.m.opacity = o; f.m.depthWrite = o > .5;
    });
    yard.visible = y < .999;
    lines.forEach(l => { l.material.opacity = b; l.visible = b > .001; });
    grid.material.opacity = b * .5; grid.visible = b > .001;
    renderer.shadowMap.enabled = b < .9;
    scene.fog.near = lerp(160, 600, b); scene.fog.far = lerp(620, 1400, b);
    hemi.intensity = lerp(.75, 1.2, b);
    cameraAt(p);
    renderer.render(scene, camera);
    // Pin the notes: a column left of the house, each with a leader line to its point.
    house.updateMatrixWorld();
    const W = canvas.clientWidth, H = canvas.clientHeight, narrow = W < 800, NW = narrow ? 170 : 250;
    const pts = notes.map(li => {
      const k = li.dataset.a, v = anchor[k].set(...anchorLocal[k]);
      if (k === 'roof') up.localToWorld(v); // measured from the upper floor
      v.project(camera);
      return { li, x: (v.x * .5 + .5) * W, y: (-v.y * .5 + .5) * H };
    });
    // Notes sit clear of the house: find its left edge on screen.
    let left = 1e9; const c = new T.Vector3();
    for (const x of [-9.5, 14.6]) for (const y of [0, 7.5]) for (const z of [-6.2, 6.2]) { c.set(x, y, z).project(camera); left = Math.min(left, (c.x * .5 + .5) * W); }
    notesEl.classList.toggle('stacked', narrow);
    if (narrow) { // phones: notes stack under the house, no leader lines
      notes.forEach((li, i) => { li.style.width = (W - 40) + 'px'; li.style.transform = `translate(20px,${Math.round(H * .56 + i * 84)}px)`; li.classList.toggle('on', n); });
      return;
    }
    let prev = -1e9;
    pts.sort((a, b) => a.y - b.y).forEach(o => {
      const ny = Math.max(o.y, prev + (narrow ? 104 : 96)); prev = ny;
      const right = Math.max(NW + 16, Math.min(o.x - 60, left - 28));
      o.li.style.width = NW + 'px';
      o.li.style.transform = `translate(${Math.round(right - NW)}px,${Math.round(ny - 9)}px)`;
      o.li.style.setProperty('--len', Math.round(o.x - right) + 'px');
      o.li.style.setProperty('--dy', Math.round(o.y - ny) + 'px');
      o.li.classList.toggle('on', n);
    });
  }
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < 700 ? 40 : 32; camera.updateProjectionMatrix();
    render(true);
  }
  function readScroll() {
    const r = track.getBoundingClientRect(), run = track.offsetHeight - innerHeight;
    pTarget = Math.min(1, Math.max(0, -r.top / Math.max(1, run)));
  }
  addEventListener('resize', resize);
  if (reduce) { sec.classList.add('still'); p = 0; resize(); return; }
  addEventListener('scroll', readScroll, { passive: true });
  readScroll(); p = pTarget; resize();
  (function loop() { // eases toward the scroll position, and only draws when something moved
    const d = pTarget - p; if (Math.abs(d) > .0004) { p += d * .12; render(); }
    requestAnimationFrame(loop);
  })();
  window.__h3 = { set: v => { pTarget = p = v; render(true); } }; // for screenshots
})();
