/* ==========================================================================
   kaydirma.js — üst ilerleme çubuğu + yukarı çık butonu
   Klasik script (file:// uyumlu); body sonunda yüklenir.
   ========================================================================== */
(function () {
  "use strict";
  var azaltilmis = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var cubuk = document.querySelector(".ilerleme span");
  var yukari = document.getElementById("yukari");
  if (!cubuk || !yukari) return;

  function guncelle() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    cubuk.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    yukari.classList.toggle("goster", h.scrollTop > 480);
  }

  addEventListener("scroll", guncelle, { passive: true });
  guncelle();

  yukari.addEventListener("click", function (e) {
    e.preventDefault();
    scrollTo({ top: 0, behavior: azaltilmis ? "auto" : "smooth" });
  });
})();