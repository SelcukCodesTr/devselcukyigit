/* ==========================================================================
   balonlar.js — hero balon kümesi cilası: imleç paralaksı (transform-only).
   Süzülme animasyonunun kendisi saf CSS'tir (css/hareket.css — .balon
   sınıfları). Bu dosya yalnızca kümede hafif bir imleç eğimi ekler.
   Kurallar:
   - prefers-reduced-motion: reduce  → hiçbir şey yapılmaz (balonlar sabit).
   - navigator.webdriver (otomasyon/kanıt çekimi) → etkileşim yok.
   - Sadece CSS custom property (--egim-x/--egim-y) set eder; layout yok.
   Klasik script (file:// uyumlu); body sonunda yüklenir.
   ========================================================================== */
(function () {
  "use strict";
  var azaltilmis = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var otomasyon = navigator.webdriver === true;
  var sahn = document.querySelector(".balon-sahne");
  var kume = document.querySelector(".balon-kumesi");
  if (!sahn || !kume || azaltilmis || otomasyon) return;

  var kare = null;

  function uygula(dx, dy) {
    if (kare) return;
    kare = requestAnimationFrame(function () {
      kare = null;
      kume.style.setProperty("--egim-x", (dx * 10).toFixed(2) + "px");
      kume.style.setProperty("--egim-y", (dy * 8).toFixed(2) + "px");
    });
  }

  sahn.addEventListener("pointermove", function (e) {
    var r = sahn.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;
    uygula((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5);
  });

  sahn.addEventListener("pointerleave", function () {
    if (kare) { cancelAnimationFrame(kare); kare = null; }
    kume.style.setProperty("--egim-x", "0px");
    kume.style.setProperty("--egim-y", "0px");
  });
})();