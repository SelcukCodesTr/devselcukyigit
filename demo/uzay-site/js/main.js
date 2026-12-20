/* KEŞİF · önyükleme: sahneyi kur, UI'ı başlat, WebGL yoksa zarif düşüş. */
import { createScene } from './scene.js';
import { createSim } from './sim-core.js';
import { initSimUI } from './sim-ui.js';
import { initUI } from './ui.js';

window.__uzayQA = { ready: false };

const canvas = document.getElementById('sahne');
let scene = null;
let sim = null;

try {
  if (!canvas) throw new Error('canvas yok');
  const probe = document.createElement('canvas');
  if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) {
    throw new Error('WebGL bağlamı açılamadı');
  }
  scene = createScene(canvas);
  window.__uzayQA.sample = scene.sample;
  sim = createSim({ scene: scene.scene, camera: scene.camera, planetGroup: scene.planetGroup, canvas });
  scene.setTick((dt) => sim.update(dt));
  initSimUI(sim);
} catch (err) {
  console.warn('[KEŞİF] WebGL sahnesi devre dışı — statik gökyüzü gösteriliyor:', err.message);
  document.body.classList.add('no-webgl');
  if (canvas) canvas.remove();
  window.__uzayQA.ready = false;
  window.__uzayQA.error = err.message;
}

initUI();
window.__uzay = { scene, sim };