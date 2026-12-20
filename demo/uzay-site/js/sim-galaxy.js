/* KEŞİF · kinematik spiral galaksi — parçacıklar dönüş eğrisiyle döner (N-body değil).
   v(r) = vFlat·tanh(r/6 kly); karanlık madde anahtarı dış bölgeleri hızlandırır (teori). */
import * as THREE from 'three';

export function createGalaxy(group, cfg) {
  const N = cfg.particles;
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  const radii = new Float32Array(N);
  const ang = new Float32Array(N);
  const spread = new Float32Array(N);

  const warm = new THREE.Color(0xffd9a0);
  const cool = new THREE.Color(0x9fc8ff);
  const hii = new THREE.Color(0xff8fb4);
  const tmp = new THREE.Color();

  for (let i = 0; i < N; i++) {
    const t = i / N;
    const r = cfg.radius * Math.pow(t, 0.75) + 0.6;
    const arm = i % cfg.arms;
    const wind = r * 0.20; // logaritmik sarım hissi
    const jitter = (Math.random() + Math.random() + Math.random() - 1.5) * (0.5 + r * 0.02);
    const a = arm * (Math.PI * 2 / cfg.arms) + wind + jitter * 0.25;
    radii[i] = r;
    ang[i] = a;
    spread[i] = (Math.random() - 0.5) * (0.5 + r * 0.04);
    pos[i * 3] = Math.cos(a) * r + spread[i];
    pos[i * 3 + 1] = Math.sin(a) * r + spread[i];
    pos[i * 3 + 2] = (Math.random() - 0.5) * 0.8;
    tmp.copy(warm).lerp(cool, Math.min(r / cfg.radius, 1));
    if (Math.random() < 0.04) tmp.copy(hii);
    col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const dot = (() => {
    const c2 = document.createElement('canvas'); c2.width = c2.height = 64;
    const g3 = c2.getContext('2d');
    const gr = g3.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(0.4, 'rgba(255,255,255,0.6)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g3.fillStyle = gr; g3.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c2);
  })();
  const mat = new THREE.PointsMaterial({
    size: 0.7, map: dot, vertexColors: true, transparent: true, opacity: 0.95,
    blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true
  });
  const pts = new THREE.Points(geo, mat);
  group.add(pts);

  // çekirdek parıltısı + Güneş işareti
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g2 = c.getContext('2d');
  const grd = g2.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(255,240,210,0.95)');
  grd.addColorStop(0.4, 'rgba(255,190,120,0.35)');
  grd.addColorStop(1, 'rgba(255,150,60,0)');
  g2.fillStyle = grd; g2.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  core.scale.setScalar(14);
  group.add(core);

  const sunGeo = new THREE.SphereGeometry(0.5, 12, 10);
  const sunMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9 });
  const sunMark = new THREE.Mesh(sunGeo, sunMat);
  group.add(sunMark);
  const sunAng = 1.2;
  sunMark.position.set(Math.cos(sunAng) * cfg.sunR, Math.sin(sunAng) * cfg.sunR, 0.4);

  function update(dt, yearsPerSec, mode, dm) {
    const dMyr = (dt * yearsPerSec) / 1e6; // yıl → milyon yıl
    if (dMyr === 0) return;
    const arr = geo.getAttribute('position').array;
    for (let i = 0; i < N; i++) {
      const r = radii[i];
      let v = cfg.vFlat * Math.tanh(r / 6);
      if (dm && r > 15) v *= 1.3; // teori: halo kütlesi dış bölgeleri hızlandırır
      ang[i] += (v / r) * dMyr;
      arr[i * 3] = Math.cos(ang[i]) * r + spread[i];
      arr[i * 3 + 1] = Math.sin(ang[i]) * r + spread[i];
    }
    geo.getAttribute('position').needsUpdate = true;
  }

  function dispose() {
    group.remove(pts, core, sunMark);
    geo.dispose(); mat.dispose(); tex.dispose(); dot.dispose();
    sunGeo.dispose(); sunMat.dispose();
  }

  return { update, dispose };
}