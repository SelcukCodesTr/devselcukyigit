/* ==========================================================================
   akordiyon.js — SSS akordiyonu (erişilebilir)
   Desen: <button aria-expanded aria-controls> + <div role="region">.
   Klavye: button yerleşik olarak Enter/Space ile çalışır; ayrıca
   ↑/↓/Home/End ile kalemler arası gezinme desteklenir.
   Animasyon: govde `hidden` yerine .akordiyon-kalem-acik sinifi +
   grid-template-rows 0fr->1fr gecisi (CSS hareket.css); JS kapanista
   transition bitince `hidden` geri koyar.
   Klasik script (file:// uyumlu); body sonunda yüklenir.
   ========================================================================== */
(function () {
  "use strict";
  var azaltilmis = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var GECIS_MS = azaltilmis ? 0 : 380;

  var kalemler = Array.prototype.slice.call(
    document.querySelectorAll(".akordiyon-kalem")
  );
  if (!kalemler.length) return;

  function govde(kalem) {
    return kalem.querySelector(".akordiyon-govde");
  }
  function baslik(kalem) {
    return kalem.querySelector(".akordiyon-baslik");
  }

  function ac(kalem) {
    var b = baslik(kalem), g = govde(kalem);
    if (!b || !g) return;
    b.setAttribute("aria-expanded", "true");
    g.hidden = false;
    if (GECIS_MS === 0) {
      kalem.classList.add("akordiyon-kalem-acik");
      return;
    }
    /* reflow: hidden kaldirildi, simdi sinif gecisini tetikler */
    void g.offsetHeight;
    kalem.classList.add("akordiyon-kalem-acik");
  }

  function kapat(kalem) {
    var b = baslik(kalem), g = govde(kalem);
    if (!b || !g) return;
    b.setAttribute("aria-expanded", "false");
    kalem.classList.remove("akordiyon-kalem-acik");
    if (GECIS_MS === 0) { g.hidden = true; return; }
    setTimeout(function () {
      /* kullanici arasida yeniden actiysa dokunma */
      if (!kalem.classList.contains("akordiyon-kalem-acik")) g.hidden = true;
    }, GECIS_MS);
  }

  function acikMi(kalem) {
    var b = baslik(kalem);
    return b && b.getAttribute("aria-expanded") === "true";
  }

  kalemler.forEach(function (kalem, i) {
    var b = baslik(kalem);
    if (!b) return;

    b.addEventListener("click", function () {
      if (acikMi(kalem)) kapat(kalem); else ac(kalem);
    });

    /* ok tuşları ile kalemler arası gezinme (WAI-ARIA accordion deseni) */
    b.addEventListener("keydown", function (e) {
      var hedef = null;
      if (e.key === "ArrowDown") hedef = kalemler[(i + 1) % kalemler.length];
      else if (e.key === "ArrowUp") hedef = kalemler[(i - 1 + kalemler.length) % kalemler.length];
      else if (e.key === "Home") hedef = kalemler[0];
      else if (e.key === "End") hedef = kalemler[kalemler.length - 1];
      if (!hedef) return;
      e.preventDefault();
      var hb = baslik(hedef);
      if (hb) hb.focus();
    });
  });
})();