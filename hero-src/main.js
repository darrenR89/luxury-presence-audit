// House to blueprint: the hero of the audit page.
// A modern house on a lawn plinth, modelled, textured and lit in the browser with three.js.
// Scrolling walks the camera up to the house; a scan line sweeps down and turns it into a
// blueprint, the camera goes through the front door and rises to a floor plan.
// Source for site/house3d.js. Build with: npm install && npm run build
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { HorizontalTiltShiftShader } from 'three/examples/jsm/shaders/HorizontalTiltShiftShader.js';
import { VerticalTiltShiftShader } from 'three/examples/jsm/shaders/VerticalTiltShiftShader.js';
import Lenis from 'lenis';

(() => {
  const stage = document.querySelector('.h3-stage'), sec = document.getElementById('h3');
  const canvas = document.querySelector('.h3-canvas'), track = document.querySelector('.h3-track');
  if (!stage || !canvas) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktop = innerWidth > 800 && !matchMedia('(pointer: coarse)').matches;

  // Smooth page scrolling, so the camera glides instead of stepping with the wheel.
  // Panels that scroll on their own (the builder) keep their native scrolling.
  if (!reduce) {
    document.querySelectorAll('.bld-side, .pv, #bld-canvas, .leaflet-container').forEach(el => el.setAttribute('data-lenis-prevent', ''));
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: .11 });
    window.__lenis = lenis;
  }

  // ---------- renderer, scene, camera ----------
  const renderer = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(desktop ? 1.75 : 2, devicePixelRatio || 1));
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(32, 1, 0.5, 900);
  // Studio lighting from a modelled room: soft key, rim and fill, and believable reflections.
  { const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .55; pm.dispose(); }

  // Backdrop drawn in the scene: a warm studio glow that becomes blueprint paper.
  const bgU = { uB: { value: 0 }, uRes: { value: new T.Vector2(1, 1) } };
  const bg = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
    uniforms: bgU, depthTest: false, depthWrite: false, toneMapped: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, .9999, 1.); }',
    fragmentShader: `uniform float uB; uniform vec2 uRes;
      vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
      float line(float v, float px){ float f = abs(fract(v / px - .5) - .5) * px; return 1. - smoothstep(0., 1.2, f); }
      void main(){
        vec2 uv = gl_FragCoord.xy / uRes; vec2 d = (uv - vec2(.62, .5)) * vec2(uRes.x / uRes.y, 1.);
        vec3 studio = mix(lin(vec3(.22,.205,.19)), lin(vec3(.045,.045,.043)), smoothstep(0., 1.05, length(d)));
        float g = max(line(gl_FragCoord.x, 24.) * .07, line(gl_FragCoord.x, 120.) * .16);
        g = max(g, max(line(gl_FragCoord.y, 24.) * .07, line(gl_FragCoord.y, 120.) * .16));
        vec3 paper = lin(vec3(.055,.227,.455)) + lin(vec3(.63,.8,1.)) * g;
        gl_FragColor = vec4(mix(studio, paper, uB), 1.);
      }` }));
  bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

  // ---------- the scan: one uniform drives every material ----------
  // Faces below the line are drawn; above it they're cut away and their edges appear as blueprint lines.
  const scanU = { value: 60 };
  const patchFaces = m => {
    m.onBeforeCompile = sh => {
      sh.uniforms.uScan = scanU;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vScanW;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvScanW = (modelMatrix * vec4(transformed, 1.)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vScanW; uniform float uScan;')
        .replace('void main() {', 'void main() {\n if (vScanW.y > uScan) discard;')
        .replace('#include <dithering_fragment>', '#include <dithering_fragment>\n float sg = 1. - smoothstep(0., .22, uScan - vScanW.y); gl_FragColor.rgb += vec3(.45,.75,1.) * sg * 1.1;');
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
        .replace('#include <dithering_fragment>', '#include <dithering_fragment>\n float lg = 1. - smoothstep(0., .8, vScanW.y - uScan); gl_FragColor.rgb += vec3(.6,.85,1.) * lg * .9;');
    };
    m.customProgramCacheKey = () => 'scan-lines';
    return m;
  };

  // ---------- procedural textures, each with a matching surface-relief (normal) map ----------
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const tex = (w, h, draw, rx = 1, ry = 1) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry);
    t.colorSpace = T.SRGBColorSpace; t.anisotropy = maxAniso; return t;
  };
  // Relief from brightness: dark grooves and joints read as recessed.
  const reliefOf = (t, strength = 2) => {
    const src = t.image, w = src.width, h = src.height, d = src.getContext('2d').getImageData(0, 0, w, h).data;
    const L = (x, y) => { x = (x + w) % w; y = (y + h) % h; const i = (y * w + x) * 4; return (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255; };
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), out = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const dx = (L(x + 1, y) - L(x - 1, y)) * strength, dy = (L(x, y + 1) - L(x, y - 1)) * strength;
      const len = Math.hypot(dx, dy, 1), i = (y * w + x) * 4;
      out.data[i] = (-dx / len * .5 + .5) * 255; out.data[i + 1] = (dy / len * .5 + .5) * 255; out.data[i + 2] = (1 / len * .5 + .5) * 255; out.data[i + 3] = 255;
    }
    g.putImageData(out, 0, 0);
    const n = new T.CanvasTexture(c); n.wrapS = n.wrapT = T.RepeatWrapping; n.repeat.copy(t.repeat); n.anisotropy = maxAniso; n.colorSpace = T.NoColorSpace; return n;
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
  const waterT = tex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#46bddc'); gr.addColorStop(1, '#1f86b0'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, 1, 1);
  // Ripples: a tiling height field of crossing waves, turned into relief and scrolled over time.
  const rippleH = tex(256, 256, (g, w, h) => {
    const im = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const u = x / w * Math.PI * 2, v = y / h * Math.PI * 2;
      const hgt = Math.sin(u * 3 + v * 2) * .35 + Math.sin(u * 5 - v * 4 + 1.3) * .25 + Math.sin(u * 9 + v * 7 + 2.1) * .15 + Math.sin(-u * 2 + v * 11 + .7) * .12;
      const c = (hgt * .5 + .5) * 255, i = (y * w + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = c; im.data[i + 3] = 255;
    }
    g.putImageData(im, 0, 0);
  }, 3, 1.4);
  const waterN = reliefOf(rippleH, 3);

  const roomT = tex(128, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f6c98a'); gr.addColorStop(.55, '#d9995a'); gr.addColorStop(1, '#5c3d24'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,240,210,.9)'; g.fillRect(w * .2, h * .06, w * .6, 4);
    g.fillStyle = 'rgba(60,40,25,.75)'; g.fillRect(w * .1, h * .7, w * .8, h * .08); g.fillRect(w * .15, h * .62, w * .25, h * .1);
    g.fillStyle = 'rgba(80,55,35,.6)'; g.fillRect(w * .7, h * .3, w * .18, h * .45);
  });
  // ---------- materials ----------
  const M = {
    stucco: new T.MeshStandardMaterial({ map: stuccoT, normalMap: reliefOf(stuccoT, 3), normalScale: new T.Vector2(.5, .5), roughness: .9 }),
    slab: new T.MeshStandardMaterial({ color: 0xf3f0ea, roughness: .78, normalMap: reliefOf(stuccoT, 2), normalScale: new T.Vector2(.3, .3) }),
    wood: new T.MeshStandardMaterial({ map: woodT, normalMap: reliefOf(woodT, 3), roughness: .62 }),
    stone: new T.MeshStandardMaterial({ map: stoneT, normalMap: reliefOf(stoneT, 4), roughness: .88 }),
    glass: new T.MeshPhysicalMaterial({ color: 0x1b2730, roughness: .03, metalness: .2, clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 2.2, reflectivity: .9 }),
    glow: new T.MeshPhysicalMaterial({ color: 0x0d0d0d, emissive: 0xffffff, emissiveMap: roomT, emissiveIntensity: 1.4, roughness: .03, clearcoat: 1 }),
    frame: new T.MeshStandardMaterial({ color: 0x1c1c1c, roughness: .4, metalness: .7 }),
    found: new T.MeshStandardMaterial({ color: 0xbdb5a8, roughness: .95, normalMap: reliefOf(stoneT, 2) }),
    grass: new T.MeshStandardMaterial({ map: grassT, normalMap: reliefOf(grassT, 2.5), roughness: 1, color: 0xaab89a, envMapIntensity: .4 }),
    hedge: new T.MeshStandardMaterial({ color: 0x1f3815, roughness: 1 }),
    leaf: new T.MeshStandardMaterial({ color: 0x24401a, roughness: 1 }),
    leaf2: new T.MeshStandardMaterial({ color: 0x4f7f34, roughness: .95 }),
    palm: new T.MeshStandardMaterial({ color: 0x4a6e2c, roughness: .9, side: T.DoubleSide }),
    trunk: new T.MeshStandardMaterial({ color: 0x7a6449, roughness: 1 }),
    deck: new T.MeshStandardMaterial({ map: deckT, normalMap: reliefOf(deckT, 3), roughness: .7 }),
    pave: new T.MeshStandardMaterial({ map: pavT, normalMap: reliefOf(pavT, 3), roughness: .85, color: 0xc9c0b2 }),
    water: new T.MeshPhysicalMaterial({ map: waterT, normalMap: waterN, normalScale: new T.Vector2(.35, .35), color: 0xbdeefa, roughness: .02, metalness: 0, clearcoat: 1, envMapIntensity: 1.6, transparent: true, opacity: .82 }),
    white: new T.MeshStandardMaterial({ color: 0xffffff, roughness: .45 }),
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
    if (i === 5) continue; // the front door goes here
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
  // soffit downlights under the overhang
  const dl = new T.MeshBasicMaterial({ color: 0xfff1d6 }); dl.color.multiplyScalar(3);
  for (let i = 0; i < 7; i++) { const d = new T.Mesh(new T.CircleGeometry(.09, 12), dl); d.userData.noLines = true; d.rotation.x = Math.PI / 2; d.position.set(-6.6 + i * 2.2, 3.79, 5.7); house.add(d); }
  // lit ceiling inside, seen through the glass
  box(15.4, .05, 9.4, new T.MeshStandardMaterial({ color: 0x3a3029, emissive: 0xffd9a8, emissiveIntensity: .25 }), 0, 3.75, 0, house, false);
  // parapet on the upper roof, glass balustrade on the garage roof terrace
  const balG = new T.MeshStandardMaterial({ color: 0xbfd8e6, roughness: .05, metalness: .2, transparent: true, opacity: .35 });
  box(6.8, 1, .04, balG, 11.4, 4.7, 3.5, house, false); box(.04, 1, 8.6, balG, 14.75, 4.7, -.9, house, false);
  box(6.8, .05, .08, M.frame, 11.4, 5.22, 3.5, house, false); box(.08, .05, 8.6, M.frame, 14.75, 5.22, -.9, house, false);
  const potM = new T.MeshStandardMaterial({ color: 0x3b3b3b, roughness: .7 });
  // front door: a tall oak pivot door with a long brass pull, lit from above
  const doorM = new T.MeshStandardMaterial({ map: woodT, color: 0x8a6a4a, roughness: .55 });
  const doorPivot = new T.Group(); doorPivot.position.set(2.15, 0, 4.94); house.add(doorPivot);
  const door = box(1.7, 3.05, .12, doorM, .85, 2.08, 0, doorPivot, false); door.userData.part = 'door';
  box(.05, 1.6, .05, new T.MeshStandardMaterial({ color: 0xc9a24a, roughness: .3, metalness: 1 }), 1.4, 2.1, .07, doorPivot, false);
  box(.12, 3.3, .2, M.frame, 2.1, 2.15, 4.95, house, false); box(.12, 3.3, .2, M.frame, 3.9, 2.15, 4.95, house, false);
  const doorLight = new T.SpotLight(0xffe2b0, 40, 9, .6, .6, 2); doorLight.position.set(3, 3.7, 5.6); doorLight.target.position.set(3, 0, 5.2); house.add(doorLight, doorLight.target);
  // Interior: living, dining and kitchen around a central island, a stair along the back wall.
  const inside = new T.Group(); house.add(inside);
  const fab = new T.MeshStandardMaterial({ color: 0xd8d0c4, roughness: 1 }), oak = new T.MeshStandardMaterial({ map: woodT, color: 0xb08a62, roughness: .6 }), stoneTop = new T.MeshStandardMaterial({ color: 0xf2efe9, roughness: .3 });
  box(4.4, .95, 1.2, oak, 0, 1.03, -2.2, inside); box(4.6, .06, 1.4, stoneTop, 0, 1.53, -2.2, inside);            // island
  for (let i = -1; i <= 1; i++) { box(.03, 1.1, .03, M.frame, i * 1.4, 3.2, -2.2, inside, false); const sh = new T.Mesh(new T.CylinderGeometry(.16, .26, .3, 16, 1, true), M.frame); sh.position.set(i * 1.4, 2.55, -2.2); inside.add(sh); }
  box(6, 2.4, .6, oak, 0, 1.75, -4.45, inside);                                                                   // kitchen wall units
  for (let i = 0; i < 9; i++) box(1, .2, 1.2, M.stone, -7.1 + i * .48, .65 + i * .37, -4.1, inside);                 // stair treads
  box(2.8, .45, 1, fab, 5.6, .78, 1.6, inside); box(2.8, .5, .25, fab, 5.6, 1.2, 2.05, inside); box(.9, .45, 2.2, fab, 7.1, .78, .7, inside); // sofa
  box(3.4, .02, 2.6, new T.MeshStandardMaterial({ color: 0x9a8f80, roughness: 1 }), 5.6, .61, .5, inside, false);  // rug
  box(1.2, .35, .7, oak, 5.6, .78, .2, inside);                                                                     // coffee table
  box(2.6, .06, 1.1, oak, -4.4, 1.3, -1.7, inside); for (const x of [-5.4, -3.4]) box(.08, .7, .9, M.frame, x, .93, -1.7, inside, false); // dining table
  for (let i = 0; i < 3; i++) for (const z of [-2.45, -.95]) box(.45, .5, .45, fab, -5.3 + i * .9, .85, z, inside);
  // partitions: a wall between dining and the kitchen (with a doorway), and one closing off a study at the front left
  box(.15, 3.2, 2.6, M.stucco, -1, 2.15, -3.7, inside); box(.15, 3.2, 1.2, M.stucco, -1, 2.15, -.1, inside);
  box(7, 3.2, .15, M.stucco, -4.5, 2.15, .5, inside); box(.15, 3.2, 2.6, M.stucco, -1, 2.15, 3.7, inside);
  box(1.8, .75, .8, oak, -4.5, .95, 3.6, inside); box(.5, .5, .5, fab, -4.5, .85, 2.8, inside);       // study desk and chair
  // tall windows in the back wall either side of the kitchen, so the wall reads in the drawing
  for (const x of [-7.4, -6.2, -5, -3.8, 3.8, 5, 6.2, 7.4]) box(.06, 2.9, .06, M.frame, x, 2.1, -4.8, inside, false);
  for (const sx of [-1, 1]) { box(3.7, .06, .06, M.frame, sx * 5.6, .7, -4.8, inside, false); box(3.7, .06, .06, M.frame, sx * 5.6, 3.55, -4.8, inside, false); }
  box(.4, 1.1, 2.2, M.stone, 7.6, 1.1, -1.4, inside); box(.1, .6, 1.4, new T.MeshStandardMaterial({ color: 0x111111, emissive: 0xff8a3d, emissiveIntensity: .6 }), 7.38, .95, -1.4, inside, false); // fireplace
  // entry steps
  for (let i = 0; i < 3; i++) box(3.2, .18, .7, M.stone, 3, .09 + i * .18 * 0 + .09 * i, 7.2 - i * .7, house);

  // Yard: lawn, terrace, pool, loungers, hedges, trees and palms.
  const R = 27;
  const ground = new T.Mesh(new T.CircleGeometry(R, 128), M.grass); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; yard.add(ground);
  const plinthM = new T.MeshStandardMaterial({ color: 0x1e1c1a, roughness: .9, envMapIntensity: .4 });
  const plinth = new T.Mesh(new T.CylinderGeometry(R, R * .985, 2.4, 128, 1, true), plinthM); plinth.position.y = -1.2; plinth.receiveShadow = true; yard.add(plinth);
  const lip = new T.Mesh(new T.TorusGeometry(R, .12, 8, 160), new T.MeshStandardMaterial({ color: 0xe5b86c, roughness: .35, metalness: .6 })); lip.rotation.x = Math.PI / 2; lip.position.y = .02; yard.add(lip);
  const terrace = new T.Mesh(new T.PlaneGeometry(26, 6), M.pave); terrace.rotation.x = -Math.PI / 2; terrace.position.set(2, .02, 9); terrace.receiveShadow = true; yard.add(terrace);
  const tileT = tex(128, 128, (g, w, h) => { g.fillStyle = '#9fd6e2'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i <= w; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, 8, 4);
  const tile = new T.MeshStandardMaterial({ map: tileT, roughness: .4 });
  const wall = tile.clone(); wall.side = T.BackSide;
  const basin = new T.Mesh(new T.BoxGeometry(13.4, 1.6, 6), [wall, wall, new T.MeshBasicMaterial({ visible: false }), wall, wall, wall]); basin.position.set(-2.5, -.6, 15.6); yard.add(basin);
  const pool = new T.Mesh(new T.PlaneGeometry(13.4, 6), M.water); pool.rotation.x = -Math.PI / 2; pool.position.set(-2.5, .1, 15.6); yard.add(pool);
  const coping = (w, d, x, z) => box(w, .12, d, M.stone, x, .16, z, yard);
  coping(15, .8, -2.5, 12.2); coping(15, .8, -2.5, 19); coping(.8, 6, -9.6, 15.6); coping(.8, 6, 4.6, 15.6);
  for (let i = 0; i < 3; i++) box(2.2, .1, .5, tile, -8.2 + 0 * i, -.15 - i * .3, 13 + i * .5, yard, false);   // pool steps
  const lamp = new T.PointLight(0x7fe8ff, 6, 9, 2); lamp.position.set(-2.5, -.4, 15.6); yard.add(lamp);
  const deck = new T.Mesh(new T.PlaneGeometry(7, 8), M.deck); deck.rotation.x = -Math.PI / 2; deck.position.set(9, .03, 15.6); deck.receiveShadow = true; yard.add(deck);
  for (let i = 0; i < 3; i++) { const l = new T.Group(); l.position.set(7.4 + i * 1.6, 0, 15.2); yard.add(l); box(1, .35, 2.2, M.white, 0, .3, 0, l); box(.9, .14, 2, M.cushion, 0, .54, 0, l); const back = box(.9, .1, .9, M.cushion, 0, .85, -.8, l); back.rotation.x = .9; }
  const driveway = new T.Mesh(new T.PlaneGeometry(7, 16.5), M.pave); driveway.rotation.x = -Math.PI / 2; driveway.position.set(11.4, .02, 11.3); driveway.receiveShadow = true; yard.add(driveway);
  const hedgeRow = (x, z, len, h) => {
    box(1.3, h, len, M.hedge, x, h / 2, z, yard);
    for (let i = -len / 2 + 1.2; i < len / 2; i += 2.2) { const m = new T.Mesh(crowns[0], M.foliage); m.scale.set(.32, h / 4.4, .5); m.position.set(x, h / 2 + .1, z + i); m.rotation.y = Math.random() * 6; m.receiveShadow = true; m.castShadow = true; yard.add(m); }
  };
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
  // Many small cards in a volume; each card's normal points away from the centre, so the crown shades like a whole.
  const foliage = (n, sx, sy, sz, card = 1.6) => {
    const pos = [], nor = [], uv = [], idx = [], q = new T.Quaternion(), e = new T.Euler(), c = new T.Vector3(), o = new T.Vector3();
    for (let i = 0; i < n; i++) {
      do { c.set(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1); } while (c.lengthSq() > 1);
      const nrm = c.clone().normalize(); c.set(c.x * sx, c.y * sy, c.z * sz);
      q.setFromEuler(e.set(Math.random() * 6.3, Math.random() * 6.3, Math.random() * 6.3));
      const b = pos.length / 3, sz2 = card * (.7 + Math.random() * .6);
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([u, v]) => { o.set(u * sz2 / 2, v * sz2 / 2, 0).applyQuaternion(q).add(c); pos.push(o.x, o.y, o.z); nor.push(nrm.x, nrm.y + .3, nrm.z); uv.push((u + 1) / 2, (v + 1) / 2); });
      idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
    geo.attributes.normal.array.forEach((_, i, a) => { if (i % 3 === 0) { const l = Math.hypot(a[i], a[i + 1], a[i + 2]); a[i] /= l; a[i + 1] /= l; a[i + 2] /= l; } });
    return geo;
  };
  const crowns = [foliage(260, 2.6, 2.1, 2.6), foliage(220, 2.2, 2.4, 2.2), foliage(300, 3, 2, 2.8)];
  const leafy = r => {
    const geo = new T.SphereGeometry(r, 28, 18), pos = geo.attributes.position, v = new T.Vector3(), k = Math.random() * 10;
    for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); const u = v.clone().normalize(); const n = 1 + .16 * Math.sin(u.x * 5 + k) * Math.cos(u.z * 4.3 + k) + .08 * Math.sin(u.y * 11 + u.x * 7 + k); v.multiplyScalar(n); pos.setXYZ(i, v.x, v.y, v.z); }
    geo.computeVertexNormals(); return geo;
  };
  const tree = (x, z, s = 1) => {
    const g = new T.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); yard.add(g);
    const tr = new T.Mesh(new T.CylinderGeometry(.18, .28, 3, 8), M.trunk); tr.position.y = 1.5; tr.castShadow = true; g.add(tr);
    const core = new T.Mesh(leafy(1.7), M.leaf); core.position.y = 4.4; core.castShadow = true; g.add(core);   // dark core fills gaps
    for (let i = 0; i < 3; i++) { const m = new T.Mesh(crowns[(Math.random() * 3) | 0], M.foliage); m.position.set((Math.random() - .5) * 1.6, 4.2 + Math.random() * 1.2, (Math.random() - .5) * 1.6); m.rotation.y = Math.random() * 6; m.castShadow = true; m.receiveShadow = true; g.add(m); }
    const br = new T.Mesh(new T.CylinderGeometry(.06, .1, 1.8, 6), M.trunk); br.position.set(.4, 3.3, 0); br.rotation.z = -.7; g.add(br);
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
  const barkT = tex(64, 256, (g, w, h) => { g.fillStyle = '#7d6a52'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 7) { g.fillStyle = `rgba(40,30,20,${.25 + Math.random() * .2})`; g.fillRect(0, y, w, 2); g.fillStyle = 'rgba(255,240,220,.08)'; g.fillRect(0, y + 2, w, 2); } }, 4, 6);
  M.bark = new T.MeshStandardMaterial({ map: barkT, roughness: 1 });
  const palm = (x, z, h = 11, lean = .25) => {
    const g = new T.Group(); g.position.set(x, 0, z); yard.add(g);
    const pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(new T.Vector3(Math.sin(t * 1.4) * lean * h * .3, t * h, 0)); }
    const curve = new T.CatmullRomCurve3(pts), trunk = new T.Mesh(new T.TubeGeometry(curve, 24, .22, 10), M.bark); trunk.castShadow = true; g.add(trunk);
    const top = curve.getPoint(1);
    for (let i = 0; i < 14; i++) {
      const f = new T.Mesh(frondGeo, M.palm);
      const piv = new T.Group(); piv.position.copy(top); piv.rotation.y = i / 14 * Math.PI * 2 + Math.random() * .3; g.add(piv);
      piv.add(f); f.rotation.z = .35 - Math.random() * .5; f.castShadow = true;
    }
    g.rotation.y = Math.random() * Math.PI * 2;
  };
  hedgeRow(-17, -4, 18, 1.4); hedgeRow(20, -3, 18, 1.4);
  // planters by the entry
  [[1, 7.6], [5, 7.6], [-7.6, 7.2]].forEach(([x, z]) => { box(.9, .9, .9, potM, x, .45, z, yard); const m = new T.Mesh(crowns[1], M.foliage); m.scale.setScalar(.32); m.position.set(x, 1.6, z); m.castShadow = true; yard.add(m); });
  palm(-12, 4, 12, .3); palm(-11, -6, 14, .2); palm(17, 6, 11, .35); palm(16, -8, 13, .25); palm(-13.5, 12, 10, .4);
  tree(-17, -12, 1.3); tree(6, -13, 1.4); tree(-4, -14, 1.2); tree(19, -10, 1.4); tree(-20, 8, 1.2); tree(20, 12, 1.2);

  // Background trees only behind the house, never between it and the camera.
  for (let i = 0; i < 14; i++) { const a = -1.25 + i * .19 + Math.random() * .08, r = 18 + Math.random() * 6; tree(Math.sin(a) * r, -Math.cos(a) * r, 1.2 + Math.random() * .5); }
  const aoT = tex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); const gr = g.createRadialGradient(64, 64, 10, 64, 64, 64); gr.addColorStop(0, 'rgba(0,0,0,.9)'); gr.addColorStop(.7, 'rgba(0,0,0,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  aoT.wrapS = aoT.wrapT = T.ClampToEdgeWrapping;
  const ao = (w, d, x, z, o = .55) => { const m = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshBasicMaterial({ map: aoT, transparent: true, opacity: o, depthWrite: false, color: 0x000000 })); m.rotation.x = -Math.PI / 2; m.position.set(x, .035, z); m.renderOrder = 1; yard.add(m); };
  ao(24, 17, 0, .4, .45); ao(10, 13, 11.4, -.9, .4); ao(10, 4, 9.4, 15.6, .25);
  // ---------- light (physical units) ----------
  const hemi = new T.HemisphereLight(0xdbe8ff, 0x6f7a55, .35); scene.add(hemi);
  const sun = new T.DirectionalLight(0xfff1de, 2.6); sun.position.set(-30, 46, 30); sun.target.position.set(0, 0, 2);
  sun.castShadow = true; sun.shadow.mapSize.set(desktop ? 4096 : 2048, desktop ? 4096 : 2048); sun.shadow.radius = 4; sun.shadow.bias = -.0004; sun.shadow.normalBias = .02;
  Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 28, bottom: -28, near: 5, far: 120 });
  scene.add(sun, sun.target);
  const rim = new T.DirectionalLight(0xbcd2ff, .6); rim.position.set(30, 18, -24); scene.add(rim);

  // ---------- blueprint layer ----------
  // Every house part gets a line drawing of its edges; the door and foundation are drawn in gold.
  const lines = [];
  house.traverse(o => {
    if (!o.isMesh || o.userData.noLines) return;
    const part = o.userData.part;
    const mat = patchLines(new T.LineBasicMaterial({ color: part === 'base' || part === 'door' ? 0xe5b86c : 0xcfe6ff, transparent: true, opacity: 1, depthWrite: false }));
    const l = new T.LineSegments(new T.EdgesGeometry(o.geometry, 25), mat); o.add(l); lines.push(l);
    let a = o, ext = false; while (a && a !== house) { if (a === up) ext = true; a = a.parent; }
    if (o.parent === house && o.position.y > 3.6) ext = true;  // slabs, ceilings, roof terraces
    l.userData.ext = ext;
  });
  const grid = new T.GridHelper(120, 60, 0x9fd0ff, 0x4f86c6); grid.material.transparent = true; grid.material.opacity = 0; grid.position.y = .01; scene.add(grid);
  // Every face material, house and yard, is cut by the scan.
  const faceMats = new Set();
  [house, yard].forEach(root => root.traverse(o => { if (o.isMesh) [].concat(o.material).forEach(m => faceMats.add(m)); }));
  faceMats.forEach(patchFaces);

  // ---------- post-processing ----------
  const rt = new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  let gtao = null;
  if (desktop) { // soft contact shadows in corners and under overhangs
    gtao = new GTAOPass(scene, camera, 1, 1);
    gtao.updateGtaoMaterial({ radius: .6, distanceExponent: 1.4, thickness: 1.2, scale: 1, samples: 12 });
    gtao.blendIntensity = .9; composer.addPass(gtao);
  }
  const bloom = new UnrealBloomPass(new T.Vector2(1, 1), .4, .55, .82); composer.addPass(bloom);
  // Tilt-shift: the top and bottom of the frame go soft, so the model reads as a miniature.
  const tiltH = new ShaderPass(HorizontalTiltShiftShader), tiltV = new ShaderPass(VerticalTiltShiftShader);
  tiltH.uniforms.r.value = tiltV.uniforms.r.value = .56;
  composer.addPass(tiltH); composer.addPass(tiltV);
  composer.addPass(new OutputPass());

  // ---------- stat cards, shown around the drawing at the end ----------
  const cards = document.querySelector('.h3-cards');
  const roomsEl = document.querySelector('.h3-rooms');
  const rooms = [...roomsEl.children].map(el => ({ el, x: +el.dataset.x, z: +el.dataset.z, v: new T.Vector3() }));
  // ---------- camera path ----------
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const lerp = (a, b, t) => a + (b - a) * t;
  // The camera starts on the whole model and walks up to the front door. While it's there the
  // model turns into a blueprint, then it steps back square-on: a centred, one-point drawing.
  // Camera: the whole model, up the path to the front door, through it, and into the middle of
  // the living room, where it settles into a centred, one-point view of the interior.
  const KEYS = [ // p, azimuth°, elevation°, distance, target [x,y,z], screen shift, field of view
    [0, 30, 15, 76, [1.5, 1.5, 2], .85, 32],
    [.34, 6, 5, 20, [3, 2, 5], 0, 34],
    [.55, 0, 2, 6.5, [3, 1.9, -1], 0, 46],
    [1, 0, 89.5, 49, [3.4, 0, .6], 0, 32]   // straight down: the floor plan
  ];
  const tgt = new T.Vector3();
  function cameraAt(p) {
    let i = 0; while (i < KEYS.length - 2 && p > KEYS[i + 1][0]) i++;
    const a = KEYS[i], b = KEYS[i + 1], t = smooth(0, 1, (p - a[0]) / (b[0] - a[0]));
    const az = lerp(a[1], b[1], t) * Math.PI / 180, el = lerp(a[2], b[2], t) * Math.PI / 180;
    const portrait = innerHeight > innerWidth, wide = innerWidth > 800;
    const outside = 1 - smooth(.3, .6, p);   // phone framing only matters while we're outside
    const dist = lerp(a[3], b[3], t) * (portrait ? lerp(lerp(1, 1.45, smooth(.6, 1, p)), 1.55, outside) : 1);
    tgt.set(lerp(a[4][0], b[4][0], t), lerp(a[4][1], b[4][1], t), lerp(a[4][2], b[4][2], t));
    if (portrait) { tgt.y += 5 * outside * (1 - smooth(0, .4, p) * .6); tgt.z += 7 * smooth(.6, 1, p); }
    camera.position.set(tgt.x + Math.sin(az) * Math.cos(el) * dist, tgt.y + Math.sin(el) * dist, tgt.z + Math.cos(az) * Math.cos(el) * dist);
    camera.lookAt(tgt);
    const fov = lerp(a[6], b[6], t) * (innerWidth < 700 ? 1.2 : 1);
    if (Math.abs(camera.fov - fov) > .01) { camera.fov = fov; camera.updateProjectionMatrix(); }
    const w = innerWidth, h = innerHeight, shift = lerp(a[5], b[5], t) * (wide ? 1 : 0);
    camera.setViewOffset(w, h, -w * .17 * shift, 0, w, h);
  }

  // ---------- frame ----------
  let pTarget = 0, p = -1, last = -2, inView = true, waterT0 = performance.now();
  function render(force) {
    if (!force && Math.abs(p - last) < .0004) return;
    last = p;
    // the scan sweeps from above the trees down to the ground as the camera closes in
    const b = smooth(.1, .38, p), n = p > .86, e = smooth(.5, .74, p);
    scanU.value = lerp(17, -3, b);
    doorPivot.rotation.y = -1.45 * smooth(.3, .46, p);
    stage.style.setProperty('--p', p.toFixed(3)); stage.style.setProperty('--b', b.toFixed(3));
    bgU.uB.value = smooth(.15, .45, p);
    yard.visible = b < .999;
    lines.forEach(l => { const o = l.userData.ext ? 1 - e : 1; l.material.opacity = o; l.visible = o > .001 && b > .001; });
    grid.material.opacity = b * .5; grid.visible = b > .001;
    renderer.shadowMap.enabled = b < .95;
    if (gtao) gtao.enabled = b < .9;
    const tilt = 1 - smooth(.02, .3, p);              // miniature blur only while we see the whole model
    tiltH.enabled = tiltV.enabled = tilt > .01;
    tiltH.uniforms.h.value = tilt * 2.2 / innerWidth; tiltV.uniforms.v.value = tilt * 2.2 / innerHeight;
    const bl = smooth(.38, .55, p); bloom.strength = lerp(.28, .38, bl); bloom.threshold = lerp(.96, .62, bl); bloom.radius = lerp(.55, .35, bl);
    cameraAt(p);
    composer.render();
    cards.classList.toggle('on', n);
    const W = canvas.clientWidth, H = canvas.clientHeight;
    rooms.forEach(r => { r.v.set(r.x, .6, r.z).project(camera); r.el.style.transform = `translate(${Math.round((r.v.x * .5 + .5) * W)}px,${Math.round((-r.v.y * .5 + .5) * H)}px) translate(-50%,-50%)`; });
    roomsEl.classList.toggle('on', p > .8);
  }
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight, pr = renderer.getPixelRatio();
    renderer.setSize(w, h, false); composer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
    bgU.uRes.value.set(w * pr, h * pr);
    render(true);
  }
  function readScroll() {
    const r = track.getBoundingClientRect(), run = track.offsetHeight - innerHeight;
    pTarget = Math.min(1, Math.max(0, -r.top / Math.max(1, run)));
  }
  new IntersectionObserver(es => { inView = es[0].isIntersecting; }).observe(stage);
  addEventListener('resize', resize);
  if (reduce) { sec.classList.add('still'); p = 0; resize(); window.__h3 = { set: v => { p = v; render(true); } }; return; }
  addEventListener('scroll', readScroll, { passive: true });
  window.__h3 = { freeze: false };
  readScroll(); p = pTarget; resize();
  let lastWater = 0;
  (function loop(now) {
    requestAnimationFrame(loop);
    const d = pTarget - p;
    if (Math.abs(d) > .0004) { p += d * .14; render(); }
    else if (inView && p < .3 && now - lastWater > 33 && !window.__h3.freeze) { // the pool ripples while the yard is on screen
      lastWater = now; const t = (now - waterT0) / 1000; waterN.offset.set(t * .012, t * .007); render(true);
    }
  })(0);
  window.__h3 = { set: v => { pTarget = p = v; render(true); }, freeze: false }; // for screenshots
})();
