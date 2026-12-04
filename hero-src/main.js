// House to blueprint: the hero of the audit page.
// It opens on a real photo of a house, like any agent's site. Parts of the house are traced and
// rebuilt in 3D one by one, a grid draws over the photo's surroundings and they break apart and the lawn plinth rises, while the camera
// pulls back a little and sweeps up; a scan line turns the house into a blueprint on the way and
// it lands on a floor plan.
// Photo: Alejandra Cifre González on Unsplash (Unsplash License).
// Source for site/house3d.js. Build with: npm install && npm run build
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { EXRLoader } from 'three/examples/jsm/loaders/EXRLoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { N8AOPass } from 'n8ao';
import skyHDR from '@pmndrs/assets/hdri/sky.exr.js'; // Poly Haven, CC0

(() => {
  const stage = document.querySelector('.h3-stage'), sec = document.getElementById('h3');
  const canvas = document.querySelector('.h3-canvas'), track = document.querySelector('.h3-track');
  const loader = window.__loader || { set() {}, done() {} };
  if (!stage || !canvas) { loader.done(); return; }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  loader.set(10);

  // Native scrolling: it stays responsive whatever the GPU is doing, and is never locked.
  const lite = reduce || /[?&]lite\b/.test(location.search);
  const goStill = why => { sec.classList.add('still'); stage.style.setProperty('--p', 0); loader.done(); window.va && va('event', { name: 'Still hero', data: { reason: why || 'unknown' } }); };
  // "Learn more" plays the rebuild on the way down instead of jumping past it.
  { const more = document.querySelector('.h3-more');
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, DUR = 3.6;
    if (more && !reduce) more.addEventListener('click', e => {
      const dest = document.getElementById('intro'); if (!dest) return;
      e.preventDefault(); e.stopPropagation();
      if (sec.classList.contains('still')) { dest.scrollIntoView({ behavior: 'smooth' }); return; }
      const y0 = scrollY, y = dest.getBoundingClientRect().top + scrollY - 24;
      const html = document.documentElement, prev = html.style.scrollBehavior; html.style.scrollBehavior = 'auto';
      let t0 = null, live = true; const stop = () => { live = false; html.style.scrollBehavior = prev; removeEventListener('wheel', stop); removeEventListener('touchstart', stop); };
      addEventListener('wheel', stop, { passive: true }); addEventListener('touchstart', stop, { passive: true });
      const step = ts => { if (!live) return; if (t0 === null) t0 = ts; const k = Math.min(1, (ts - t0) / (DUR * 1000));
        window.scrollTo(0, y0 + (y - y0) * ease(k)); if (k < 1) requestAnimationFrame(step); else stop(); };
      requestAnimationFrame(step);
    }, true); }

  // ---------- the photo ----------
  // Shown full-bleed at first. The 3D camera is matched to the lens that took it, so the model
  // lines up with the house in the photo at any screen size.
  const PHOTO = { url: 'https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?auto=format&w=2000&q=80', w: 1600, h: 2186, f: 1570, cx: 800, cy: 1010, focusY: .46 };
  const photoEl = document.querySelector('.h3-photo'), tilesEl = document.querySelector('.h3-tiles'), frontEl = document.querySelector('.h3-front');
  const photoReady = new Promise(res => { const im = new Image(); im.onload = im.onerror = () => res(); im.src = PHOTO.url; setTimeout(res, 7000); });
  let crop = { s: 1, Wi: 1, Hi: 1, ox: 0, oy: 0 };
  function layoutPhoto(W, H) {
    // on wide screens the photo is zoomed out a little; its edges are mirrored to fill the sides
    const zoom = 1, s = Math.max(W / PHOTO.w * zoom, H / PHOTO.h), Wi = PHOTO.w * s, Hi = PHOTO.h * s;
    crop = { s, Wi, Hi, ox: (Wi - W) * .5, oy: Math.min(Hi - H, Math.max(0, PHOTO.cy * s - H * .5 + (PHOTO.focusY - .46) * Hi)) };
    const bgSize = `${Wi}px ${Hi}px`;
    [photoEl, frontEl].filter(Boolean).forEach(el => { el.style.backgroundImage = `url("${PHOTO.url}")`; el.style.backgroundSize = bgSize; el.style.backgroundPosition = `${-crop.ox}px ${-crop.oy}px`; });
    // the surroundings, cut into tiles that fall away later
    const cols = W < 700 ? 6 : 12, rows = W < 700 ? 10 : 8, tw = W / cols, th = H / rows;
    if (tilesEl.childElementCount !== cols * rows) tilesEl.innerHTML = Array.from({ length: cols * rows }, () => '<i></i>').join('');
    [...tilesEl.children].forEach((t, i) => {
      const c = i % cols, r = (i / cols) | 0;
      Object.assign(t.style, { left: c * tw + 'px', top: r * th + 'px', width: Math.ceil(tw) + 1 + 'px', height: Math.ceil(th) + 1 + 'px', backgroundImage: `url("${PHOTO.url}")`, backgroundSize: bgSize, backgroundPosition: `${-crop.ox - c * tw}px ${-crop.oy - r * th}px` });
      const dx = (c + .5) / cols - .5, dy = (r + .5) / rows - .42, l = Math.hypot(dx, dy) || 1;
      t.dataset.dx = (dx / l).toFixed(3); t.dataset.dy = (dy / l).toFixed(3); t.dataset.r = (Math.random() * 2 - 1).toFixed(3);
      t.dataset.d = (Math.hypot((c + .5) / cols - .5, ((r + .5) / rows - .42) * .8) * 1.4 + Math.random() * .12).toFixed(3); // farther from the house goes later
    });
  }

  // ---------- renderer, scene, camera ----------
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.NeutralToneMapping;
  renderer.toneMappingExposure = .9;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.VSMShadowMap;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(32, 1, 0.3, 900);
  // Soft neutral light for reflections: a grey gradient with a small highlight where the sun is.
  {
    const skyScene = new T.Scene();
    const skyMat = new T.ShaderMaterial({ side: T.BackSide, vertexShader: 'varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
      fragmentShader: 'varying vec3 v; void main(){ float h = v.y; vec3 top = vec3(.62,.64,.68); vec3 hor = vec3(.82,.82,.80); vec3 gnd = vec3(.16,.16,.15); vec3 c = h > 0. ? mix(hor, top, pow(h, .55)) : mix(hor, gnd, pow(-h, .4)); vec3 sd = normalize(vec3(-.5,.75,.45)); c += vec3(1.,.97,.9) * pow(max(dot(v, sd), 0.), 96.) * 8.; gl_FragColor = vec4(c,1.); }' });
    skyScene.add(new T.Mesh(new T.SphereGeometry(10, 32, 16), skyMat));
    const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(skyScene, .02).texture; pm.dispose();
  }
  // A real outdoor sky (HDRI) replaces it for light and reflections once decoded.
  var envReady = new Promise(res => {
    new EXRLoader().load(skyHDR, t => {
      const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromEquirectangular(t).texture; pm.dispose(); t.dispose();
      scene.environmentRotation.y = 2.2; scene.environmentIntensity = .6; res();
    }, undefined, () => res());
    setTimeout(res, 6000);
  });

  // Blueprint paper, drawn in the scene behind everything; transparent until the scan.
  // (The dark studio behind the model is the page itself, so the photo can sit behind the canvas.)
  const bgU = { uB: { value: 0 }, uRes: { value: new T.Vector2(1, 1) } };
  const bg = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
    uniforms: bgU, depthTest: false, depthWrite: false, toneMapped: false, transparent: true,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, .9999, 1.); }',
    fragmentShader: `uniform float uB; uniform vec2 uRes;
      vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
      float line(float v, float px){ float f = abs(fract(v / px - .5) - .5) * px; return 1. - smoothstep(0., 1.2, f); }
      void main(){
        float g = max(line(gl_FragCoord.x, 24.) * .07, line(gl_FragCoord.x, 120.) * .16);
        g = max(g, max(line(gl_FragCoord.y, 24.) * .07, line(gl_FragCoord.y, 120.) * .16));
        vec3 paper = lin(vec3(.055,.227,.455)) + lin(vec3(.63,.8,1.)) * g;
        gl_FragColor = vec4(paper, uB);
        #include <colorspace_fragment>
      }` }));
  bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

  // ---------- the scan: one uniform drives every material ----------
  // Faces below the line are drawn; above it they're cut away and their edges appear as blueprint lines.
  const scanU = { value: 60 }, ONE = { value: 1 };
  const patchFaces = m => {
    m.onBeforeCompile = sh => {
      sh.uniforms.uScan = scanU; sh.uniforms.uRev = m.userData.rev || ONE;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vScanW;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvScanW = (modelMatrix * vec4(transformed, 1.)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vScanW; uniform float uScan; uniform float uRev;')
        .replace('void main() {', 'void main() {\n if (vScanW.y > uScan) discard;\n if (uRev <= 0.) { gl_FragColor = vec4(0.); return; }')
        .replace('#include <dithering_fragment>', '#include <dithering_fragment>\n { float L = dot(gl_FragColor.rgb, vec3(.2126, .7152, .0722)); gl_FragColor.rgb *= mix(.72, 1.12, smoothstep(.06, .7, L));\n   float hx = step(.6, fract((gl_FragCoord.x + gl_FragCoord.y) / 4.5)); gl_FragColor.rgb *= 1. - hx * (1. - smoothstep(.02, .22, L)) * .2; }\n if (uRev < 1.) { vec3 q = vScanW * .45; vec3 i = floor(q), f = fract(q); f = f * f * (3. - 2. * f);\n  #define HS(o) fract(sin(dot(i + o, vec3(12.9898, 78.233, 37.719))) * 43758.5453)\n  float rn = mix(mix(mix(HS(vec3(0,0,0)), HS(vec3(1,0,0)), f.x), mix(HS(vec3(0,1,0)), HS(vec3(1,1,0)), f.x), f.y), mix(mix(HS(vec3(0,0,1)), HS(vec3(1,0,1)), f.x), mix(HS(vec3(0,1,1)), HS(vec3(1,1,1)), f.x), f.y), f.z);\n  gl_FragColor *= smoothstep(rn * .55, rn * .55 + .45, uRev); }\n float sg = 1. - smoothstep(0., .12, uScan - vScanW.y); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(.75,.9,1.), sg * .85);');
    };
    m.customProgramCacheKey = () => 'scan-faces';
    return m;
  };
  const patchLines = m => {
    m.onBeforeCompile = sh => {
      sh.uniforms.uScan = scanU;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vScanW;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvScanW = (modelMatrix * vec4(transformed, 1.)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vScanW; uniform float uScan;')
        .replace('void main() {', 'void main() {\n if (vScanW.y < uScan) discard;')
        .replace('#include <dithering_fragment>', '#include <dithering_fragment>\n float lg = 1. - smoothstep(0., .6, vScanW.y - uScan); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.), lg * .7);\n float ink = fract(sin(dot(floor(gl_FragCoord.xy / 1.5), vec2(12.9898, 78.233))) * 43758.5453); gl_FragColor.a *= .45 + .55 * ink;');
    };
    m.customProgramCacheKey = () => 'scan-lines';
    return m;
  };

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const tex = (w, h, draw, rx = 1, ry = 1) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry);
    t.colorSpace = T.SRGBColorSpace; t.anisotropy = maxAniso; return t;
  };
  // A normal map from a texture's own light and dark (darker = lower): joints, grain, pores.
  const bump = (t, strength = 2, blur = 0) => {
    const src = t.image, w = src.width, h = src.height, c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'); if (blur) g.filter = `blur(${blur}px)`; g.drawImage(src, 0, 0); g.filter = 'none';
    const d = g.getImageData(0, 0, w, h).data, out = g.createImageData(w, h), o = out.data;
    const H = (x, y) => { const i = (((y + h) % h) * w + ((x + w) % w)) * 4; return (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255; };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const dx = (H(x + 1, y) - H(x - 1, y)) * strength, dy = (H(x, y + 1) - H(x, y - 1)) * strength, l = Math.hypot(dx, dy, 1), i = (y * w + x) * 4;
      o[i] = (-dx / l * .5 + .5) * 255; o[i + 1] = (dy / l * .5 + .5) * 255; o[i + 2] = (1 / l * .5 + .5) * 255; o[i + 3] = 255;
    }
    g.putImageData(out, 0, 0);
    const n = new T.CanvasTexture(c); n.wrapS = n.wrapT = T.RepeatWrapping; n.repeat.copy(t.repeat); n.anisotropy = maxAniso; return n;
  };
  const noise = (g, w, h, base, vary, n, size = 2) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) { const v = (Math.random() - .5) * vary; g.fillStyle = `rgba(${v > 0 ? 255 : 0},${v > 0 ? 255 : 0},${v > 0 ? 255 : 0},${Math.abs(v)})`; g.fillRect(Math.random() * w, Math.random() * h, size, size); }
  };
  const grassT = tex(512, 512, (g, w, h) => {
    noise(g, w, h, '#4c6f33', .1, 30000, 2);
    for (let i = 0; i < 40; i++) { const x = Math.random() * w, y = Math.random() * h, r = 30 + Math.random() * 70, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(${Math.random() > .5 ? '90,120,50' : '40,70,30'},.18)`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }
    for (let i = 0; i < 4200; i++) { g.strokeStyle = `rgba(${Math.random() > .5 ? '120,170,70' : '30,60,20'},.4)`; const x = Math.random() * w, y = Math.random() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (Math.random() - .5) * 2, y - 3 - Math.random() * 3); g.stroke(); }
    for (let x = 0; x < w; x += 128) { g.fillStyle = 'rgba(255,255,255,.03)'; g.fillRect(x, 0, 64, h); }
  }, 16, 16);
  const woodT = tex(512, 256, (g, w, h) => {
    for (let x = 0; x < w; x += 16) {
      const l = 34 + Math.random() * 12; g.fillStyle = `hsl(26,${38 + Math.random() * 10}%,${l}%)`; g.fillRect(x, 0, 15, h);
      for (let k = 0; k < 14; k++) { g.strokeStyle = `rgba(40,20,8,${.08 + Math.random() * .1})`; g.beginPath(); const xx = x + Math.random() * 15; g.moveTo(xx, 0); g.bezierCurveTo(xx + 2, h * .3, xx - 2, h * .7, xx + 1, h); g.stroke(); }
      g.fillStyle = 'rgba(20,10,4,.75)'; g.fillRect(x + 14, 0, 2, h);
    }
  }, 3, 1);
  const deckT = tex(256, 256, (g, w, h) => {
    for (let y = 0; y < h; y += 16) { g.fillStyle = `hsl(28,${30 + Math.random() * 8}%,${46 + Math.random() * 8}%)`; g.fillRect(0, y, w, 15); g.fillStyle = 'rgba(30,15,5,.6)'; g.fillRect(0, y + 14, w, 2); }
    noise(g, w, h, 'rgba(0,0,0,0)', .08, 2000, 1);
  }, 4, 4);
  const stuccoT = tex(256, 256, (g, w, h) => noise(g, w, h, '#efebe4', .06, 16000, 1), 4, 4);
  const stoneT = tex(256, 256, (g, w, h) => {
    noise(g, w, h, '#d9cfbf', .08, 9000, 2);
    g.strokeStyle = 'rgba(90,75,55,.45)'; g.lineWidth = 2; for (let y = 0; y < h; y += 64) for (let x = (y / 64) % 2 * 64; x < w; x += 128) g.strokeRect(x, y, 128, 64);
  }, 3, 3);
  const pavT = tex(256, 256, (g, w, h) => { noise(g, w, h, '#cfc8bd', .07, 7000, 2); g.strokeStyle = 'rgba(80,70,60,.4)'; g.lineWidth = 2; for (let i = 0; i <= w; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, 6, 6);
  const waterT = tex(256, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#3fb6d8'); gr.addColorStop(1, '#1f86b0'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(220,250,255,${.04 + Math.random() * .07})`; g.lineWidth = .8 + Math.random(); g.beginPath(); const x = Math.random() * w, y = Math.random() * h; g.moveTo(x, y); g.bezierCurveTo(x + 8, y - 6, x + 16, y + 6, x + 26, y); g.stroke(); }
  }, 2, 1);

  const roomT = tex(128, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f6c98a'); gr.addColorStop(.55, '#d9995a'); gr.addColorStop(1, '#5c3d24'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,240,210,.9)'; g.fillRect(w * .2, h * .06, w * .6, 4);
    g.fillStyle = 'rgba(60,40,25,.75)'; g.fillRect(w * .1, h * .7, w * .8, h * .08); g.fillRect(w * .15, h * .62, w * .25, h * .1);
    g.fillStyle = 'rgba(80,55,35,.6)'; g.fillRect(w * .7, h * .3, w * .18, h * .45);
  });
  // ---------- materials ----------
  const M = {
    stucco: new T.MeshStandardMaterial({ map: stuccoT, color: 0xffffff, roughness: .92 }),
    slab: new T.MeshStandardMaterial({ color: 0xf6f3ee, roughness: .8 }),
    wood: new T.MeshStandardMaterial({ map: woodT, roughness: .75 }),
    stone: new T.MeshStandardMaterial({ map: stoneT, roughness: .9 }),
    glass: new T.MeshPhysicalMaterial({ color: 0x6f8494, roughness: .02, metalness: .85, clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 1.25 }),
    glow: new T.MeshStandardMaterial({ color: 0x111111, emissive: 0xffffff, emissiveMap: roomT, emissiveIntensity: .9, roughness: .05, metalness: .6 }),
    frame: new T.MeshStandardMaterial({ color: 0x1c1c1c, roughness: .5, metalness: .4 }),
    found: new T.MeshStandardMaterial({ color: 0xbdb5a8, roughness: .95 }),
    grass: new T.MeshStandardMaterial({ map: grassT, roughness: 1, color: 0xaab89a, envMapIntensity: .3 }),
    hedge: new T.MeshStandardMaterial({ color: 0x15260e, roughness: 1 }),
    leaf: new T.MeshStandardMaterial({ color: 0x24401a, roughness: 1 }),
    leaf2: new T.MeshStandardMaterial({ color: 0x4f7f34, roughness: .95 }),
    palm: new T.MeshStandardMaterial({ color: 0x4a6e2c, roughness: .9, side: T.DoubleSide }),
    trunk: new T.MeshStandardMaterial({ color: 0x7a6449, roughness: 1 }),
    deck: new T.MeshStandardMaterial({ map: deckT, roughness: .85 }),
    pave: new T.MeshStandardMaterial({ map: pavT, roughness: .9, color: 0xc9c0b2 }),
    water: new T.MeshPhysicalMaterial({ map: waterT, color: 0x9be3f2, roughness: .04, metalness: 0, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: 1.2, transparent: true, opacity: .86 }),
    white: new T.MeshStandardMaterial({ color: 0xffffff, roughness: .6 }),
    cushion: new T.MeshStandardMaterial({ color: 0xece4d6, roughness: 1 })
  };
  loader.set(30);
  // Materials for the house in the photo
  const darkM = new T.MeshStandardMaterial({ color: 0x2a2b2d, roughness: .6, metalness: .3 });
  const louvreT = tex(128, 256, (g, w, h) => { g.fillStyle = '#2b2e31'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 8) { g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(0, y, w, 2); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, y + 6, w, 2); } });
  const louvre = new T.MeshStandardMaterial({ map: louvreT, roughness: .55, metalness: .3 });
  const rubbleT = tex(256, 128, (g, w, h) => {
    g.fillStyle = '#d9b48c'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 120; i++) { g.fillStyle = `hsl(${22 + Math.random() * 16},${35 + Math.random() * 25}%,${58 + Math.random() * 18}%)`; g.beginPath(); const x = Math.random() * w, y = Math.random() * h; g.ellipse(x, y, 8 + Math.random() * 12, 5 + Math.random() * 7, Math.random(), 0, Math.PI * 2); g.fill(); g.strokeStyle = 'rgba(120,90,60,.5)'; g.stroke(); }
  }, 3, 1);
  const rubble = new T.MeshStandardMaterial({ map: rubbleT, roughness: .95 });
  const sandT = tex(256, 256, (g, w, h) => { noise(g, w, h, '#d8cbb6', .06, 9000, 2); g.strokeStyle = 'rgba(120,105,85,.25)'; for (let i = 0; i <= w; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); } for (let i = 0; i <= h; i += 128) { g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, 8, 4);
  const sand = new T.MeshStandardMaterial({ map: sandT, roughness: .9 });
  const soil = new T.MeshStandardMaterial({ color: 0x4a3c2c, roughness: 1 });
  const balG = new T.MeshPhysicalMaterial({ color: 0xbfd8e6, roughness: .03, metalness: .1, clearcoat: 1, envMapIntensity: 1.4, transparent: true, opacity: .32 });
  const lampGlow = new T.MeshStandardMaterial({ color: 0x222222, emissive: 0xffd9a0, emissiveIntensity: 1.2 });
  // surface relief: render pores, wood grain, stone joints, paving joints, ripples on the water
  const relief = (m, t, k, blur) => { m.normalMap = bump(t, k, blur); m.normalScale.set(.6, .6); };
  relief(M.stucco, stuccoT, 1.2, .5); relief(M.wood, woodT, 1.5); M.wood.normalScale.set(.25, .25); relief(M.stone, stoneT, 3); relief(rubble, rubbleT, 5, .6);
  relief(sand, sandT, 3); relief(M.deck, deckT, 3); relief(M.pave, pavT, 3); relief(M.found, stuccoT, 1, .5);
  M.slab.roughness = .85; M.slab.normalMap = M.stucco.normalMap;
  M.wood.roughness = .6; M.wood.envMapIntensity = .8;
  { const rip = tex(512, 512, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) { const x = Math.random() * w, y = Math.random() * h, r = 6 + Math.random() * 26, gr = g.createRadialGradient(x, y, 0, x, y, r), v = Math.random() > .5 ? 255 : 0; gr.addColorStop(0, `rgba(${v},${v},${v},.16)`); gr.addColorStop(1, `rgba(${v},${v},${v},0)`); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); } }, 3, 1.5);
    M.water.normalMap = bump(rip, 6, 1.5); M.water.normalScale.set(.35, .35); M.water.clearcoatNormalMap = M.water.normalMap; M.water.clearcoatNormalScale = new T.Vector2(.5, .5); }

  // ---------- builders ----------
  const house = new T.Group(), yard = new T.Group(), extras = new T.Group(); scene.add(house, yard, extras);
  // Solid parts get slightly rounded edges so they catch a highlight like real render and timber;
  // the blueprint still draws the plain box outline.
  const box = (w, h, d, mat, x, y, z, parent = house, shadow = true) => {
    const r = Math.min(.035, Math.min(w, h, d) * .45), soft = r > .006 && !mat.transparent && mat !== M.glass;
    const m = new T.Mesh(soft ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d), mat); m.position.set(x, y, z);
    if (soft) m.userData.lineGeo = new T.BoxGeometry(w, h, d);
    m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
  };
  const fins = [];  // the two tall fins: the headline passes behind these
  const ext = m => { m.userData.ext = true; return m; };  // drops out of the blueprint for the plan
  const quiet = m => { m.userData.noLines = true; return m; }; // detail too fine for the blueprint
  // Aluminium shutter: a frame, a dark back and angled slats that catch the light.
  const slatM = new T.MeshStandardMaterial({ color: 0x34383c, roughness: .4, metalness: .5 });
  const shutter = (w, h, x, y, z, parent = house) => {
    const g = new T.Group(); g.position.set(x, y, z); parent.add(g);
    box(w, h, .03, darkM, 0, 0, -.03, g, false);
    for (const sx of [-1, 1]) box(.06, h, .08, M.frame, sx * (w / 2 - .03), 0, 0, g);
    for (const sy of [-1, 1]) box(w, .06, .08, M.frame, 0, sy * (h / 2 - .03), 0, g);
    for (let yy = -h / 2 + .1; yy < h / 2 - .06; yy += .085) { const sl = quiet(box(w - .1, .075, .012, slatM, 0, yy, .01, g, false)); sl.rotation.x = .5; sl.castShadow = true; }
    return g;
  };
  // Black window frame around a pane
  const frameRect = (cx, cy, z, w, h, t = .07, d = .1, parent = house) => {
    box(w + t, t, d, M.frame, cx, cy + h / 2, z, parent, false); box(w + t, t, d, M.frame, cx, cy - h / 2, z, parent, false);
    for (const sx of [-1, 1]) box(t, h, d, M.frame, cx + sx * w / 2, cy, z, parent, false);
  };

  // ---------- the house, measured off the photo (metres; x across the front, z towards the pool) ----------
  // Podium and floor: the foundation, drawn in gold in the blueprint.
  box(18.9, 1, 11.2, M.found, 0, -.5, -5.15).userData.part = 'base';
  box(17.4, .1, 9.6, M.slab, 0, .05, -5.1, house, false);
  // Back and side walls, ground floor
  box(17.6, 3.4, .3, M.stucco, 0, 1.7, -10.2);
  for (const sx of [-1, 1]) {
    box(.3, 3.4, 10.2, M.stucco, sx * 8.65, 1.7, -5.1);                         // wing side wall
    box(4.3, 3.4, .3, M.stucco, sx * 6.65, 1.7, -.15);                          // wing front wall
    shutter(1.7, 2.74, sx * 6.85, 1.37, .06);                                      // louvred door
    box(.16, .26, .1, darkM, sx * 8.2, 2.3, .06, house, false);                  // wall light
    box(4.4, .37, 10.2, M.slab, sx * 6.65, 3.385, -5.1);                        // wing first-floor slab
    // upper wing: a terrace behind a glass balustrade, framed by a wood portal
    box(4.3, .83, .9, M.wood, sx * 6.65, 7.185, -.25);
    box(.37, 4.03, .9, M.wood, sx * 8.63, 5.585, -.25);
    box(4.0, 1.2, .04, balG, sx * 6.5, 4.17, -.05, house, false);
    ext(box(4.3, 3.2, .3, M.stucco, sx * 6.65, 5.17, -1.75));
    shutter(1.5, 2.12, sx * 6.18, 4.77, -1.55);
    box(.14, .22, .1, darkM, sx * 7.4, 5.86, -1.55, house, false);
    ext(box(.3, 3.2, 8.5, M.stucco, sx * 8.65, 5.17, -5.85));
    ext(box(4.3, .26, 9.3, M.slab, sx * 6.65, 6.64, -5.55));
    // tall white fins either side of the centre
    fins.push(box(1, 7.69, 1.2, M.stucco, sx * 4.01, 3.845, -.2));
    box(.3, 7.3, 9, M.stucco, sx * 3.65, 3.65, -5.6);
  }
  // Centre: glass on both floors, a dark canopy with a wood soffit between them
  box(6.9, 2.3, .06, M.glass, 0, 1.35, -.6, house, false);
  box(2.7, 2.2, .07, M.glow, -.15, 1.3, -.62, house, false);
  for (const x of [-2.15, 1.25]) box(.08, 2.3, .12, M.frame, x, 1.35, -.56, house, false);
  frameRect(0, 1.35, -.56, 6.9, 2.3);
  for (const sx of [-1, 1]) { box(.55, 2.3, .05, darkM, sx * 3.15, 1.35, -.55, house, false); box(.05, 2.3, .1, M.frame, sx * 2.87, 1.35, -.55, house, false); } // narrow side doors
  box(7, .85, .3, M.stucco, 0, 2.92, -.6);                                       // wall between the lower glass and the canopy
  box(9.4, .57, 2.2, darkM, 0, 3.625, .1);
  box(9.2, .06, 2.1, M.wood, 0, 3.31, .1, house, false);
  box(6.6, 1.63, .06, M.glass, 0, 4.725, -.3, house, false);
  box(.08, 1.63, .1, M.frame, -1.1, 4.725, -.26, house, false); frameRect(0, 4.725, -.26, 6.6, 1.63);
  box(6.6, .04, .04, M.frame, 0, 4.15, -.2, house, false);
  ext(box(7, 1.1, .3, M.stucco, 0, 6.09, -.45));
  ext(box(7, .26, 9.8, M.slab, 0, 6.5, -5.3));
  ext(box(16.8, .05, 9.4, new T.MeshStandardMaterial({ color: 0x3a3029, emissive: 0xffd9a8, emissiveIntensity: .25 }), 0, 3.1, -5.1, house, false)); // lit ceiling
  ext(box(7, .3, 9.4, M.slab, 0, 3.55, -5.5));                                   // centre first floor

  // Interior: four rooms, one per product
  const inside = new T.Group(); house.add(inside);
  const fab = new T.MeshStandardMaterial({ color: 0xd8d0c4, roughness: 1 }), oak = new T.MeshStandardMaterial({ map: woodT, color: 0xb08a62, roughness: .6 }), stoneTop = new T.MeshStandardMaterial({ color: 0xf2efe9, roughness: .3 });
  // partitions between the wings and the centre, each with a doorway
  for (const sx of [-1, 1]) { box(.15, 3.1, 4, M.stucco, sx * 3.5, 1.65, -8, inside); box(.15, 3.1, 3, M.stucco, sx * 3.5, 1.65, -2.4, inside); }
  box(7, 3.1, .15, M.stucco, -1.6, 1.65, -5.6, inside);                            // kitchen / living, with an opening
  // centre back: kitchen with island and pendants
  box(4, .95, 1.1, oak, .8, .58, -7.8, inside); box(4.2, .06, 1.3, stoneTop, .8, 1.08, -7.8, inside);
  for (let i = -1; i <= 1; i++) { box(.03, 1.3, .03, M.frame, .8 + i * 1.3, 2.45, -7.8, inside, false); const sh = new T.Mesh(new T.CylinderGeometry(.16, .26, .3, 16, 1, true), M.frame); sh.position.set(.8 + i * 1.3, 1.75, -7.8); inside.add(sh); }
  box(6.4, 2.4, .6, oak, 0, 1.3, -9.7, inside);
  // centre front: living
  box(3, .45, 1, fab, 0, .33, -3.6, inside); box(3, .5, .25, fab, 0, .75, -4.05, inside);
  box(3.4, .02, 2.4, new T.MeshStandardMaterial({ color: 0x9a8f80, roughness: 1 }), 0, .11, -2.6, inside, false);
  box(1.2, .35, .7, oak, 0, .28, -2.4, inside);
  // left wing: dining and the stair
  box(2.6, .06, 1.1, oak, -6.4, .85, -4, inside); for (const x of [-7.4, -5.4]) box(.08, .7, .9, M.frame, x, .45, -4, inside, false);
  for (let i = 0; i < 3; i++) for (const z of [-4.75, -3.25]) box(.45, .5, .45, fab, -7.3 + i * .9, .35, z, inside);
  for (let i = 0; i < 9; i++) box(1, .2, 1.2, M.stone, -7.9 + i * .42, .2 + i * .37, -9.2, inside);
  // right wing: a study
  box(2, .06, .9, oak, 6.4, .85, -4.4, inside); box(.5, .5, .5, fab, 6.4, .35, -3.6, inside);
  box(3.6, 2.2, .4, oak, 6.4, 1.2, -9.7, inside);

  // ---------- what's in front of the house in the photo ----------
  box(19, 1, 3.2, sand, 0, -.5, 1.6, yard);                                       // terrace at floor level
  box(8.5, .667, .3, sand, 0, -.667, 3.35, yard); box(8.5, .333, .3, sand, 0, -.833, 3.65, yard); // two steps down
  for (const sx of [-1, 1]) {
    box(5, .95, 1, rubble, sx * 6.8, -.525, 3.7, yard);                           // stone planters
    box(4.7, .06, .7, soil, sx * 6.8, -.04, 3.7, yard, false);
    const pl = new T.Mesh(new T.SphereGeometry(1, 16, 8), M.leaf); pl.scale.set(2.2, .25, .3); pl.position.set(sx * 6.8, .05, 3.7); yard.add(pl);
    for (const lx of [sx * 4.7, sx * 9.2]) {                                      // black cage lanterns
      const L = new T.Group(); L.position.set(lx, 0, lx === sx * 4.7 ? 3.7 : 2.6); yard.add(L);
      box(.34, .04, .34, darkM, 0, .02, 0, L); box(.38, .05, .38, darkM, 0, .5, 0, L); box(.16, .06, .16, darkM, 0, .55, 0, L);
      for (const a of [-1, 1]) for (const b of [-1, 1]) quiet(box(.025, .46, .025, darkM, a * .155, .26, b * .155, L));
      quiet(box(.29, .44, .29, balG, 0, .26, 0, L, false)); box(.1, .18, .1, lampGlow, 0, .16, 0, L, false);
    }
    box(.08, 1.1, .08, darkM, sx * 9.7, -.45, 4.1, yard); box(.3, .4, .3, darkM, sx * 9.7, .25, 4.1, yard);
  }
  box(26, .2, 3.9, sand, 0, -1.1, 5.75, yard);                                    // pool deck
  const tileT = tex(128, 128, (g, w, h) => { g.fillStyle = '#9fd6e2'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i <= w; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, 12, 5);
  const tile = new T.MeshStandardMaterial({ map: tileT, roughness: .4 });
  const wall = tile.clone(); wall.side = T.BackSide;
  const basin = new T.Mesh(new T.BoxGeometry(24, 1.6, 9.6), [wall, wall, new T.MeshBasicMaterial({ visible: false }), new T.MeshStandardMaterial({ color: 0x1e1c1a, roughness: .9, side: T.BackSide }), wall, wall]);
  basin.position.set(0, -1.95, 12.5); yard.add(basin);
  const pool = new T.Mesh(new T.PlaneGeometry(24, 9.6), M.water); pool.rotation.x = -Math.PI / 2; pool.position.set(0, -1.15, 12.5); yard.add(pool);
  const poolInside = [basin];
  for (let i = 0; i < 2; i++) poolInside.push(box(10 - i * 1.2, .1, .6, tile, 0, -1.4 - i * .3, 8 + i * .6, yard, false)); // entry steps in the water
  box(25, .2, .9, sand, 0, -1.1, 17.75, yard); for (const sx of [-1, 1]) box(.8, .2, 9.6, sand, sx * 12.4, -1.1, 12.5, yard); // coping
  const lamp = new T.PointLight(0x7fe8ff, 6, 9, 2); lamp.position.set(0, -1.6, 12.5); yard.add(lamp);

  // ---------- the diorama: lawn on a plinth, trees and palms (these assemble after the photo) ----------
  const PC = new T.Vector3(0, -1, 4), R = 25.5; let floorM;                                    // plinth centre and radius
  const lawnShape = new T.Shape(); lawnShape.absarc(0, 0, R, 0, Math.PI * 2, false);
  const hole = new T.Path(); hole.moveTo(-12.8, -(18.2 - PC.z)); hole.lineTo(12.8, -(18.2 - PC.z)); hole.lineTo(12.8, -(7.7 - PC.z)); hole.lineTo(-12.8, -(7.7 - PC.z)); hole.closePath(); lawnShape.holes.push(hole);
  const base = new T.Group(); base.position.copy(PC); extras.add(base);
  const ground = new T.Mesh(new T.ShapeGeometry(lawnShape, 96), M.grass); ground.rotation.x = -Math.PI / 2; ground.position.y = -.02; ground.receiveShadow = true; base.add(ground);
  const plinthM = new T.MeshStandardMaterial({ color: 0x1e1c1a, roughness: .9, envMapIntensity: .4, side: T.DoubleSide });
  const plinth = new T.Mesh(new T.CylinderGeometry(R, R * .985, 2.4, 128, 1, true), plinthM); plinth.position.y = -1.2; base.add(plinth);
  const lip = new T.Mesh(new T.TorusGeometry(R, .12, 8, 160), new T.MeshStandardMaterial({ color: 0xe5b86c, roughness: .35, metalness: .6 })); lip.rotation.x = Math.PI / 2; lip.position.y = .01; base.add(lip);

  // foliage helpers
  const leafT = tex(256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) {
      const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 110, x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r;
      g.save(); g.translate(x, y); g.rotate(Math.random() * Math.PI * 2);
      g.fillStyle = `hsl(${85 + Math.random() * 25},${30 + Math.random() * 25}%,${20 + Math.random() * 22}%)`;
      g.beginPath(); g.ellipse(0, 0, 9 + Math.random() * 6, 4 + Math.random() * 2, 0, 0, Math.PI * 2); g.fill(); g.restore();
    }
  });
  leafT.wrapS = leafT.wrapT = T.ClampToEdgeWrapping;
  M.foliage = new T.MeshStandardMaterial({ map: leafT, alphaTest: .4, alphaToCoverage: true, side: T.DoubleSide, roughness: .95, envMapIntensity: .5 });
  const foliage = (n, sx, sy, sz, card = 1.6) => {
    const pos = [], nor = [], uv = [], idx = [], q = new T.Quaternion(), e = new T.Euler(), c = new T.Vector3(), o = new T.Vector3();
    for (let i = 0; i < n; i++) {
      do { c.set(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1); } while (c.lengthSq() > 1);
      const nrm = c.clone().normalize(); c.set(c.x * sx, c.y * sy, c.z * sz);
      q.setFromEuler(e.set(Math.random() * 6.3, Math.random() * 6.3, Math.random() * 6.3));
      const b = pos.length / 3, sz2 = card * (.7 + Math.random() * .6);
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([u, v]) => { o.set(u * sz2 / 2, v * sz2 / 2, 0).applyQuaternion(q).add(c); pos.push(o.x, o.y, o.z); const l = Math.hypot(nrm.x, nrm.y + .3, nrm.z); nor.push(nrm.x / l, (nrm.y + .3) / l, nrm.z / l); uv.push((u + 1) / 2, (v + 1) / 2); });
      idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
    return geo;
  };
  // Leaf cards spread over the surface of a box, slightly ruffled in and out: a clipped hedge.
  const boxFoliage = (w, h, d, n, card = .55) => {
    const pos = [], nor = [], uv = [], idx = [], q = new T.Quaternion(), e = new T.Euler(), c = new T.Vector3(), o = new T.Vector3(), nrm = new T.Vector3();
    const faces = [[w * h, 'z'], [w * h, '-z'], [d * h, 'x'], [d * h, '-x'], [w * d, 'y']], tot = faces.reduce((a, f) => a + f[0], 0);
    for (let i = 0; i < n; i++) {
      let r = Math.random() * tot, f = faces[0]; for (const ff of faces) { if ((r -= ff[0]) <= 0) { f = ff; break; } }
      const u = Math.random() - .5, v = Math.random() - .5, out = (Math.random() - .35) * .16, ax = f[1];
      if (ax === 'z' || ax === '-z') { const sg = ax === 'z' ? 1 : -1; c.set(u * w, v * h, sg * (d / 2 + out)); nrm.set(0, 0, sg); }
      else if (ax === 'x' || ax === '-x') { const sg = ax === 'x' ? 1 : -1; c.set(sg * (w / 2 + out), v * h, u * d); nrm.set(sg, 0, 0); }
      else { c.set(u * w, h / 2 + out, v * d); nrm.set(0, 1, 0); }
      q.setFromEuler(e.set(Math.random() * 6.3, Math.random() * 6.3, Math.random() * 6.3));
      const b = pos.length / 3, sz = card * (.6 + Math.random() * .7);
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, bb]) => { o.set(a * sz / 2, bb * sz / 2, 0).applyQuaternion(q).add(c); pos.push(o.x, o.y, o.z); nor.push(nrm.x * .8, nrm.y * .8 + .3, nrm.z * .8); uv.push((a + 1) / 2, (bb + 1) / 2); });
      idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
    return geo;
  };
  const crowns = [foliage(260, 2.6, 2.1, 2.6), foliage(220, 2.2, 2.4, 2.2), foliage(300, 3, 2, 2.8)];
  const leafy = r => {
    const geo = new T.SphereGeometry(r, 28, 18), pos = geo.attributes.position, v = new T.Vector3(), k = Math.random() * 10;
    for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); const u = v.clone().normalize(); v.multiplyScalar(1 + .16 * Math.sin(u.x * 5 + k) * Math.cos(u.z * 4.3 + k) + .08 * Math.sin(u.y * 11 + u.x * 7 + k)); pos.setXYZ(i, v.x, v.y, v.z); }
    geo.computeVertexNormals(); return geo;
  };
  const grow = g => { g.position.y -= PC.y; g.position.z -= PC.z; base.add(g); return g; }; // hedges ride up with the plinth
  const tree = (x, z, s = 1) => {
    const g = new T.Group(); g.position.set(x, -1, z); grow(g, s);
    const tr = new T.Mesh(new T.CylinderGeometry(.18, .28, 3, 8), M.trunk); tr.position.y = 1.5; tr.castShadow = true; g.add(tr);
    const core = new T.Mesh(leafy(1.7), M.leaf); core.position.y = 4.4; core.castShadow = true; g.add(core);
    for (let i = 0; i < 3; i++) { const m = new T.Mesh(crowns[(Math.random() * 3) | 0], M.foliage); m.position.set((Math.random() - .5) * 1.6, 4.2 + Math.random() * 1.2, (Math.random() - .5) * 1.6); m.rotation.y = Math.random() * 6; m.castShadow = true; m.receiveShadow = true; g.add(m); }
  };
  const frondT = tex(512, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.strokeStyle = '#3f5f22'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
    for (let x = 6; x < w - 4; x += 7) { const len = (h / 2 - 4) * Math.sin(Math.PI * (x / w)) ** .6; g.strokeStyle = `hsl(${88 + Math.random() * 14},${38 + Math.random() * 12}%,${26 + Math.random() * 10}%)`; g.lineWidth = 3;
      g.beginPath(); g.moveTo(x, h / 2); g.quadraticCurveTo(x + 10, h / 2 - len * .6, x + 16, h / 2 - len); g.stroke(); g.beginPath(); g.moveTo(x, h / 2); g.quadraticCurveTo(x + 10, h / 2 + len * .6, x + 16, h / 2 + len); g.stroke(); }
  });
  frondT.wrapS = frondT.wrapT = T.ClampToEdgeWrapping;
  M.palm = new T.MeshStandardMaterial({ map: frondT, alphaTest: .35, alphaToCoverage: true, side: T.DoubleSide, roughness: .9 });
  const frondGeo = (() => { const geo = new T.PlaneGeometry(4.6, 1.5, 12, 2), pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const x = pos.getX(i) + 2.3, y = pos.getY(i); pos.setXYZ(i, x, .55 * x - .16 * x * x, y); } geo.computeVertexNormals(); return geo; })();
  const barkT = tex(64, 256, (g, w, h) => { g.fillStyle = '#7d6a52'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 7) { g.fillStyle = `rgba(40,30,20,${.25 + Math.random() * .2})`; g.fillRect(0, y, w, 2); g.fillStyle = 'rgba(255,240,220,.08)'; g.fillRect(0, y + 2, w, 2); } }, 4, 6);
  M.bark = new T.MeshStandardMaterial({ map: barkT, roughness: 1 });
  const palm = (x, z, h = 11, lean = .25) => {
    const g = new T.Group(); g.position.set(x, -1, z); grow(g);
    const pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(new T.Vector3(Math.sin(t * 1.4) * lean * h * .3, t * h, 0)); }
    const curve = new T.CatmullRomCurve3(pts), trunk = new T.Mesh(new T.TubeGeometry(curve, 24, .22, 10), M.bark); trunk.castShadow = true; g.add(trunk);
    const top = curve.getPoint(1);
    for (let i = 0; i < 14; i++) { const f = new T.Mesh(frondGeo, M.palm), piv = new T.Group(); piv.position.copy(top); piv.rotation.y = i / 14 * Math.PI * 2 + Math.random() * .3; g.add(piv); piv.add(f); f.rotation.z = .35 - Math.random() * .5; f.castShadow = true; }
    g.rotation.y = Math.random() * Math.PI * 2;
  };
  const hedgeRow = (x, z, len, h, alongX = false) => {
    const g = new T.Group(); g.position.set(x, -1, z); if (alongX) g.rotation.y = Math.PI / 2; grow(g);
    box(1.05, h - .15, len - .25, M.hedge, 0, (h - .15) / 2, 0, g);                 // dark core so it never looks hollow
    const leaves = new T.Mesh(boxFoliage(1.3, h, len, Math.round(len * h * 34)), M.foliage); leaves.position.y = h / 2; leaves.castShadow = true; leaves.receiveShadow = true; g.add(leaves);
  };
  // the bush in the front of the photo stays from the start; everything else grows in
  for (const sx of [-1, 1]) {                                                    // low planting in the stone planters
    const m = new T.Mesh(boxFoliage(4.5, .22, .62, 420, .32), M.foliage); m.position.set(sx * 6.8, .1, 3.7); m.castShadow = true; m.receiveShadow = true; yard.add(m);
  }
  const shrub = new T.Group(); shrub.position.set(0, -1, 19.3); yard.add(shrub);
  for (let i = -5; i <= 5; i++) { const m = new T.Mesh(crowns[i % 3 === 0 ? 2 : 1], M.foliage); m.scale.set(.55, .32, .3); m.position.set(i * 1.9 + (Math.random() - .5), .55 + Math.random() * .2, (Math.random() - .5) * .5); m.rotation.y = Math.random() * 6; m.castShadow = true; shrub.add(m); }
  hedgeRow(-15.5, -2, 14, 1.4); hedgeRow(15.5, -2, 14, 1.4);
  const aoT = tex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); const gr = g.createRadialGradient(64, 64, 10, 64, 64, 64); gr.addColorStop(0, 'rgba(0,0,0,.9)'); gr.addColorStop(.7, 'rgba(0,0,0,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  aoT.wrapS = aoT.wrapT = T.ClampToEdgeWrapping;
  { const m = new T.Mesh(new T.PlaneGeometry(24, 16), new T.MeshBasicMaterial({ map: aoT, transparent: true, opacity: .45, depthWrite: false, color: 0x000000 })); m.rotation.x = -Math.PI / 2; m.position.set(0, .015, -1.2 - PC.z); m.renderOrder = 1; base.add(m); }
  { // a soft pool of studio light on the floor, with a contact shadow under the plinth
    const poolT = tex(512, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h); const c = w / 2, rr = c * (R / 80);
      let gr = g.createRadialGradient(c, c, rr * .9, c, c, rr * 1.25); gr.addColorStop(0, 'rgba(0,0,0,.7)'); gr.addColorStop(.25, 'rgba(0,0,0,.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    });
    poolT.wrapS = poolT.wrapT = T.ClampToEdgeWrapping;
    floorM = new T.MeshBasicMaterial({ map: poolT, transparent: true, depthWrite: false, toneMapped: false });
    const fl = new T.Mesh(new T.PlaneGeometry(160, 160), floorM); fl.rotation.x = -Math.PI / 2; fl.position.y = -2.45; fl.renderOrder = -1; base.add(fl);
  }
  loader.set(55);

  // ---------- light ----------
  const hemi = new T.HemisphereLight(0xdbe8ff, 0x4a5238, .28 * Math.PI); scene.add(hemi);
  const sun = new T.DirectionalLight(0xfff3e2, 3.5 * Math.PI); sun.position.set(-26, 44, 34); sun.target.position.set(0, 0, 3);
  sun.castShadow = true; sun.shadow.mapSize.set(innerWidth > 800 ? 4096 : 2048, innerWidth > 800 ? 4096 : 2048); sun.shadow.radius = 3; sun.shadow.bias = -.0004; sun.shadow.normalBias = .02;
  Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 5, far: 130 });
  scene.add(sun, sun.target);
  const fill = new T.DirectionalLight(0xbcd2ff, .1 * Math.PI); fill.position.set(30, 18, -20); scene.add(fill);

  // ---------- blueprint layer ----------
  const lines = [];
  house.traverse(o => {
    if (!o.isMesh || o.userData.noLines) return;
    const part = o.userData.part;
    const mat = patchLines(new T.LineBasicMaterial({ color: part === 'base' ? 0xe5b86c : 0xcfe6ff, transparent: true, opacity: 1, depthWrite: false }));
    const l = new T.LineSegments(new T.EdgesGeometry(o.userData.lineGeo || o.geometry, 25), mat); o.add(l); lines.push(l);
    l.userData.ext = !!o.userData.ext || o.position.y > 3.6 || (o.parent === house && o.position.y > 3.6);
  });
  // The lawn and plinth: rings and ribs.
  const discPts = [], ring = (r, y, n = 128) => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, b2 = (i + 1) / n * Math.PI * 2; discPts.push(Math.cos(a) * r, y, Math.sin(a) * r, Math.cos(b2) * r, y, Math.sin(b2) * r); } };
  ring(R, 0); ring(R * .985, -2.4); ring(R * .66, 0, 96);
  for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2; discPts.push(Math.cos(a) * R, 0, Math.sin(a) * R, Math.cos(a) * R * .985, -2.4, Math.sin(a) * R * .985); }
  const discGeo = new T.BufferGeometry(); discGeo.setAttribute('position', new T.Float32BufferAttribute(discPts, 3));
  const discLines = new T.LineSegments(discGeo, patchLines(new T.LineBasicMaterial({ color: 0xcfe6ff, transparent: true, opacity: 1, depthWrite: false })));
  discLines.position.copy(PC); scene.add(discLines);
  // Hard landscaping as lines too, kept outside the yard group so they outlive it.
  const yardLines = new T.Group(); scene.add(yardLines);
  const yardLineMat = patchLines(new T.LineBasicMaterial({ color: 0xcfe6ff, transparent: true, opacity: 1, depthWrite: false }));
  yard.updateMatrixWorld(true);
  yard.traverse(o => {
    if (!o.isMesh || poolInside.includes(o) || o.parent === shrub) return;
    if (o.userData.noLines) return;
    const g = o.userData.lineGeo || o.geometry, m = [].concat(o.material)[0];
    if (!(g.type === 'BoxGeometry' || g.type === 'PlaneGeometry') || m.isMeshBasicMaterial) return;
    const l = new T.LineSegments(new T.EdgesGeometry(g, 25), yardLineMat); l.applyMatrix4(o.matrixWorld); yardLines.add(l);
  });
  // dimension lines around the podium, like a drawing: overall width and depth
  const dimMat = new T.LineBasicMaterial({ color: 0xe5b86c, transparent: true, opacity: 0, depthTest: false });
  const dims = (() => {
    const pts = [], seg = (a, b) => pts.push(...a, ...b), X0 = -9.45, X1 = 9.45, Z0 = -10.75, Z1 = .45, Y = -.9, zW = Z0 - 1.8, xD = X0 - 1.2;
    seg([X0, Y, Z0 - .4], [X0, Y, zW - .6]); seg([X1, Y, Z0 - .4], [X1, Y, zW - .6]); seg([X0, Y, zW], [X1, Y, zW]);
    seg([X0 - .4, Y, zW + .4], [X0 + .4, Y, zW - .4]); seg([X1 - .4, Y, zW + .4], [X1 + .4, Y, zW - .4]);
    seg([X0 - .4, Y, Z0], [xD - .6, Y, Z0]); seg([X0 - .4, Y, Z1], [xD - .6, Y, Z1]); seg([xD, Y, Z0], [xD, Y, Z1]);
    seg([xD - .4, Y, Z0 + .4], [xD + .4, Y, Z0 - .4]); seg([xD - .4, Y, Z1 + .4], [xD + .4, Y, Z1 - .4]);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pts, 3));
    const l = new T.LineSegments(g, dimMat); l.renderOrder = 10; scene.add(l);
    return { l, w: new T.Vector3(0, Y, zW), d: new T.Vector3(xD, Y, (Z0 + Z1) / 2) };
  })();
  const dimW = document.getElementById('h3-dw'), dimD = document.getElementById('h3-dd'), coordEl = document.getElementById('h3-coord');
  const scLabel = document.getElementById('h3-sc-label'), scStep = document.getElementById('h3-sc-step');
  const STAGES = [[.02, 'Scroll to step inside'], [.2, 'Rebuilding the photo in 3D'], [.45, 'Clearing the site'], [.75, 'Drawing the blueprint'], [.97, 'The floor plan'], [9, 'Scroll on for the findings']];
  let stageI = -1;
  const grid = new T.GridHelper(120, 60, 0x9fd0ff, 0x4f86c6); grid.material.transparent = true; grid.material.opacity = 0; grid.position.y = -1; scene.add(grid);

  // The photo is replaced part by part: the house and yard are cut into ~3m cells, each with its
  // own copy of its materials (so it can dissolve in on its own) and its own traced outline.
  const SWIPE = new T.Vector3(1, -.55, .35).normalize();
  const CELL = 3.2, parts = new Map(), traces = new T.Group(); scene.add(traces);
  [house, yard].forEach(root => { root.updateMatrixWorld(true); root.traverse(o => {
    if (!o.isMesh) return;
    const c = new T.Box3().setFromObject(o).getCenter(new T.Vector3());
    const key = [c.x, c.y, c.z].map(v => Math.floor(v / CELL)).join();
    let P = parts.get(key);
    if (!P) { P = { t0: Math.random() * .62, u: { value: 0 }, meshes: [], clones: new Map(), pts: [] }; parts.set(key, P); }
    P.meshes.push(o);
    const swap = m => { if (!P.clones.has(m)) { const k = m.clone(); k.userData = { rev: P.u }; P.clones.set(m, k); } return P.clones.get(m); };
    o.material = Array.isArray(o.material) ? o.material.map(swap) : swap(o.material);
    const m0 = [].concat(o.material)[0];
    if (!m0.alphaTest && !m0.isMeshBasicMaterial && !o.userData.noLines) {
      const eg = new T.EdgesGeometry(o.userData.lineGeo || o.geometry, 25).applyMatrix4(o.matrixWorld), a = eg.attributes.position.array;
      for (let i = 0; i < a.length; i++) P.pts.push(a[i]);
    }
  }); });
  parts.forEach(P => {
    if (!P.pts.length) return;
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P.pts, 3));
    g.setAttribute('lineDistance', new T.Float32BufferAttribute(Array.from({ length: P.pts.length / 3 }, (_, i) => i % 2), 1)); // every edge draws 0 to 1
    // A quick diagonal swipe reveals the part's wireframe, brightest at the swipe's leading edge.
    let lo = 1e9, hi = -1e9; for (let i = 0; i < P.pts.length; i += 3) { const d = P.pts[i] * SWIPE.x + P.pts[i + 1] * SWIPE.y + P.pts[i + 2] * SWIPE.z; lo = Math.min(lo, d); hi = Math.max(hi, d); }
    P.trace = new T.LineSegments(g, new T.ShaderMaterial({
      uniforms: { uDir: { value: SWIPE }, uRange: { value: new T.Vector2(lo - .05, hi + .05) }, uF: { value: 0 }, uO: { value: 1 } },
      vertexShader: 'uniform vec3 uDir; uniform vec2 uRange; varying float vT; void main(){ vT = (dot(position, uDir) - uRange.x) / (uRange.y - uRange.x); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: 'uniform float uF, uO; varying float vT; void main(){ float d = uF - vT; if (d < 0.) discard; float h = 1. - smoothstep(0., .14, d); gl_FragColor = vec4(mix(vec3(.55,.74,.95), vec3(1.), h), uO * (.38 + .62 * h)); }',
      transparent: true, depthWrite: false, toneMapped: false }));
    P.trace.renderOrder = 5; traces.add(P.trace); delete P.pts;
  });
  // Every face material is cut by the scan.
  const faceMats = new Set();
  [house, yard, extras].forEach(root => root.traverse(o => {
    if (!o.isMesh) return;
    [].concat(o.material).forEach(m => faceMats.add(m));
  }));
  faceMats.forEach(patchFaces);

  // ---------- stat cards and room labels ----------
  const cards = document.querySelector('.h3-cards');
  const roomsEl = document.querySelector('.h3-rooms');
  const rooms = [...roomsEl.children].map(el => ({ el, x: +el.dataset.x, z: +el.dataset.z, v: new T.Vector3() }));

  // ---------- camera ----------
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const lerp = (a, b, t) => a + (b - a) * t;
  // the camera that took the photo: eye height on the terrace, square to the front, ~22m back
  const PHOTO_CAM = { pos: new T.Vector3(0, 1.63, 22.4), tgt: new T.Vector3(0, 1.63, 0) };
  // One continuous move: from the photo camera, pull back a little while sweeping up to the plan.
  // Each point: azimuth°, elevation°, distance, target [x,y,z], field of view (point 0 = the photo).
  const PATH = [
    [0, 0, 22.4, [0, 1.63, 0], null],
    [0, 16, 31, [0, 1, -1.5], 42],
    [0, 52, 42, [0, .3, -3.8], 36],
    [0, 89.5, 43, [0, 0, -3], 32]
  ];
  const tgt = new T.Vector3(), pos = new T.Vector3();
  const posCurve = new T.CatmullRomCurve3(PATH.map(() => new T.Vector3()), false, 'centripetal');
  const tgtCurve = new T.CatmullRomCurve3(PATH.map(() => new T.Vector3()), false, 'centripetal');
  let pathKey = '';
  function buildPath() {
    const portrait = innerHeight > innerWidth, key = portrait + '';
    if (key === pathKey) return; pathKey = key;
    PATH.forEach(([az, el, d, t], i) => {
      const k = i === 0 ? 1 : portrait ? lerp(1, 1.5, i / 3) : 1;
      const tz = t[2] + (portrait ? 7 * i / 3 : 0) * (i === 3 ? 1 : .5);
      az *= Math.PI / 180; el *= Math.PI / 180; d *= k;
      tgtCurve.points[i].set(t[0], t[1], i === 0 ? t[2] : tz);
      posCurve.points[i].set(tgtCurve.points[i].x + Math.sin(az) * Math.cos(el) * d, tgtCurve.points[i].y + Math.sin(el) * d, tgtCurve.points[i].z + Math.cos(az) * Math.cos(el) * d);
    });
    posCurve.arcLengthDivisions = 400; posCurve.updateArcLengths(); tgtCurve.updateArcLengths();
  }
  // The finished plan sits centred in the free band between the header and the title block.
  let band = null; const planBox = new T.Box3(), pv = new T.Vector3();
  function measureBand() {
    const H = stage.clientHeight, isl = document.querySelector('.isl-wrap'), tb = document.querySelector('.h3-tb');
    const top = (isl ? isl.getBoundingClientRect().bottom : 60) + 12;
    const tbOn = tb && getComputedStyle(tb).display !== 'none';
    const bottom = tbOn ? H - (H - tb.offsetTop) - 12 : H - 20;
    band = { top, bottom: Math.max(top + 80, bottom) };
  }
  function planCentreY(H) {
    if (planBox.isEmpty()) planBox.setFromObject(house);
    const c = planBox.getCenter(new T.Vector3());
    let lo = 1e9, hi = -1e9;
    for (const z of [planBox.min.z, planBox.max.z]) { pv.set(c.x, 0, z).project(camera); const y = (1 - pv.y) / 2 * H; lo = Math.min(lo, y); hi = Math.max(hi, y); }
    return (lo + hi) / 2;
  }
  function cameraAt(p) {
    const W = stage.clientWidth, H = stage.clientHeight;
    buildPath();
    // matched to the photo: same lens, same crop as the photo on screen
    const mFov = 2 * Math.atan(H / 2 / (PHOTO.f * crop.s)) * 180 / Math.PI;
    const offX = W / 2 - (PHOTO.cx * crop.s - crop.ox), offY = H / 2 - (PHOTO.cy * crop.s - crop.oy);
    const u = smooth(.13, .95, p);              // progress along the path, eased at both ends
    posCurve.getPointAt(u, pos); tgtCurve.getPoint(posCurve.getUtoTmapping(u), tgt);
    camera.position.copy(pos); camera.lookAt(tgt);
    // field of view: the photo lens, then the path's own values
    const seg = u * 3, i = Math.min(2, Math.floor(seg)), f = seg - i, mob = innerWidth < 700 ? 1.2 : 1;
    const fv = j => j === 0 ? mFov : PATH[j][4] * mob;
    const fov = lerp(fv(i), fv(i + 1), smooth(0, 1, f));
    if (Math.abs(camera.fov - fov) > .001) camera.fov = fov;
    const m = smooth(0, .3, u); // the photo's off-centre crop fades out early in the move
    let shift = 0; const e = smooth(.7, 1, u);
    if (e > 0) {
      if (!band) measureBand();
      camera.clearViewOffset(); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
      shift = ((band.top + band.bottom) / 2 - planCentreY(H)) * e;
      if (!isFinite(shift)) shift = 0; shift = Math.max(-H / 3, Math.min(H / 3, shift));
    }
    camera.setViewOffset(W, H, offX * (1 - m), offY * (1 - m) - shift, W, H);
    camera.updateProjectionMatrix();
  }
  // Before the plinth rises the extras are hidden below and shrunk.
  const easeOut = t => 1 - Math.pow(1 - t, 3);

  // ---------- post: ambient occlusion (soft contact shadows in corners and under things) ----------
  const composer = new EffectComposer(renderer, new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, samples: 4 }));
  const ao = new N8AOPass(scene, camera, 1, 1);
  Object.assign(ao.configuration, { aoRadius: 1.8, distanceFalloff: 1, intensity: 4.5, aoSamples: 12, denoiseSamples: 8, denoiseRadius: 12, halfRes: true, gammaCorrection: false, transparencyAware: true });
  // Drawn finish: paper grain and mottling over everything, a light pencil hatch in the shade.
  // Stronger on the blueprint sheet.
  const renderPass = new RenderPass(scene, camera); renderPass.enabled = false;
  const grain = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uRes: { value: new T.Vector2(1, 1) }, uPaper: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uPaper; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
      void main(){
        vec4 c = texture2D(tDiffuse, vUv); vec2 px = vUv * uRes;
        float lum = dot(c.rgb, vec3(.2126, .7152, .0722));
        float g = h(floor(px)) - .5, g2 = h(floor(px / 2.) + 7.) - .5;
        float mott = vn(px / 120.) * .55 + vn(px / 28.) * .45 - .5;
        float hatch = step(.6, fract((px.x + px.y) / 4.5)), shade = 1. - smoothstep(.02, .22, lum);
        vec3 col = c.rgb;
        // how gritty each area is: soft patches, heavier toward the lower left, and heavier in the shade
        float field = smoothstep(.2, .8, vn(px / 300.) * .6 + vn(px / 80.) * .4);
        float grad = clamp(1.15 - (vUv.x * .7 + vUv.y * .8), 0., 1.);
        float amt = clamp(field * .65 + grad * .55, 0., 1.) * mix(.6 + (1. - smoothstep(0., .6, lum)) * .8, 1., uPaper);
        col *= 1. + (g * .7 + g2 * .5) * mix(.08, .42, amt) + mott * mix(.05, .2, amt);
        // stipple: dark specks whose density follows the same gradient
        float st = step(1. - mix(.01, .3, amt * amt), h(floor(px) + 3.1));
        col *= 1. - st * mix(.45, .38, uPaper);

        gl_FragColor = vec4(max(col, 0.), c.a);
      }` });
  composer.insertPass(renderPass, 0); composer.addPass(ao); composer.addPass(grain); composer.addPass(new OutputPass());

  // ---------- frame ----------
  let pTarget = 0, p = -1, last = -2;
  const copyEl = document.querySelector('.h3-copy');
  const tiles = () => tilesEl.children;
  let lowQ = false;
  function render(force) {
    if (!force && Math.abs(p - last) < .0003) return;
    last = p;
    const W = stage.clientWidth, H = stage.clientHeight;
    // stage 1: parts of the house are traced in outline, then rebuilt in 3D, in a random order
    const q = (p - .02) / .12;
    parts.forEach(P => {
      const k = Math.min(1, Math.max(0, (q - P.t0) / .38));
      P.u.value = smooth(.38, .9, k);
      if (P.trace) { const u = P.trace.material.uniforms; u.uF.value = smooth(0, .42, k) * 1.2; u.uO.value = 1 - smooth(.72, 1, k); P.trace.visible = k > 0 && k < 1; }
    });
    // stage 2: a grid draws over the photo's surroundings, then they break apart along it
    const gq = (p - .1) / .05, s3 = (p - .15) / .08;
    photoEl.style.visibility = gq > 0 ? 'hidden' : 'visible';
    for (const t of tiles()) {
      const d = +t.dataset.d, gl = Math.min(1, Math.max(0, (gq - d * .6) / .4));
      const k = Math.min(1, Math.max(0, (s3 - d * .5) / .5)), e = easeOut(k), dist = e * 160 * (.6 + d);
      t.style.setProperty('--g', gl.toFixed(3));
      t.style.transform = k ? `perspective(900px) translate(${(+t.dataset.dx * dist).toFixed(1)}px,${(+t.dataset.dy * dist + e * e * 40).toFixed(1)}px) rotateX(${(-e * 70 * t.dataset.dy).toFixed(1)}deg) rotateY(${(e * 70 * t.dataset.dx).toFixed(1)}deg) rotateZ(${(e * 25 * t.dataset.r).toFixed(1)}deg) scale(${(1 - e * .35).toFixed(3)})` : '';
      t.style.opacity = (1 - smooth(.35, 1, k)).toFixed(3);
    }
    tilesEl.style.visibility = s3 >= 1.6 ? 'hidden' : 'visible';
    // stage 3: the plinth rises with its lawn and hedges as the camera starts to climb
    const s4 = smooth(.17, .29, p);
    base.position.y = PC.y - 26 * (1 - easeOut(s4)); base.visible = s4 > 0;
    // the scan, then the plan
    const b = smooth(.42, .6, p), n = p > .9, e = smooth(.6, .8, p);
    scanU.value = lerp(15, -4, b);
    if (copyEl) copyEl.style.visibility = p > .08 ? 'hidden' : '';
    stage.style.setProperty('--p', p.toFixed(4)); stage.style.setProperty('--b', b.toFixed(3));
    bgU.uB.value = smooth(.45, .62, p);
    yard.visible = extras.visible = scanU.value > -3.6;
    poolInside.forEach(m => { m.visible = scanU.value > -1.1; });
    lines.forEach(l => { const o = l.userData.ext ? 1 - e : 1; l.material.opacity = o; l.visible = o > .001 && b > .001; });
    grid.material.opacity = b * .5; grid.visible = b > .001;
    const dOp = 1 - smooth(.58, .74, p); discLines.material.opacity = dOp; discLines.visible = dOp > .001 && b > .001;
    yardLineMat.opacity = dOp; yardLines.visible = discLines.visible;
    renderer.shadowMap.enabled = b < .95;
    cameraAt(p);
    // the solid model gets ambient occlusion; the blueprint is drawn plain
    const solid = scanU.value > -1.2; renderPass.enabled = !(solid && !lowQ); ao.enabled = solid && !lowQ; grain.uniforms.uPaper.value = smooth(.45, .7, p);
    composer.render();
    cards.classList.toggle('on', n);
    // scroll pill: name the stage, light the dots
    const si = STAGES.findIndex(st => p < st[0]);
    if (si !== stageI && scLabel) {
      const first = stageI < 0; stageI = si;
      if (scStep) scStep.textContent = si >= 5 ? 'Keep scrolling' : `Scroll · ${String(Math.min(si, 4)).padStart(2, '0')} / 04`;
      if (first) scLabel.textContent = STAGES[si][1];
      else { scLabel.classList.add('swap'); setTimeout(() => { scLabel.textContent = STAGES[stageI][1]; scLabel.classList.remove('swap'); }, 180); }
    }
    // drafting marks: dimensions and a live camera readout as the plan settles
    const dr = smooth(.74, .9, p); stage.style.setProperty('--draft', dr.toFixed(3));
    dimMat.opacity = dr; dims.l.visible = dr > .001;
    if (dr > .001) {
      const pw = dims.w.clone().project(camera), pd = dims.d.clone().project(camera);
      dimW.style.transform = `translate(${Math.round((pw.x * .5 + .5) * W)}px,${Math.round((-pw.y * .5 + .5) * H)}px) translate(-50%,-50%)`;
      dimD.style.transform = `translate(${Math.round((pd.x * .5 + .5) * W)}px,${Math.round((-pd.y * .5 + .5) * H)}px) translate(-50%,-50%) rotate(-90deg)`;
      const cp = camera.position, el = Math.asin(Math.min(1, (cp.y - tgt.y) / cp.distanceTo(tgt))) * 180 / Math.PI;
      coordEl.textContent = `CAM  X ${cp.x.toFixed(2)}  Y ${cp.y.toFixed(2)}  Z ${cp.z.toFixed(2)}\nEL ${el.toFixed(1)}°  FOV ${camera.fov.toFixed(1)}°`;
    }
    if (floorM) floorM.opacity = 1 - b;
    rooms.forEach(r => { r.v.set(r.x, .6, r.z).project(camera); r.el.style.transform = `translate(${Math.round((r.v.x * .5 + .5) * W)}px,${Math.round((-r.v.y * .5 + .5) * H)}px) translate(-50%,-50%)`; });
    roomsEl.classList.toggle('on', p > .86);
  }
  // The headline sits behind the house: the photo is drawn again above it, cut to the model's outline.
  const titleEl = document.querySelector('.h3-title'), h1El = titleEl && titleEl.querySelector('h1');
  const maskRT = new T.WebGLRenderTarget(1, 1), maskMat = new T.MeshBasicMaterial({ color: 0xffffff });
  function buildMask() {
    if (!frontEl || !titleEl) return;
    const W = stage.clientWidth, H = stage.clientHeight, k = 2, w = W * k, h = H * k;
    cameraAt(0);
    const vis = scene.children.map(o => o.visible); scene.children.forEach(o => { o.visible = o === house; });
    const hid = []; house.traverse(o => { if (o.isMesh && !fins.includes(o) && o.visible) { o.visible = false; hid.push(o); } });
    const au = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false;
    maskRT.setSize(w, h); scene.overrideMaterial = maskMat;
    const cc = new T.Color(); renderer.getClearColor(cc); const ca = renderer.getClearAlpha();
    renderer.setRenderTarget(maskRT); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera);
    const px = new Uint8Array(w * h * 4); renderer.readRenderTargetPixels(maskRT, 0, 0, w, h, px);
    renderer.setRenderTarget(null); renderer.setClearColor(cc, ca); scene.overrideMaterial = null; renderer.shadowMap.autoUpdate = au;
    scene.children.forEach((o, i) => { o.visible = vis[i]; }); hid.forEach(o => { o.visible = true; });
    const big = document.createElement('canvas'); big.width = w; big.height = h; const bg2 = big.getContext('2d'), id = bg2.createImageData(w, h);
    for (let y = 0; y < h; y++) id.data.set(px.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4);
    bg2.putImageData(id, 0, 0);
    const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(big, 0, 0, W, H);
    const url = `url(${c.toDataURL()})`; frontEl.style.webkitMaskImage = url; frontEl.style.maskImage = url; frontEl.classList.add('on');
    // tuck the lower part of the headline behind the top of the house
    const v = new T.Vector3(0, 7.69, -.2).project(camera), roofY = (-v.y * .5 + .5) * H;
    const top = roofY - (h1El.offsetTop + h1El.offsetHeight * .9);
    titleEl.style.top = Math.max(64, top) + 'px';
    cameraAt(p);
  }
  let maskT = 0;
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight, pr = renderer.getPixelRatio();
    measureBand();
    layoutPhoto(w, h);
    renderer.setSize(w, h, false); composer.setPixelRatio(pr); composer.setSize(w, h); camera.aspect = w / h;
    bgU.uRes.value.set(w * pr, h * pr); grain.uniforms.uRes.value.set(w * pr, h * pr);
    render(true);
    clearTimeout(maskT); maskT = setTimeout(buildMask, 150);
  }
  function readScroll() {
    const r = track.getBoundingClientRect(), run = track.offsetHeight - innerHeight;
    const HOLD = .1; // hold the photo at the start and the plan at the end
    pTarget = Math.min(1, Math.max(0, (-r.top / Math.max(1, run) - HOLD) / (1 - 2 * HOLD)));
  }
  addEventListener('resize', resize);
  window.__h3 = { set: v => { pTarget = p = v; render(true); } }; // for screenshots
  loader.set(75);
  const start = () => {
    if (lite) { ready = true; p = 0; resize(); goStill(reduce ? 'reduced motion' : 'lite link'); return; }
    addEventListener('scroll', readScroll, { passive: true });
    readScroll(); p = pTarget; resize();
    warmUp().then(slow => {
    if (abandoned) return;
    ready = true;
    if (slow === 'still') { p = 0; render(true); goStill('slow device'); return; }
    if (document.fonts) document.fonts.ready.then(() => setTimeout(buildMask, 50));
    p = pTarget; render(true);
    requestAnimationFrame(() => { loader.set(100); loader.done(); });
    let last = 0, slowN = 0;
    (function loop(ts) {
      requestAnimationFrame(loop);
      const d = pTarget - p;
      if (Math.abs(d) > .0003) {
        // while animating, frames over ~45ms twenty times running mean a slow GPU: drop to lighter rendering
        if (!lowQ && last && ts - last > 45) { if (++slowN > 20) { lowQ = true; renderer.setPixelRatio(1); resize(); } } else slowN = 0;
        last = ts; p += d * .14; render();
      } else last = 0;
    })();
    });
  };
  // Draw every stage once behind the loader so shaders, textures and shadow maps are ready
  // before the first scroll (otherwise each new stage stutters the first time it appears).
  async function warmUp() {
    const frame = () => new Promise(r => requestAnimationFrame(r));
    try { if (renderer.compileAsync) await renderer.compileAsync(scene, camera); else renderer.compile(scene, camera); } catch (e) {}
    const stops = [0, .04, .07, .1, .13, .17, .22, .3, .4, .48, .56, .64, .74, .86, .95, 1], dt = [];
    let t = performance.now();
    for (let i = 0; i < stops.length; i++) {
      if (abandoned) return 'still';
      p = stops[i]; render(true); loader.set(76 + (i + 1) / stops.length * 22); await frame(); const n = performance.now(); dt.push(n - t); t = n;
      if (i === 3 && [...dt].sort((a, b) => a - b)[2] > 150) return 'still';   // clearly too slow: stop early
    }
    dt.sort((a, b) => a - b); const med = dt[dt.length >> 1];
    if (med > 150) return 'still';                       // too slow to animate well: show the still hero
    if (med > 40) { lowQ = true; renderer.setPixelRatio(1); resize(); }
  }
  let started = false, ready = false, abandoned = false;
  Promise.all([photoReady, envReady]).then(() => { if (!started) { started = true; start(); } });
  // Too slow to be ready by 15s (assets or warm-up): show the still hero rather than hold the page.
  setTimeout(() => { if (!ready) { started = true; abandoned = true; goStill('timeout'); } }, 15000);
})();
