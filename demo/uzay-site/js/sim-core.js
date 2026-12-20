/* KEŞİF · simülasyon çekirdeği — N-body (AU, M☉, yıl; G=4π² → Kepler III tam).
   Leapfrog KDK + adaptif adım, çarpışma/birleş, kara delik yutma, süpernova,
   solucuk, izler, etiketler, takip kamerası, zaman kontrolü. */
import * as THREE from 'three';
import { VIEWS, SPAWNS, G } from './data.js';
import { createGalaxy } from './sim-galaxy.js';

const NOISE = /* glsl */`
float hash(vec3 p){ p = fract(p*0.3183099 + .1); p *= 17.0;
  return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(hash(i+vec3(0,0,0)), hash(i+vec3(1,0,0)), f.x),
                 mix(hash(i+vec3(0,1,0)), hash(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i+vec3(0,0,1)), hash(i+vec3(1,0,1)), f.x),
                 mix(hash(i+vec3(0,1,1)), hash(i+vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p){ float v = 0.0; float a = 0.5;
  for(int i = 0; i < 4; i++){ v += a*vnoise(p); p *= 2.03; a *= 0.5; } return v; }`;

function planetMaterial(a, b, freq, amp) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uA: { value: new THREE.Color(a) }, uB: { value: new THREE.Color(b) },
      uFreq: { value: freq }, uAmp: { value: amp },
      uSeed: { value: Math.random() * 40 }, uLight: { value: new THREE.Vector3(1, 0, 0) }
    },
    vertexShader: /* glsl */`
      varying vec3 vPos; varying vec3 vN; varying vec3 vWp;
      void main(){ vPos = position; vN = normalize(mat3(modelMatrix)*normal);
        vec4 wp = modelMatrix*vec4(position,1.0); vWp = wp.xyz;
        gl_Position = projectionMatrix*viewMatrix*wp; }`,
    fragmentShader: NOISE + /* glsl */`
      uniform vec3 uA, uB, uLight; uniform float uFreq, uAmp, uSeed;
      varying vec3 vPos; varying vec3 vN; varying vec3 vWp;
      void main(){
        vec3 n = normalize(vN); vec3 p = normalize(vPos);
        float w = fbm(p*uFreq + uSeed);
        float band = sin(p.y*uFreq*0.9 + w*uAmp*2.2);
        vec3 col = mix(uA, uB, band*0.5 + 0.5);
        col *= 0.82 + 0.36*fbm(p*7.0 + uSeed*1.7);
        float ndl = dot(n, normalize(uLight));
        float day = smoothstep(-0.2, 0.32, ndl);
        vec3 night = vec3(0.015, 0.025, 0.06) + col*0.07;
        col = mix(night, col*(0.25 + max(ndl, 0.0)), day);
        vec3 vd = normalize(cameraPosition - vWp);
        col += vec3(0.3, 0.6, 0.85) * pow(1.0 - max(dot(n, vd), 0.0), 3.0) * 0.18;
        gl_FragColor = vec4(col, 1.0);
      }`
  });
}

function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(255,236,200,1)');
  grd.addColorStop(0.35, 'rgba(255,180,90,0.4)');
  grd.addColorStop(1, 'rgba(255,140,40,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}
const GLOW_TEX = () => glowTexture();

const FREQ = { rock: 5, gas: 9, ice: 3 };
const UNIT_YR = { 'yıl': 1, 'gün': 1 / 365.25, 'milyon yıl': 1e6 };

export function createSim({ scene, camera, canvas, planetGroup }) {
  const group = new THREE.Group();
  group.visible = false;
  scene.add(group);

  let viewId = null, view = null, bodies = [], galaxy = null;
  let on = false, paused = false, speed = 1, simYears = 0;
  let selected = null, mode = 'merge';
  let trailsOn = true;
  let fireCount = 0;
  let onSel = () => {}, onEvent = () => {}, onTime = () => {};
  const portals = [];

  const labelHost = document.createElement('div');
  labelHost.className = 'sim-labels';
  canvas.parentElement.appendChild(labelHost);

  // ── gövde kurma ──
  function makeVisual(def) {
    let mesh, glow = null, ring = null, disk = null;
    if (def.type === 'bh') {
      mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24),
        new THREE.MeshBasicMaterial({ color: 0x000000 }));
      disk = new THREE.Mesh(new THREE.RingGeometry(1.4, 2.6, 64),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.55, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
      mesh.add(disk);
      glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX(), color: 0xffb45a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.8 }));
      glow.scale.setScalar(4);
    } else if (def.type === 'star') {
      mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28),
        new THREE.MeshBasicMaterial({ color: def.colA }));
      glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
      glow.scale.setScalar(6);
    } else if (def.type === 'ns') {
      mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 18),
        new THREE.MeshBasicMaterial({ color: def.colA }));
      glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX(), color: 0x9fdcff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
      glow.scale.setScalar(2.5);
    } else if (def.type === 'wormhole') {
      mesh = new THREE.Mesh(new THREE.TorusGeometry(1, 0.28, 16, 48),
        new THREE.MeshBasicMaterial({ color: def.colA, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
      glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX(), color: 0x8f6bff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
      glow.scale.setScalar(3);
    } else {
      const f = FREQ[def.type] || 5;
      mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), planetMaterial(def.colA, def.colB, f, def.type === 'gas' ? 0.7 : 1.2));
    }
    if (def.ring) {
      ring = new THREE.Mesh(new THREE.RingGeometry(1.5, 2.4, 64),
        new THREE.MeshBasicMaterial({ color: 0xd8c49a, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false }));
      ring.rotation.x = -Math.PI / 2.4;
      mesh.add(ring);
    }
    return { mesh, glow, ring, disk };
  }

  function addBody(def, pos, vel, pinned) {
    const v = makeVisual(def);
    v.mesh.scale.setScalar(def.visR);
    v.mesh.position.copy(pos);
    if (v.glow) { v.glow.position.copy(pos); group.add(v.glow); }
    group.add(v.mesh);
    const trailGeo = new THREE.BufferGeometry();
    trailGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(160 * 3), 3));
    const trailLine = new THREE.Line(trailGeo, new THREE.LineBasicMaterial({ color: def.colA ?? 0x67e8f9, transparent: true, opacity: 0.45 }));
    trailLine.frustumCulled = false;
    group.add(trailLine);
    const label = document.createElement('button');
    label.className = 'sim-label';
    label.type = 'button';
    label.textContent = def.name;
    labelHost.appendChild(label);
    const b = {
      def, name: def.name, type: def.type, mass: def.mass, visR: def.visR,
      pos: pos.clone(), vel: vel.clone(), pinned: !!pinned,
      mesh: v.mesh, glow: v.glow, ring: v.ring, disk: v.disk,
      trail: [], trailLine, label, wc: {}, pulse: 0, alive: true
    };
    label.addEventListener('click', () => select(b));
    bodies.push(b);
    return b;
  }

  function removeBody(b) {
    if (!b.alive) return;
    b.alive = false;
    group.remove(b.mesh, b.trailLine);
    if (b.glow) group.remove(b.glow);
    b.label.remove();
    b.mesh.geometry.dispose(); b.mesh.material.dispose();
    b.trailLine.geometry.dispose(); b.trailLine.material.dispose();
    bodies = bodies.filter((x) => x !== b);
    if (selected === b) select(null);
  }

  function lightSource() {
    return bodies.find((b) => b.type === 'star') || null;
  }

  // ── görünüm kur ──
  function setView(id) {
    bodies.slice().forEach(removeBody);
    portals.length = 0;
    if (galaxy) { galaxy.dispose(); galaxy = null; }
    viewId = id; view = VIEWS[id];
    speed = view.speed0; paused = false; simYears = 0;
    onTime();
    if (view.galaxy) {
      galaxy = createGalaxy(group, view.galaxy);
      // merkez süperkütleli kara delik: N-body için sabit çekirdek
      addBody({ name: 'Sagittarius A*', type: 'bh', mass: view.galaxy.coreBH, visR: 0.9, colA: 0x000000, colB: 0xfbbf24, temp: '—', km: 0, note: 'Samanyolu’nun süperkütleli kara deliği; ≈4,1 milyon M☉.' }, new THREE.Vector3(0, 0, 0), new THREE.Vector3(), true);
    } else {
      const stars = view.bodies.filter((b) => b.type === 'star');
      const mStar = stars.reduce((s, x) => s + x.mass, 0);
      view.bodies.forEach((def, i) => {
        if (def.a === 0) {
          addBody(def, new THREE.Vector3(0, 0, 0), new THREE.Vector3(), true);
        } else {
          const th = i * 2.39996;
          const pos = new THREE.Vector3(Math.cos(th) * def.a, Math.sin(th) * def.a, 0);
          let vel;
          if (def.type === 'comet') {
            const e = 0.72, ra = def.a * (1 + e);
            const v = Math.sqrt(G * mStar * (2 / ra - 1 / def.a));
            vel = new THREE.Vector3(-Math.sin(th) * v, Math.cos(th) * v, 0).multiplyScalar(ra / def.a * 0 + 1);
            pos.multiplyScalar(ra / def.a);
          } else {
            const v = Math.sqrt((G * mStar) / def.a);
            vel = new THREE.Vector3(-Math.sin(th) * v, Math.cos(th) * v, 0);
          }
          addBody(def, pos, vel, false);
        }
      });
    }
    camDist = view.camZ; camTarget.set(0, 0, 0);
    select(null);
    onEvent(`Görünüm: ${view.label}`);
  }

  // ── fizik ──
  function accelAt(x, y, z, self, eps2) {
    const ax = { x: 0, y: 0, z: 0 };
    for (const o of bodies) {
      if (o === self || !o.alive || o.type === 'wormhole') continue;
      const dx = o.pos.x - x, dy = o.pos.y - y, dz = o.pos.z - z;
      const d2 = dx * dx + dy * dy + dz * dz + eps2;
      const f = (G * o.mass) / (d2 * Math.sqrt(d2));
      ax.x += dx * f; ax.y += dy * f; ax.z += dz * f;
    }
    return ax;
  }

  function burst(pos, color, n = 46, spd = 2.2) {
    const g = new THREE.BufferGeometry();
    const p = new Float32Array(n * 3), v = new Float32Array(n * 3);
    const sc = view ? view.camZ / 40 : 1;
    for (let i = 0; i < n; i++) {
      p.set([pos.x, pos.y, pos.z], i * 3);
      const a = Math.random() * Math.PI * 2, b = Math.random() * Math.PI - Math.PI / 2;
      const s = (0.6 + Math.random()) * spd * sc;
      v.set([Math.cos(a) * Math.cos(b) * s, Math.sin(a) * Math.cos(b) * s, Math.sin(b) * s], i * 3);
    }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const m = new THREE.PointsMaterial({ color, size: 0.12 * sc + 0.02, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false });
    const pts = new THREE.Points(g, m);
    group.add(pts);
    bursts.push({ pts, v, life: 0.8 });
  }
  let bursts = [];

  function minPeriod() {
    let mp = Infinity;
    const st = lightSource();
    for (const b of bodies) {
      if (b === st || !b.alive) continue;
      const r = Math.max(b.pos.length(), 1e-6);
      const M = (st ? st.mass : 1) + b.mass;
      const p = 2 * Math.PI * Math.sqrt((r * r * r) / (G * M));
      if (p < mp) mp = p;
    }
    return mp === Infinity ? 1 : mp;
  }

  function step(h, eps2) {
    for (const b of bodies) {
      if (b.pinned || !b.alive || b.type === 'wormhole') continue;
      const a1 = accelAt(b.pos.x, b.pos.y, b.pos.z, b, eps2);
      b.vel.x += a1.x * h / 2; b.vel.y += a1.y * h / 2; b.vel.z += a1.z * h / 2;
    }
    for (const b of bodies) {
      if (b.pinned || !b.alive || b.type === 'wormhole') continue;
      b.pos.x += b.vel.x * h; b.pos.y += b.vel.y * h; b.pos.z += b.vel.z * h;
    }
    for (const b of bodies) {
      if (b.pinned || !b.alive || b.type === 'wormhole') continue;
      const a2 = accelAt(b.pos.x, b.pos.y, b.pos.z, b, eps2);
      b.vel.x += a2.x * h / 2; b.vel.y += a2.y * h / 2; b.vel.z += a2.z * h / 2;
    }
  }

  function collisions() {
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i], b = bodies[j];
        if (!a.alive || !b.alive || a.type === 'wormhole' || b.type === 'wormhole') continue;
        const d = a.pos.distanceTo(b.pos);
        // çarpışma eşiği GÖRSEL yarıçapın değil, fiziksel hissin kuralı:
        // min(visR)*0.55 — görünür ölçek logaritmik sıkıştırılmış, física değil.
        const min = Math.min(a.visR, b.visR) * 0.55;
        const reach = (a.type === 'bh' || b.type === 'bh')
          ? Math.max(min, (a.type === 'bh' ? a : b).visR * 0.8)
          : min;
        if (d >= reach) continue;
        fireCount++;
        if (a.type === 'bh' || b.type === 'bh') {
          const bh = a.type === 'bh' ? a : b;
          const other = bh === a ? b : a;
          if (other.type === 'bh') { doMerge(bh, other); continue; }
          bh.mass += other.mass;
          bh.visR = 0.12 + 0.1 * Math.log10(bh.mass + 1);
          bh.mesh.scale.setScalar(bh.visR);
          burst(other.pos, 0xffb45a);
          removeBody(other);
          onEvent(`${bh.name} bir cismi yuttu → ${bh.mass.toPrecision(3)} M☉`);
          continue;
        }
        if (mode === 'merge') { doMerge(a, b); continue; }
        const dd = Math.max(d, 1e-9); // tam üst üste durumda NaN yön vektörüne karşı
        const nx = (b.pos.x - a.pos.x) / dd, ny = (b.pos.y - a.pos.y) / dd, nz = (b.pos.z - a.pos.z) / dd;
        const push = (min - d) / 2 + 1e-4;
        if (!a.pinned) { a.pos.x -= nx * push; a.pos.y -= ny * push; a.pos.z -= nz * push; }
        if (!b.pinned) { b.pos.x += nx * push; b.pos.y += ny * push; b.pos.z += nz * push; }
        const ma = a.pinned ? 1e12 : a.mass, mb = b.pinned ? 1e12 : b.mass;
        const rv = (b.vel.x - a.vel.x) * nx + (b.vel.y - a.vel.y) * ny + (b.vel.z - a.vel.z) * nz;
        if (rv < 0) {
          const imp = (-(1 + 0.9) * rv) / (1 / ma + 1 / mb);
          if (!a.pinned) { a.vel.x -= (imp / ma) * nx; a.vel.y -= (imp / ma) * ny; a.vel.z -= (imp / ma) * nz; }
          if (!b.pinned) { b.vel.x += (imp / mb) * nx; b.vel.y += (imp / mb) * ny; b.vel.z += (imp / mb) * nz; }
        }
      }
    }
  }

  function doMerge(a, b) {
    const m = a.mass + b.mass;
    const np = new THREE.Vector3(
      (a.pos.x * a.mass + b.pos.x * b.mass) / m,
      (a.pos.y * a.mass + b.pos.y * b.mass) / m,
      (a.pos.z * a.mass + b.pos.z * b.mass) / m);
    const nv = new THREE.Vector3(
      (a.vel.x * a.mass + b.vel.x * b.mass) / m,
      (a.vel.y * a.mass + b.vel.y * b.mass) / m,
      (a.vel.z * a.mass + b.vel.z * b.mass) / m);
    const big = a.mass >= b.mass ? a : b, small = big === a ? b : a;
    const type = a.type === 'bh' || b.type === 'bh' ? 'bh' : big.type;
    const def = { ...big.def, name: big.name, type, mass: m, visR: Math.cbrt(a.visR ** 3 + b.visR ** 3), colA: big.def.colA, colB: big.def.colB };
    const at = np.clone();
    removeBody(a); removeBody(b);
    const nb = addBody(def, at, nv, big.pinned);
    nb.pulse = 1;
    burst(at, big.def.colA ?? 0x67e8f9);
    onEvent(`Birleşme: ${nb.name} → ${m.toPrecision(3)} M☉`);
    return nb;
  }

  function wormholes(dt) {
    if (portals.length < 2) return;
    for (const b of bodies) {
      if (b.pinned || b.type === 'wormhole' || !b.alive) continue;
      for (let k = 0; k < portals.length; k++) {
        const p = portals[k];
        const cd = b.wc[p.name] || -9;
        if (simYears - cd < 0.6) continue;
        if (b.pos.distanceTo(p.pos) < p.visR * 1.7) {
          const other = portals[(k + 1) % portals.length];
          b.pos.copy(other.pos).addScaledVector(b.vel.clone().normalize(), other.visR * 2);
          b.wc[p.name] = simYears;
          onEvent(`${b.name} solucuktan geçti`);
        }
      }
    }
  }

  // ── kamera + etiketler ──
  let camDist = 40;
  const camTarget = new THREE.Vector3();
  const proj = new THREE.Vector3();

  function cameraTick(dt) {
    if (selected && selected.alive) camTarget.lerp(selected.pos, 0.08);
    else camTarget.lerp(new THREE.Vector3(0, 0, 0), 0.05);
    camera.position.lerp(new THREE.Vector3(camTarget.x, camTarget.y, camDist), 0.08);
    camera.lookAt(camTarget);
  }

  function labelsTick() {
    const r = canvas.getBoundingClientRect();
    for (const b of bodies) {
      if (!b.alive) continue;
      proj.copy(b.pos).project(camera);
      const vis = proj.z < 1 && Math.abs(proj.x) < 1.1 && Math.abs(proj.y) < 1.1;
      b.label.style.display = vis ? 'block' : 'none';
      if (vis) {
        b.label.style.left = ((proj.x + 1) / 2 * r.width) + 'px';
        b.label.style.top = ((1 - proj.y) / 2 * r.height - 14) + 'px';
      }
    }
  }

  // ── ana döngü ──
  function update(dt) {
    if (!on) return;
    if (galaxy) galaxy.update(dt, paused ? 0 : speed * UNIT_YR[view.unit], mode, dmOn);
    if (!paused) {
      const dtY = dt * speed * UNIT_YR[view.unit];
      simYears += dtY;
      const eps2 = Math.pow(view.camZ * 0.001, 2);
      const mp = minPeriod();
      const maxStep = Math.max(mp / 60, 1e-6);
      const sub = Math.min(Math.max(Math.ceil(dtY / maxStep), 1), 140);
      const h = dtY / sub;
      for (let s = 0; s < sub; s++) step(h, eps2);
      collisions();
      wormholes(dtY);
    }
    const st = lightSource();
    for (const b of bodies) {
      if (!b.alive) continue;
      b.mesh.position.copy(b.pos);
      if (b.glow) b.glow.position.copy(b.pos);
      if (b.disk) b.disk.rotation.z += 0.02;
      if (b.type === 'wormhole') b.mesh.rotation.z += 0.03;
      if (b.mesh.material.uniforms && st && b !== st) {
        b.mesh.material.uniforms.uLight.value.copy(st.pos).sub(b.pos).normalize();
      }
      if (b.pulse > 0) { b.pulse = Math.max(0, b.pulse - dt * 2); b.mesh.scale.setScalar(b.visR * (1 + 0.3 * b.pulse)); }
      if (!b.pinned && b.type !== 'wormhole' && trailsOn) {
        b.trail.push(b.pos.x, b.pos.y, b.pos.z);
        if (b.trail.length > 160 * 3) b.trail.splice(0, 3);
        const attr = b.trailLine.geometry.getAttribute('position');
        attr.array.fill(0);
        for (let i = 0; i < b.trail.length; i++) attr.array[i] = b.trail[i];
        attr.needsUpdate = true;
        b.trailLine.geometry.setDrawRange(0, b.trail.length / 3);
      }
    }
    bursts = bursts.filter((bu) => {
      bu.life -= dt;
      if (bu.life <= 0) { group.remove(bu.pts); bu.pts.geometry.dispose(); bu.pts.material.dispose(); return false; }
      const arr = bu.pts.geometry.getAttribute('position').array;
      for (let i = 0; i < arr.length; i += 3) {
        arr[i] += bu.v[i] * dt; arr[i + 1] += bu.v[i + 1] * dt; arr[i + 2] += bu.v[i + 2] * dt;
        bu.v[i] *= 0.95; bu.v[i + 1] *= 0.95; bu.v[i + 2] *= 0.95;
      }
      bu.pts.geometry.getAttribute('position').needsUpdate = true;
      bu.pts.material.opacity = bu.life / 0.8;
      return true;
    });
    cameraTick(dt);
    labelsTick();
  }

  // ── seçim + etkileşim ──
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  function select(b) {
    selected = b;
    onSel(b);
  }
  let down = null;
  canvas.addEventListener('pointerdown', (e) => { if (on && e.button === 0) down = { x: e.clientX, y: e.clientY }; });
  canvas.addEventListener('pointerup', (e) => {
    if (!on || !down) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6;
    down = null;
    if (moved) return;
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(bodies.filter((b) => b.alive && b.type !== 'wormhole').map((b) => b.mesh), false);
    select(hits.length ? bodies.find((b) => b.mesh === hits[0].object) : null);
  });
  canvas.addEventListener('wheel', (e) => {
    if (!on) return;
    e.preventDefault();
    camDist = Math.min(Math.max(camDist * Math.exp(e.deltaY * 0.0012), view.camZ * 0.04), view.camZ * 4);
  }, { passive: false });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && on) toggle(false); });

  // ── API ──
  let dmOn = false;
  function spawn(kind) {
    const def = SPAWNS[kind];
    if (!def) return null;
    if (kind === 'wormhole') {
      const r = view.camZ * 0.3;
      const a1 = Math.random() * Math.PI * 2, a2 = a1 + Math.PI * (0.6 + Math.random() * 0.8);
      const p1 = addBody(def, new THREE.Vector3(Math.cos(a1) * r, Math.sin(a1) * r, 0), new THREE.Vector3(), false);
      const p2 = addBody({ ...def, name: 'Solucuk β' }, new THREE.Vector3(Math.cos(a2) * r, Math.sin(a2) * r, 0), new THREE.Vector3(), false);
      portals.length = 0; portals.push(p1, p2);
      onEvent('Solucuk çifti kuruldu (teori)');
      return [p1, p2];
    }
    const st = lightSource();
    const rad = st ? st.pos.length() + (view.camZ * 0.18) * (0.7 + Math.random() * 0.8) : view.camZ * 0.3;
    const th = Math.random() * Math.PI * 2;
    const pos = new THREE.Vector3(Math.cos(th) * rad, Math.sin(th) * rad, 0);
    let vel = new THREE.Vector3();
    if (st && def.type !== 'comet') {
      const v = Math.sqrt((G * st.mass) / rad);
      vel = new THREE.Vector3(-Math.sin(th) * v, Math.cos(th) * v, 0);
    } else if (st && def.type === 'comet') {
      const e = 0.72, ra = rad;
      const v = Math.sqrt(G * st.mass * (2 / ra - 1 / (ra / (1 + e))));
      vel = new THREE.Vector3(-Math.sin(th) * v, Math.cos(th) * v, 0);
    }
    const b = addBody({ ...def, name: def.label + ' ' + bodies.filter((x) => x.type === def.type).length }, pos, vel, false);
    onEvent(`${def.label} eklendi`);
    return b;
  }

  function explodeSelected() {
    const b = selected;
    if (!b || b.type !== 'star') return;
    if (b.mass > 8) {
      const rem = b.mass > 3 ? 'bh' : 'ns';
      const def = rem === 'bh'
        ? { name: b.name + ' kalıntısı', type: 'bh', mass: b.mass * 0.3, visR: 0.5, colA: 0x000000, colB: 0xfbbf24, temp: '—', km: 0, note: 'Süpernova kalıntısı: kara delik.' }
        : { name: b.name + ' kalıntısı', type: 'ns', mass: 1.6, visR: 0.16, colA: 0xcfe8ff, colB: 0x67e8f9, temp: '≈10⁶ K', km: 12, note: 'Süpernova kalıntısı: nötron yıldızı.' };
      const pos = b.pos.clone(), vel = b.vel.clone();
      burst(pos, 0xfff2cc, 120, 4);
      removeBody(b);
      addBody(def, pos, vel, false);
      onEvent(`SÜPERNOVA: ${b.name} patladı → ${rem === 'bh' ? 'kara delik' : 'nötron yıldızı'}`);
    } else {
      const def = { name: b.name + ' BD', type: 'ns', mass: b.mass * 0.5, visR: 0.18, colA: 0xe8f4ff, colB: 0x9fd4ff, temp: '≈30 000 K', km: 9000, note: 'Beyaz cüce kalıntısı.' };
      const pos = b.pos.clone(), vel = b.vel.clone();
      burst(pos, 0xbfe8ff, 70, 2.6);
      removeBody(b);
      addBody(def, pos, vel, false);
      onEvent(`Yıldız rüzgârı: ${b.name} beyaz cüceye dönüştü`);
    }
  }

  function toggle(force) {
    on = force !== undefined ? force : !on;
    document.body.classList.toggle('sandbox-on', on);
    planetGroup.visible = !on;
    group.visible = on;
    const panel = document.getElementById('sbPanel');
    if (panel) panel.hidden = !on;
    labelHost.style.display = on ? 'block' : 'none';
    const btn = document.getElementById('btnSandbox');
    if (btn) { btn.classList.toggle('on', on); btn.setAttribute('aria-pressed', String(on)); }
    if (on && !viewId) setView('solar');
    if (!on) { select(null); }
    onTime();
    return on;
  }

  const qa = {
    isActive: () => on,
    view: () => viewId,
    setView: (id) => setView(id),
    count: () => bodies.length,
    names: () => bodies.map((b) => b.name),
    masses: () => bodies.map((b) => +b.mass.toPrecision(4)),
    info: () => bodies.map((b) => ({ name: b.name, type: b.type, mass: +b.mass.toPrecision(4), pos: b.pos.toArray().map((v) => +v.toFixed(4)), vel: b.vel.toArray().map((v) => +v.toFixed(4)), pinned: b.pinned })),
    spawn, explode: explodeSelected,
    setMode: (m) => { mode = m; },
    setSpeed: (s) => { speed = s; onTime(); },
    setPaused: (p) => { paused = p; onTime(); },
    paused: () => paused,
    speed: () => speed,
    simYears: () => simYears,
    setDM: (v) => { dmOn = v; },
    setTrails: (v) => { trailsOn = v; bodies.forEach((b) => { b.trailLine.visible = v && !b.pinned && b.type !== 'wormhole'; }); },
    select: (name) => { const b = bodies.find((x) => x.name === name); select(b || null); return !!b; },
    fired: () => fireCount,
    collideNow: () => { collisions(); return { count: bodies.length, fired: fireCount }; },
    periodOf: (name) => {
      const b = bodies.find((x) => x.name === name);
      if (!b) return null;
      const st = lightSource();
      const r = b.pos.distanceTo(st ? st.pos : new THREE.Vector3());
      return 2 * Math.PI * Math.sqrt((r * r * r) / (G * ((st ? st.mass : 1) + b.mass)));
    },
    onSel: (fn) => { onSel = fn; },
    onEvent: (fn) => { onEvent = fn; },
    onTime: (fn) => { onTime = fn; }
  };
  window.__uzayQA.sim = qa;
  labelHost.style.display = 'none';

  return { update, toggle, qa, setView, get bodies() { return bodies; }, get view() { return view; } };
}