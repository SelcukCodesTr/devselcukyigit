/* KEŞİF · simülasyon paneli bağlaması: görünüm çipleri, zaman barı, spawn paleti,
   teori anahtarları, seçim kartı (gerçek veri), olay günlüğü. */
import { VIEWS, FOOT } from './data.js';

const $ = (id) => document.getElementById(id);

export function initSimUI(sim) {
  const qa = sim.qa;
  const cur = () => VIEWS[qa.view()] || VIEWS.solar;

  function range() { return cur().speedRange; }
  function sliderFromSpeed(s) {
    const [mn, mx] = range();
    return 100 * Math.log(s / mn) / Math.log(mx / mn);
  }
  function speedFromSlider(v) {
    const [mn, mx] = range();
    return mn * Math.pow(mx / mn, v / 100);
  }
  function fmtSpeed(s) {
    return s >= 10 ? s.toFixed(0) : s >= 1 ? s.toFixed(1) : s.toFixed(2);
  }
  function refreshTime() {
    const sp = $('simSpeed');
    sp.value = sliderFromSpeed(qa.speed());
    $('simUnit').textContent = `${fmtSpeed(qa.speed())} ${cur().unit}/s`;
    $('simPause').textContent = qa.paused() ? '▶' : '⏸';
    $('simCount').textContent = qa.count() + ' cisim';
  }

  // görünüm çipleri
  document.querySelectorAll('.sim-views .chip').forEach((c) => {
    c.addEventListener('click', () => {
      document.querySelectorAll('.sim-views .chip').forEach((x) => x.classList.remove('on'));
      c.classList.add('on');
      sim.setView(c.dataset.view);
      refreshTime();
    });
  });

  // zaman
  $('simSpeed').addEventListener('input', (e) => {
    qa.setSpeed(speedFromSlider(+e.target.value));
    $('simUnit').textContent = `${fmtSpeed(qa.speed())} ${cur().unit}/s`;
  });
  $('simPause').addEventListener('click', () => { qa.setPaused(!qa.paused()); refreshTime(); });

  // spawn paleti + teori
  document.querySelectorAll('.sim-spawns .chip').forEach((c) => {
    c.addEventListener('click', () => qa.spawn(c.dataset.spawn));
  });
  $('simDM').addEventListener('change', (e) => qa.setDM(e.target.checked));
  $('simTrails').addEventListener('change', (e) => qa.setTrails(e.target.checked));

  // seçim kartı
  qa.onSel((b) => {
    const card = $('simCard');
    if (!b) { card.hidden = true; return; }
    card.hidden = false;
    $('simSelName').textContent = b.name;
    const tag = $('simSelTag');
    const theory = b.def.theory ? 'TEORİ' : (b.type === 'bh' || b.type === 'ns') ? 'GERÇEK' : b.type === 'wormhole' ? 'TEORİ' : '';
    tag.textContent = theory || (b.type === 'star' ? 'YILDIZ' : b.type.toUpperCase());
    tag.className = 'sim-tag' + (theory === 'TEORİ' ? ' sim-tag-theory' : '');
    const d = b.def;
    const rows = [];
    if (d.mass > 0) rows.push(['Kütle', fmtMass(d.mass)]);
    if (d.km) rows.push(['Yarıçap', d.km.toLocaleString('tr-TR') + ' km']);
    if (d.a) rows.push(['Yarı-büyük eksen', d.a + ' AU']);
    if (d.temp && d.temp !== '—') rows.push(['Sıcaklık', d.temp]);
    $('simSelData').innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    $('simSelNote').textContent = d.note || '';
    $('simExplode').hidden = !(b.type === 'star' && d.mass > 8);
  });
  $('simExplode').addEventListener('click', () => { qa.explode(); refreshTime(); });

  // olay günlüğü
  qa.onEvent((t) => {
    const log = $('simLog');
    const li = document.createElement('li');
    li.textContent = t;
    log.prepend(li);
    while (log.children.length > 7) log.lastChild.remove();
  });

  // kapat
  $('simClose').addEventListener('click', () => sim.toggle(false));

  // ana düğme
  const btn = $('btnSandbox');
  btn.addEventListener('click', () => {
    const on = sim.toggle();
    btn.classList.toggle('on', on);
    btn.setAttribute('aria-pressed', String(on));
    if (on) refreshTime();
  });
  qa.onTime(refreshTime);

  $('simFoot').textContent = FOOT;
  refreshTime();
}

function fmtMass(m) {
  if (m >= 1) return m.toPrecision(3) + ' M☉';
  if (m >= 1e-3) return (m / 1e-3).toPrecision(2) + ' × 10⁻³ M☉';
  const e = Math.floor(Math.log10(m));
  const man = m / Math.pow(10, e);
  return man.toPrecision(2) + ' × 10' + sup(e) + ' M☉';
}
function sup(n) {
  const map = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  return String(n).split('').map((c) => map[c] || c).join('');
}