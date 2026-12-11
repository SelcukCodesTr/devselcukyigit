/* ==========================================================================
   gorunurluk.js — scroll-reveal: IntersectionObserver ile .goster sınıfı
   Hareket azaltma tercihi veya otomasyon (kanıt çekimi, navigator.webdriver)
   varsa her şey anında görünür — içerik asla gizli kalmaz.
   Klasik script (file:// uyumlu); body sonunda yüklenir.
   ========================================================================== */
(function () {
  "use strict";
  var azaltilmis = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hedefler = document.querySelectorAll(".reveal");
  var bolumler = document.querySelectorAll(".hizmetler,.paketler,.nasil,.isler");
  var otomasyon = navigator.webdriver === true;

  if (azaltilmis || otomasyon || !("IntersectionObserver" in window)) {
    hedefler.forEach(function (el) { el.classList.add("goster"); });
    bolumler.forEach(function (el) { el.classList.add("goster"); });
    return;
  }

  var gozlemci = new IntersectionObserver(function (girdiler) {
    girdiler.forEach(function (girdi) {
      if (girdi.isIntersecting) {
        girdi.target.classList.add("goster");
        gozlemci.unobserve(girdi.target);
      }
    });
  }, { threshold: .15, rootMargin: "0px 0px -40px 0px" });

  hedefler.forEach(function (el) { gozlemci.observe(el); });
  bolumler.forEach(function (el) { gozlemci.observe(el); });
})();