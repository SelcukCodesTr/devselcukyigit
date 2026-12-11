/* Ana betik: config.js'teki SITE verisini sayfalara basar. */
(function () {
  "use strict";

  // --- İsim ve slogan ---
  document.querySelectorAll("#hero-name, #footer-name, .footer-name")
    .forEach(el => el.textContent = SITE.name);
  // Logo: HTML'de sabit "Selçuk." animasyonlu logo olarak tanımlı.

  const tagline = document.getElementById("hero-tagline");
  if (tagline) tagline.textContent = SITE.tagline;

  // --- Yıl ---
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // --- WhatsApp ---
  const wa = document.getElementById("wa-float");
  const waUrl = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Merhaba, siteniz üzerinden ulaşıyorum.")}`;
  if (wa) {
    if (wa.tagName === "A") wa.href = waUrl;
    wa.addEventListener("click", e => {
      e.preventDefault();
      window.open(waUrl, "_blank", "noopener");
      window.trackEvent("whatsapp_click");
    });
  }

  // --- Sosyal medya ---
  const socialIcons = {
    linkedin: '<svg viewBox="0 0 24 24"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85 0 3.2-.01 3.58-.07 4.85-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07-3.2 0-3.58-.01-4.85-.07-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12c0-3.2.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zm0 10.15A4 4 0 1 1 16 12a4 4 0 0 1-4 4zm6.4-11.85a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44z"/></svg>',
    github: '<svg viewBox="0 0 24 24"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3z"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93zm-1.29 19.5h2.04L6.49 3.24H4.3z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12z"/></svg>'
  };
  const socialsEl = document.getElementById("socials");
  if (socialsEl) {
    socialsEl.innerHTML = Object.entries(SITE.socials)
      .filter(([, url]) => url && !url.includes("kullaniciadi") && !url.includes("kanaladi"))
      .map(([k, url]) => `<a href="${url}" target="_blank" rel="noopener" aria-label="${k}">${socialIcons[k] || ""}</a>`)
      .join("");
  }

  // --- Nav: müsait rozeti + sosyal ikonlar ---
  const isEn = location.pathname.includes("/en/");
  const logoEl = document.querySelector(".logo");
  const navLinksEl = document.querySelector(".nav-links");
  if (logoEl && !document.querySelector(".avail-badge")) {
    const badge = document.createElement("span");
    badge.className = "avail-badge";
    badge.innerHTML = `<span class="avail-dot"></span>${isEn ? "Available" : "Müsait"}`;
    logoEl.after(badge);
  }
  if (navLinksEl && !document.querySelector(".nav-social")) {
    const activeSocials = Object.entries(SITE.socials)
      .filter(([, url]) => url && !url.includes("kullaniciadi") && !url.includes("kanaladi"))
      .slice(0, 3);
    if (activeSocials.length) {
      const wrap = document.createElement("div");
      wrap.className = "nav-social";
      wrap.innerHTML = activeSocials
        .map(([k, url]) => `<a href="${url}" target="_blank" rel="noopener" aria-label="${k}">${socialIcons[k] || ""}</a>`)
        .join("");
      navLinksEl.before(wrap);
    }
  }

  // --- İstatistikler ---
  const statsEl = document.getElementById("stats");
  if (statsEl) {
    statsEl.innerHTML = SITE.stats.map(s =>
      `<div class="stat"><b>${s.value}</b><span>${s.label}</span></div>`).join("");
  }

  // --- Hizmetler ---
  const servicesEl = document.getElementById("services");
  if (servicesEl) {
    servicesEl.innerHTML = SITE.services.map(s => {
      const price = s.price ? `<div style="color:var(--accent);font-weight:700;margin:-4px 0 8px;font-size:.95rem">${s.price}</div>` : "";
      const cta = s.cta ? `<a class="btn btn-primary" style="margin-top:12px;display:inline-block;padding:8px 18px;font-size:.85rem" href="https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(s.cta)}" target="_blank" rel="noopener">Teklif Al</a>` : "";
      return `<div class="card"><div class="icon">${s.icon}</div><h3>${s.title}</h3>${price}<p>${s.desc}</p>${cta}</div>`;
    }).join("");
  }

  // --- Projeler ---
  const ui = Object.assign({
    details: "Detay →",
    gallery: "📷 Görüntüleri Gör",
    viewProject: "Projeyi Gör",
    noImage: "Görsel eklenmedi",
    ytEmpty: "YouTube video ID'lerinizi js/config.js dosyasına ekleyin."
  }, SITE.ui || {});

  function projectCard(p) {
    const img = p.image
      ? `<img src="${p.image}" alt="${p.title}">`
      : `<span>${ui.noImage}</span>`;
    const link = p.link ? `<a class="btn btn-outline" style="margin-top:16px;display:inline-block;padding:8px 18px;font-size:.85rem" href="${p.link}" target="_blank" rel="noopener">${ui.viewProject}</a>` : "";
    const detail = `<a class="btn btn-outline" style="margin-top:16px;display:inline-block;padding:8px 18px;font-size:.85rem" href="proje.html?p=${p.slug || encodeURIComponent(p.title)}">${ui.details}</a>`;
    const totalImgs = p.tabs ? p.tabs.reduce((n, t) => n + (t.images ? t.images.length : 0), 0) : 0;
    const galleryBtn = p.tabs
      ? `<button class="btn btn-outline gallery-btn" data-gallery="${totalImgs}">${ui.gallery} (${totalImgs})</button>`
      : "";
    const noteHtml = p.note
      ? `<p style="color:var(--muted);font-size:.82rem;margin:10px 0 0;line-height:1.5">${p.note}</p>`
      : "";
    return `<div class="card project-card" data-slug="${p.slug || encodeURIComponent(p.title)}" data-project-tabs='${p.tabs ? JSON.stringify(p.tabs).replace(/'/g, "&#39;") : ""}'>
      <div class="project-img">${img}</div>
      <div class="project-body"><h3>${p.title}</h3>${p.period ? `<div style="color:var(--accent);font-size:.8rem;margin:-6px 0 8px;font-weight:600">${p.period}</div>` : ""}<p>${p.desc}</p>
      <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>${link}${detail}${galleryBtn}${noteHtml}</div></div>`;
  }

  const featuredEl = document.getElementById("featured-projects");
  if (featuredEl) {
    featuredEl.innerHTML = SITE.projects.filter(p => p.featured).map(projectCard).join("");
  }
  const allEl = document.getElementById("all-projects");
  if (allEl) {
    allEl.innerHTML = SITE.projects.map(projectCard).join("");
  }

  // --- Proje kartına tıklayınca detaya git ---
  document.addEventListener("click", e => {
    const card = e.target.closest(".project-card");
    if (!card || e.target.closest("a,button")) return;
    if (card.dataset.slug) location.href = "proje.html?p=" + card.dataset.slug;
  });

  // --- Sekmeli görsel galerisi (lightbox) ---
  (function initLightbox() {
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML = `
      <div class="lb-box">
        <div class="lb-head"><h3 id="lb-title"></h3><button class="lb-close" aria-label="Kapat">✕</button></div>
        <div class="lb-tabs" id="lb-tabs"></div>
        <div class="lb-stage">
          <button class="lb-nav lb-prev" aria-label="Önceki">‹</button>
          <img id="lb-img" alt="">
          <button class="lb-nav lb-next" aria-label="Sonraki">›</button>
        </div>
        <div class="lb-counter" id="lb-counter"></div>
      </div>`;
    document.body.appendChild(lb);

    const titleEl = lb.querySelector("#lb-title");
    const tabsEl = lb.querySelector("#lb-tabs");
    const imgEl = lb.querySelector("#lb-img");
    const counterEl = lb.querySelector("#lb-counter");
    let tabs = [], tabIdx = 0, imgIdx = 0;

    function show() {
      const images = tabs[tabIdx].images;
      imgEl.src = images[imgIdx];
      counterEl.textContent = `${imgIdx + 1} / ${images.length}`;
      tabsEl.querySelectorAll(".lb-tab").forEach((t, i) => t.classList.toggle("active", i === tabIdx));
    }
    function open(card) {
      const raw = card.getAttribute("data-project-tabs");
      if (!raw) return;
      tabs = JSON.parse(raw.replace(/&#39;/g, "'"));
      // Video veya görselsiz sekmeler lightbox'a alınmaz (sadece görsel galerisi)
      tabs = tabs.filter(t => t.images && t.images.length);
      if (!tabs.length) return;
      titleEl.textContent = card.querySelector("h3").textContent;
      tabIdx = 0; imgIdx = 0;
      tabsEl.innerHTML = tabs.map((t, i) =>
        `<button class="lb-tab" data-i="${i}">${t.label} (${t.images.length})</button>`).join("");
      tabsEl.querySelectorAll(".lb-tab").forEach(t =>
        t.addEventListener("click", () => { tabIdx = +t.dataset.i; imgIdx = 0; show(); }));
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
      show();
    }
    function close() {
      lb.classList.remove("open");
      document.body.style.overflow = "";
    }
    function step(d) {
      const n = tabs[tabIdx].images.length;
      imgIdx = (imgIdx + d + n) % n;
      show();
    }

    document.addEventListener("click", e => {
      const btn = e.target.closest(".gallery-btn");
      if (btn) { open(btn.closest(".project-card")); return; }
      if (e.target === lb || e.target.closest(".lb-close")) close();
      if (e.target.closest(".lb-prev")) step(-1);
      if (e.target.closest(".lb-next")) step(1);
    });
    document.addEventListener("keydown", e => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  })();

  // --- SSS ---
  if (SITE.faq && SITE.faq.length) {
    const sec = document.getElementById("faq-section");
    const el = document.getElementById("faq-list");
    if (sec && el) {
      el.innerHTML = SITE.faq.map(f =>
        `<details class="faq-item"><summary>${f.q}</summary><div class="faq-a">${f.a}</div></details>`).join("");
      sec.style.display = "";
    }
  }

  // --- Referanslar ---
  if (SITE.testimonials && SITE.testimonials.length) {
    const sec = document.getElementById("testimonials-section");
    const el = document.getElementById("testimonials");
    if (sec && el) {
      el.innerHTML = SITE.testimonials.map(t =>
        `<div class="card testimonial"><p>${t.quote}</p>
         <div class="t-author"><b>${t.author}</b><span>${t.role || ""}</span></div></div>`).join("");
      sec.style.display = "";
    }
  }

  // --- YouTube ---
  const ytEl = document.getElementById("yt-videos");
  // Liste artık GitHub Action ile otomatik güncelleniyor (en çok izlenenler +
  // yeniler). RSS'ten tarayıcıda çekme denemesi kaldırıldı (CORS + heuristik).
  // Oyun/kişisel videolar (gameIds) bot tarafından videoIds'e ALINMAZ;
  // bunlar "Oyun Geliştirme" bölümünde (#game-videos) gösterilir.
  if (ytEl) ytEl.innerHTML = manualVideos();
  const gameEl = document.getElementById("game-videos");
  if (gameEl) {
    gameEl.innerHTML = manualGameVideos();
    // Oyun içeriği yoksa bölümü gizle (boş grid görünmesin)
    if (gameEl.innerHTML.trim()) document.getElementById("games-section").style.display = "";
  }
  // YouTube "lite embed": önce kapak görseli gösterilir, tıklayınca
  // iframe yüklenir. Embed hatası (153 vb.) sayfayı hiç etkilemez;
  // köşedeki ↗ simgesi videoyu YouTube'da açar.
  function ytIframe(id) {
    return `<div class="yt-item" data-yt="${id}">
      <a class="yt-thumb" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">
        <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="YouTube videosu" loading="lazy">
        <span class="yt-play" aria-hidden="true">▶</span>
        <span class="yt-ext" title="YouTube'da aç" onclick="event.preventDefault();event.stopPropagation();window.open(this.dataset.href,'_blank')" data-href="https://www.youtube.com/watch?v=${id}">↗</span>
      </a>
    </div>`;
  }
  function ytEmbed(id) {
    return `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&autoplay=1" title="YouTube video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  }
  function ytClickHandler(el) {
    if (!el) return;
    el.addEventListener("click", e => {
      const item = e.target.closest(".yt-item");
      if (!item || item.dataset.loaded) return;
      if (e.target.closest(".yt-ext")) return; // ↗ zaten YouTube'da açıyor
      e.preventDefault();
      item.dataset.loaded = "1";
      item.innerHTML = ytEmbed(item.dataset.yt);
    });
  }
  ytClickHandler(ytEl);
  ytClickHandler(gameEl);
  function manualVideos() {
    const ids = SITE.youtube.videoIds.filter(id => !id.includes("ID_"));
    if (!ids.length) return `<p class="yt-placeholder" style="grid-column:1/-1">${ui.ytEmpty}</p>`;
    return ids.map(ytIframe).join("");
  }
  function manualGameVideos() {
    const ids = (SITE.youtube.gameIds || []).filter(id => !id.includes("ID_"));
    if (!ids.length) return "";
    return ids.map(ytIframe).join("");
  }

  // --- Scroll animasyonları: her bölüm farklı varyant ---
  function variantFor(el) {
    if (el.classList.contains("stat")) return "reveal-up";
    if (el.closest("#services")) {
      const cards = [...el.parentElement.children];
      return cards.indexOf(el) % 2 ? "reveal-right" : "reveal-left";
    }
    if (el.closest("#featured-projects, #all-projects")) return "reveal-scale";
    if (el.closest(".yt-grid")) return "reveal-left";
    if (el.classList.contains("faq-item")) return "reveal-blur";
    return "reveal-up";
  }

  const hasIO = "IntersectionObserver" in window;
  const io = hasIO ? new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
        // Sayaç animasyonu
        const b = e.target.querySelector(".stat b, b");
        if (e.target.classList.contains("stat") && b) animateCount(b);
      }
    });
  }, { threshold: 0.12 }) : null;

  function animateCount(el) {
    const raw = el.textContent;
    const m = raw.match(/^([\d.,]+)(.*)$/);
    if (!m) return;
    const target = parseFloat(m[1].replace(",", "."));
    const suffix = raw.slice(m[1].length);
    const dec = m[1].includes(",") ? 1 : 0;
    const dur = 1200, t0 = performance.now();
    function tick(t) {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(dec).replace(".", ",") + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = raw;
    }
    requestAnimationFrame(tick);
  }

  document.querySelectorAll(".card, .stat, .reveal, .faq-item, .yt-item, .tl-item")
    .forEach(el => {
      el.classList.add("reveal", variantFor(el));
      if (io) io.observe(el);
    });

  // Güvence: IntersectionObserver'ın yakalayamadığı durumlarda
  // içerik asla görünmez kalmasın.
  if (!io) {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
  } else {
    setTimeout(() => {
      document.querySelectorAll(".reveal:not(.visible)").forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight + 200) el.classList.add("visible");
      });
    }, 2500);
  }

  // Stagger: aynı grid içindeki kartlara kademeli gecikme
  document.querySelectorAll(".grid, .yt-grid").forEach(grid => {
    [...grid.children].forEach((child, i) => {
      child.style.transitionDelay = (i % 4) * 90 + "ms";
    });
  });

  // --- Nav: scroll'da belirginleş + mobil menü yönetimi ---
  const nav = document.querySelector(".nav");
  if (nav) {
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  const burger = document.querySelector(".burger");
  const navLinks = document.querySelector(".nav-links");
  if (burger && navLinks) {
    burger.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      burger.textContent = open ? "✕" : "☰";
    });
    navLinks.querySelectorAll("a").forEach(a =>
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        burger.textContent = "☰";
      }));
  }

  // --- Hero parallax ---
  const hero = document.querySelector(".hero");
  if (hero) {
    const layers = hero.querySelectorAll(".hero-logo, .hero h1, .hero p, .hero-btns");
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        layers.forEach((el, i) => {
          const depth = 0.15 + i * 0.08;
          el.style.transform = `translateY(${y * depth}px)`;
          el.style.opacity = Math.max(0, 1 - y / 700);
        });
        ticking = false;
      });
    }, { passive: true });
  }

  // --- Google Analytics ---
  if (SITE.analytics && SITE.analytics.gaId) {
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${SITE.analytics.gaId}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag("js", new Date());
    gtag("config", SITE.analytics.gaId);
  }

  // --- Özel event'ler (GA4 varsa) ---
  window.trackEvent = function (name, params) {
    if (window.gtag) gtag("event", name, params || {});
  };

})();
