/* KEŞİF · hero WebGL sahnesi — prosedürel, asset'siz.
   Yıldız alanı (shader parltı) + nebula (fbm) + halkalı gaz devi + uydu +
   asteroit kuşağı + meteor + UnrealBloom. QA: window.__uzayQA.sample(). */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const LIGHT_DIR = new THREE.Vector3(0.72, 0.42, 0.55).normalize();

const NOISE_GLSL = /* glsl */`
float hash(vec3 p){ p = fract(p*0.3183099 + .1); p *= 17.0;
  return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(hash(i+vec3(0,0,0)), hash(i+vec3(1,0,0)), f.x),
                 mix(hash(i+vec3(0,1,0)), hash(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i+vec3(0,0,1)), hash(i+vec3(1,0,1)), f.x),
                 mix(hash(i+vec3(0,1,1)), hash(i+vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p){ float v = 0.0; float a = 0.5;
  for(int i = 0; i < 5; i++){ v += a*vnoise(p); p *= 2.03; a *= 0.5; } return v; }
`;

const WORLD_VS = /* glsl */`
varying vec3 vPos; varying vec3 vN; varying vec3 vWp;
void main(){
  vPos = position;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWp = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

export function createScene(canvas) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  const DPR = Math.min(devicePixelRatio || 1, 2);
  renderer.setPixelRatio(DPR);
  // Boyutlandırma konteynerden (hero kutusu): innerWidth/innerHeight scrollbar payını
  // ve svh/uzunluk uyuşmazlıklarını taşır; inline stil ise sürükleme sırasında bayatlar.
  const host = canvas.parentElement;
  const boxW = () => host.clientWidth || innerWidth;
  const boxH = () => host.clientHeight || innerHeight;
  renderer.setSize(boxW(), boxH(), false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, boxW() / boxH(), 0.1, 400);
  const CAM_BASE = new THREE.Vector3(0, 0.35, 9);
  camera.position.copy(CAM_BASE);

  // ── ışıklar (uydu + kuşak için; gezegen shader'ı uLight kullanır) ──
  const sun = new THREE.DirectionalLight(0xfff1dd, 2.5);
  sun.position.copy(LIGHT_DIR).multiplyScalar(30);
  scene.add(sun, new THREE.AmbientLight(0x2a3a5e, 0.55));
  const rim = new THREE.PointLight(0x4a7dff, 9, 34);
  rim.position.set(-6, 2.5, 4);
  scene.add(rim);

  const uTime = { value: 0 };

  // ── nebula (arka plan küresi) ──
  const nebula = new THREE.Mesh(
    new THREE.SphereGeometry(150, 48, 32),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false,
      uniforms: { uTime },
      vertexShader: WORLD_VS,
      fragmentShader: NOISE_GLSL + /* glsl */`
        uniform float uTime; varying vec3 vPos;
        void main(){
          vec3 p = normalize(vPos) * 2.3;
          float n1 = fbm(p + vec3(0.0, 0.0, uTime*0.004));
          float n2 = fbm(p*2.4 + vec3(n1*1.7, 3.3, uTime*0.003));
          float n3 = fbm(p*0.8 - vec3(n2*1.2, 0.0, 1.7));
          vec3 col = vec3(0.012, 0.02, 0.05);
          col = mix(col, vec3(0.20, 0.12, 0.40), smoothstep(0.42, 0.86, n1)*0.85);
          col = mix(col, vec3(0.05, 0.21, 0.29), smoothstep(0.50, 0.92, n2)*0.60);
          col = mix(col, vec3(0.26, 0.09, 0.22), smoothstep(0.56, 0.96, n3)*0.45);
          col *= 0.72 + 0.28*clamp(normalize(vPos).y*0.5 + 0.6, 0.0, 1.0);
          gl_FragColor = vec4(col, 1.0);
        }`
    })
  );
  nebula.renderOrder = -10;
  scene.add(nebula);

  // ── yıldız alanı ──
  const STARS = 7000;
  const sPos = new Float32Array(STARS * 3);
  const sSize = new Float32Array(STARS);
  const sPhase = new Float32Array(STARS);
  const sTint = new Float32Array(STARS * 3);
  const tints = [[1, 1, 1], [0.78, 0.86, 1], [1, 0.87, 0.72], [0.72, 1, 0.95], [0.85, 0.8, 1]];
  for (let i = 0; i < STARS; i++) {
    const r = 30 + Math.pow(Math.random(), 0.7) * 65;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    sPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    sPos[i * 3 + 1] = r * Math.cos(ph);
    sPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    sSize[i] = Math.random() < 0.06 ? 2.2 + Math.random() * 1.6 : 0.5 + Math.random() * 1.3;
    sPhase[i] = Math.random() * Math.PI * 2;
    const t = tints[(Math.random() * tints.length) | 0];
    sTint.set(t, i * 3);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  starGeo.setAttribute('aSize', new THREE.BufferAttribute(sSize, 1));
  starGeo.setAttribute('aPhase', new THREE.BufferAttribute(sPhase, 1));
  starGeo.setAttribute('aTint', new THREE.BufferAttribute(sTint, 3));
  const stars = new THREE.Points(starGeo, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime, uPix: { value: DPR } },
    vertexShader: /* glsl */`
      attribute float aSize; attribute float aPhase; attribute vec3 aTint;
      uniform float uTime; uniform float uPix;
      varying vec3 vTint; varying float vTw;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float tw = 0.72 + 0.28*sin(uTime*1.7 + aPhase);
        vTw = tw; vTint = aTint;
        gl_PointSize = aSize * uPix * (150.0 / -mv.z) * (0.8 + 0.35*tw);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vTint; varying float vTw;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.05, d);
        gl_FragColor = vec4(vTint * (0.75 + 0.55*vTw), a*a * vTw);
      }`
  }));
  scene.add(stars);

  // ── gezegen grubu ──
  const planetGroup = new THREE.Group();
  const tilt = new THREE.Group();
  tilt.rotation.z = -0.30; tilt.rotation.x = 0.10;
  planetGroup.add(tilt);
  scene.add(planetGroup);

  const planet = new THREE.Mesh(
    new THREE.SphereGeometry(2.1, 128, 96),
    new THREE.ShaderMaterial({
      uniforms: {
        uTime, uLight: { value: LIGHT_DIR.clone() },
        uRust: { value: new THREE.Color(0.62, 0.33, 0.19) },
        uAmber: { value: new THREE.Color(0.87, 0.63, 0.36) },
        uCream: { value: new THREE.Color(0.94, 0.87, 0.71) },
        uDeep: { value: new THREE.Color(0.25, 0.18, 0.28) },
        uTeal: { value: new THREE.Color(0.26, 0.50, 0.50) },
        uStorm: { value: new THREE.Color(0.80, 0.38, 0.27) },
        uStormHi: { value: new THREE.Color(0.95, 0.62, 0.46) }
      },
      vertexShader: WORLD_VS,
      fragmentShader: NOISE_GLSL + /* glsl */`
        uniform float uTime; uniform vec3 uLight;
        uniform vec3 uRust, uAmber, uCream, uDeep, uTeal, uStorm, uStormHi;
        varying vec3 vPos; varying vec3 vN; varying vec3 vWp;
        void main(){
          vec3 n = normalize(vN);
          vec3 p = normalize(vPos);
          float w  = fbm(p*2.6 + vec3(0.0, uTime*0.018, 0.0));
          float w2 = fbm(p*5.2 + vec3(w*2.0, uTime*0.012, 3.7));
          float band = sin(p.y*6.0 + w2*3.6);
          float t = band*0.5 + 0.5;
          vec3 col = mix(uRust, uAmber, smoothstep(0.02, 0.48, t));
          col = mix(col, uCream, smoothstep(0.55, 0.86, t) * 0.8);
          col = mix(col, uDeep, smoothstep(0.86, 1.0, t)*0.75);
          float polar = smoothstep(0.66, 0.96, abs(p.y));
          col = mix(col, uTeal, polar*0.28*(0.35 + 0.65*w));
          // fırtına lekesi (küresel, dikişsiz)
          float th = atan(p.z, p.x);
          float ph = asin(clamp(p.y, -1.0, 1.0));
          float dTh = atan(sin(th - 0.9), cos(th - 0.9));
          float dPh = ph - 0.28;
          float sd = length(vec2(dTh/0.17, dPh/0.08));
          float storm = smoothstep(1.0, 0.25, sd);
          col = mix(col, uStorm, storm*0.9);
          col += uStormHi * smoothstep(0.55, 0.0, sd) * 0.32;
          // gün-gece
          float ndl = dot(n, normalize(uLight));
          float day = smoothstep(-0.20, 0.32, ndl);
          vec3 night = vec3(0.02, 0.035, 0.085) + col*0.06;
          col = mix(night, col*(0.22 + max(ndl, 0.0)), day);
          vec3 vDir = normalize(cameraPosition - vWp);
          float rimF = pow(1.0 - max(dot(n, vDir), 0.0), 3.0);
          col += vec3(0.30, 0.60, 0.85) * rimF * 0.14;
          gl_FragColor = vec4(col, 1.0);
        }`
    })
  );
  tilt.add(planet);

  // atmosfer halesi
  const atmo = new THREE.Mesh(
    new THREE.SphereGeometry(2.1 * 1.10, 64, 48),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uLight: { value: LIGHT_DIR.clone() } },
      vertexShader: WORLD_VS,
      fragmentShader: /* glsl */`
        uniform vec3 uLight; varying vec3 vN; varying vec3 vWp;
        void main(){
          vec3 n = normalize(vN);
          vec3 vDir = normalize(cameraPosition - vWp);
          float f = pow(1.0 - abs(dot(n, vDir)), 2.6);
          float lf = smoothstep(-0.35, 0.45, dot(n, normalize(uLight)));
          vec3 col = mix(vec3(0.06, 0.12, 0.30), vec3(0.35, 0.75, 0.95), lf);
          gl_FragColor = vec4(col * f * 1.3, f);
        }`
    })
  );
  tilt.add(atmo);

  // halkalar
  const R_IN = 2.95, R_OUT = 4.55;
  const rings = new THREE.Mesh(
    new THREE.RingGeometry(R_IN, R_OUT, 256, 1),
    new THREE.ShaderMaterial({
      side: THREE.DoubleSide, transparent: true, depthWrite: false,
      uniforms: { uInner: { value: R_IN }, uOuter: { value: R_OUT } },
      vertexShader: WORLD_VS,
      fragmentShader: NOISE_GLSL + /* glsl */`
        uniform float uInner, uOuter;
        varying vec3 vPos;
        void main(){
          float r = length(vPos.xy);
          float t = (r - uInner) / (uOuter - uInner);
          float bands = fbm(vec3(t*40.0, 2.0, 0.0))*0.65 + fbm(vec3(t*95.0, 7.0, 0.0))*0.35;
          float cassini = smoothstep(0.015, 0.05, abs(t - 0.62));
          float edge = smoothstep(0.0, 0.05, t) * smoothstep(1.0, 0.92, t);
          float a = bands * cassini * edge * 0.8;
          vec3 col = mix(vec3(0.52, 0.47, 0.42), vec3(0.93, 0.87, 0.73), bands);
          gl_FragColor = vec4(col * (0.45 + 0.75*bands), a);
        }`
    })
  );
  rings.rotation.x = -Math.PI / 2;
  tilt.add(rings);

  // asteroit kuşağı
  const belt = new THREE.Group();
  const rockGeo = new THREE.IcosahedronGeometry(0.035, 0);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x77706a, roughness: 1, metalness: 0 });
  const rocks = new THREE.InstancedMesh(rockGeo, rockMat, 260);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 260; i++) {
    const a = Math.random() * Math.PI * 2;
    const rad = 4.85 + Math.random() * 0.6;
    dummy.position.set(Math.cos(a) * rad, (Math.random() - 0.5) * 0.14, Math.sin(a) * rad);
    dummy.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    const s = 0.35 + Math.random() * 0.85;
    dummy.scale.setScalar(s);
    dummy.updateMatrix();
    rocks.setMatrixAt(i, dummy.matrix);
  }
  belt.add(rocks);
  tilt.add(belt);

  // uydu
  const moonPivot = new THREE.Group();
  moonPivot.rotation.x = 0.16;
  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 32, 24),
    new THREE.MeshStandardMaterial({ color: 0x99a2ad, roughness: 0.95, metalness: 0 })
  );
  moon.position.set(6.2, 0, 0);
  moonPivot.add(moon);
  planetGroup.add(moonPivot);

  // kompozisyon: masaüstünde sağda, mobilde ortada-altta
  function layout() {
    const narrow = boxW() / boxH() < 0.85;
    if (narrow) {
      planetGroup.position.set(0, -1.5, -2.5);
      planetGroup.scale.setScalar(0.78);
      CAM_BASE.set(0, 0.3, 10.5);
    } else {
      planetGroup.position.set(2.7, 0.15, -1);
      planetGroup.scale.setScalar(1);
      CAM_BASE.set(0, 0.35, 9);
    }
  }
  layout();

  // ── meteor ──
  const meteorMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uA: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: /* glsl */`
      uniform float uA; varying vec2 vUv;
      void main(){
        float ramp = pow(vUv.x, 2.2);
        float body = pow(1.0 - abs(vUv.y*2.0 - 1.0), 0.6);
        float head = smoothstep(0.86, 1.0, vUv.x) * 1.6;
        gl_FragColor = vec4(vec3(0.75, 0.92, 1.0) * (ramp + head), (ramp + head) * body * uA);
      }`
  });
  const meteor = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.05), meteorMat);
  meteor.visible = false;
  scene.add(meteor);
  const met = { active: false, t: 0, dur: 1, from: new THREE.Vector3(), dir: new THREE.Vector3(), speed: 8, cool: 3 };

  function resetMeteor() {
    met.from.set(-11 + Math.random() * 22, 3.5 + Math.random() * 6, -9 + Math.random() * 6);
    met.dir.set(0.7 + Math.random() * 0.5, -(0.25 + Math.random() * 0.4), 0.1).normalize();
    met.speed = 7 + Math.random() * 6;
    met.dur = 22 / met.speed;
    met.t = 0; met.active = true;
    meteor.visible = true;
  }

  // ── post: bloom ──
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(boxW(), boxH()), 0.55, 0.72, 0.74);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // ── döngü ──
  const clock = new THREE.Clock();
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  let heroVisible = true, raf = 0, firstFrame = false;
  const lookTarget = new THREE.Vector3();

  addEventListener('pointermove', (e) => {
    mouse.tx = (e.clientX / boxW()) * 2 - 1;
    mouse.ty = (e.clientY / boxH()) * 2 - 1;
  }, { passive: true });

  new IntersectionObserver((en) => { heroVisible = en[0].isIntersecting; }, { threshold: 0 })
    .observe(document.getElementById('hero'));

  function resize() {
    const w = boxW(), h = boxH();
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    layout();
  }
  addEventListener('resize', resize);
  // Konteyner tabanlı yeniden boyutlandırma: pencere olayı gecikse/hiç gelmese bile
  // (webview/panel değişiklikleri) canvas kutusu container'la kilitli kalır.
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(host);

  // QA: bir sonraki karede piksel örneklemesi
  let qaResolve = null;
  let tickFn = null;
  let frameCount = 0;
  window.__uzayQA.frames = () => frameCount;
  function sampleQA() {
    return new Promise((res) => { qaResolve = res; });
  }
  function runQA() {
    const gl = renderer.getContext();
    const w = renderer.domElement.width, h = renderer.domElement.height;
    let bright = 0, nonBlack = 0, warm = 0, cool = 0, maxLum = 0, total = 0;
    const tile = 48;
    const buf = new Uint8Array(tile * tile * 4);
    const probe = (x, y, tw, th) => {
      gl.readPixels(x, y, tw, th, gl.RGBA, gl.UNSIGNED_BYTE, buf);
      for (let i = 0; i < buf.length; i += 4) {
        const r = buf[i], g = buf[i + 1], b = buf[i + 2];
        const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        total++;
        if (lum > 10) nonBlack++;
        if (lum > 50) bright++;
        if (lum > maxLum) maxLum = lum;
        if (r > g + 14 && r > b + 24 && lum > 25) warm++;
        if (b > r + 14 && lum > 18) cool++;
      }
    };
    probe(Math.floor(w / 2) - tile / 2, Math.floor(h / 2) - tile / 2, tile, tile);
    for (let gx = 0; gx < 3; gx++) for (let gy = 0; gy < 3; gy++) {
      if (gx === 1 && gy === 1) continue;
      probe(Math.floor(w * (0.15 + gx * 0.35)), Math.floor(h * (0.15 + gy * 0.35)), tile, tile);
    }
    const out = {
      w, h, total, bright, nonBlack, warm, cool, maxLum,
      brightPct: +(100 * bright / total).toFixed(2),
      nonBlackPct: +(100 * nonBlack / total).toFixed(2),
      warmPct: +(100 * warm / total).toFixed(2),
      glError: gl.getError(),
      webgl2: renderer.capabilities.isWebGL2,
      calls: renderer.info.render.calls,
      tris: renderer.info.render.triangles
    };
    const res = qaResolve; qaResolve = null; res(out);
  }

  const motion = reduced ? 0.25 : 1;
  function frame() {
    raf = requestAnimationFrame(frame);
    frameCount++;
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!heroVisible || document.hidden) return;
    uTime.value += dt;

    planet.rotation.y += dt * 0.032 * motion;
    belt.rotation.y += dt * 0.014 * motion;
    moonPivot.rotation.y += dt * 0.07 * motion;
    stars.rotation.y += dt * 0.004 * motion;

    // meteor
    if (!reduced) {
      if (!met.active) {
        met.cool -= dt;
        if (met.cool <= 0) resetMeteor();
      } else {
        met.t += dt;
        meteor.position.copy(met.from).addScaledVector(met.dir, met.t * met.speed);
        meteorMat.uniforms.uA.value = Math.sin(Math.min(met.t / met.dur, 1) * Math.PI);
        // kamera billboard + eksen hizası
        meteor.quaternion.copy(camera.quaternion);
        const dc = met.dir.clone().applyQuaternion(camera.quaternion.clone().invert());
        meteor.rotateZ(Math.atan2(dc.y, dc.x));
        if (met.t >= met.dur) { met.active = false; meteor.visible = false; met.cool = 4 + Math.random() * 6; }
      }
    }

    // paralaks
    if (!reduced && matchMedia('(pointer: fine)').matches) {
      mouse.x += (mouse.tx - mouse.x) * 0.045;
      mouse.y += (mouse.ty - mouse.y) * 0.045;
      camera.position.x = CAM_BASE.x + mouse.x * 0.55;
      camera.position.y = CAM_BASE.y - mouse.y * 0.35;
    }
    lookTarget.set(planetGroup.position.x * 0.45, planetGroup.position.y * 0.4, 0);
    camera.lookAt(lookTarget);

    if (tickFn) { try { tickFn(dt); } catch (e) { console.error('[tick]', e); } }
    composer.render();

    if (!firstFrame) { firstFrame = true; window.__uzayQA.ready = true; }
    if (qaResolve) runQA();
  }
  frame();

  return {
    renderer, scene, camera, planetGroup,
    sample: sampleQA,
    setTick(fn) { tickFn = fn; },
    pause() { cancelAnimationFrame(raf); },
    resume() { raf = requestAnimationFrame(frame); }
  };
}