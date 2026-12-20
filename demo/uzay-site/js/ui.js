/* KEŞİF · arayüz katmanı: Lenis akıcı kaydırma, GSAP açılış/kaydırma
   animasyonları, sayaçlar, tilt, nav, mobil menü, form. */

export function initUI() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;
  const hasGsap = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);

  /* ── Lenis akıcı kaydırma ── */
  let lenis = null;
  if (!reduced && typeof Lenis !== 'undefined' && hasGsap) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    // Lenis kendisi <html>'e "lenis" sınıfını ekler; CSS kancası buna bağlı.
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* ── nav durumu + aktif bağlantı ── */
  const nav = document.getElementById('nav');
  const onScrollY = (y) => nav.classList.toggle('scrolled', y > 40);
  if (lenis) lenis.on('scroll', (l) => onScrollY(l.scroll));
  else addEventListener('scroll', () => onScrollY(scrollY), { passive: true });
  onScrollY(scrollY);

  const navLinks = [...document.querySelectorAll('.nav-links a')];
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);
  const vis = new Map();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => vis.set(en.target.id, en.isIntersecting));
    let current = null;
    vis.forEach((v, id) => { if (v) current = id; });
    navLinks.forEach((a) =>
      a.classList.toggle('active', a.getAttribute('href') === '#' + current));
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach((s) => io.observe(s));

  /* ── mobil menü ── */
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('mobileMenu');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    menu.hidden = !open;
    if (open && hasGsap && !reduced) {
      gsap.fromTo(menu, { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' });
    }
  }
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ── çapa bağlantıları ── */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -64, duration: 1.2 });
      else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      setMenu(false);
    });
  });

  if (!hasGsap) {
    // GSAP yoksa içerir görünür kalır; sayaçlar anında doldurulur.
    document.querySelectorAll('[data-count]').forEach((el) => {
      const t = parseFloat(el.dataset.count);
      const d = parseInt(el.dataset.dec || '0', 10);
      el.textContent = t.toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d }) + (el.dataset.suffix || '');
    });
    document.getElementById('yil').textContent = new Date().getFullYear();
    bindForm(false, reduced);
    return;
  }

  /* ── hero açılışı ── */
  const heroEls = gsap.utils.toArray('[data-hero]');
  if (reduced) {
    gsap.set('[data-hero]', { autoAlpha: 1, y: 0 });
    gsap.set('.line-inner', { yPercent: 0 });
  } else {
    gsap.set('.line-inner', { yPercent: 115 });
    gsap.set(heroEls, { autoAlpha: 0, y: 26 });
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.15 });
    tl.to(heroEls[0], { autoAlpha: 1, y: 0, duration: 0.7 })
      .to('.line-inner', { yPercent: 0, duration: 1.05, stagger: 0.13, ease: 'power4.out' }, '-=0.3')
      .to(heroEls.slice(1), { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12 }, '-=0.65');
    // hero içeriği kaydırıldça sönümlenir
    gsap.to('.hero-inner', {
      yPercent: 12, autoAlpha: 0.15, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 35%', scrub: true }
    });
  }

  /* ── kaydırma ile ortaya çıkış ── */
  gsap.utils.toArray('[data-reveal]').forEach((el, i) => {
    if (reduced) return;
    gsap.from(el, {
      y: 32, autoAlpha: 0, duration: 0.9, ease: 'power3.out',
      delay: (i % 3) * 0.07,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  /* ── zaman çizgisi çizimi ── */
  if (!reduced) {
    gsap.fromTo('#tLine', { scaleY: 0 }, {
      scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: '#timeline', start: 'top 78%', end: 'bottom 65%', scrub: 0.6 }
    });
  }

  /* ── sayaçlar ── */
  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.dec || '0', 10);
    const suf = el.dataset.suffix || '';
    const fmt = (v) => v.toLocaleString('tr-TR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
    if (reduced) { el.textContent = fmt(target); return; }
    const obj = { v: 0 };
    gsap.to(obj, {
      v: target, duration: 2.2, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => { el.textContent = fmt(obj.v); }
    });
  });

  /* ── kart tilt + imleç parlaması ── */
  if (!reduced && finePointer) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        gsap.to(card, { rotateY: (px - 0.5) * 9, rotateX: (0.5 - py) * 7, transformPerspective: 750, duration: 0.4, ease: 'power2.out' });
      });
      card.addEventListener('pointerleave', () =>
        gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power3.out' }));
    });
  }

  document.getElementById('yil').textContent = new Date().getFullYear();
  bindForm(hasGsap, reduced);
}

function bindForm(hasGsap, reduced) {
  const form = document.getElementById('kayitForm');
  const input = document.getElementById('kayitEmail');
  const msg = document.getElementById('formMsg');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = input.value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if (!ok) {
      input.classList.add('err');
      msg.textContent = 'Geçerli bir e-posta adresi gir — yörünge hatası.';
      msg.className = 'form-msg bad';
      if (hasGsap && !reduced) gsap.fromTo(form, { x: -7 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.35)' });
      return;
    }
    input.classList.remove('err');
    msg.textContent = '✓ Kayıt alındı. İlk yayın Yeni Ayda — görüşmek üzere, astronot.';
    msg.className = 'form-msg ok';
    form.querySelector('button').disabled = true;
    input.disabled = true;
    if (hasGsap && !reduced) gsap.fromTo(msg, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5 });
  });
  input.addEventListener('input', () => input.classList.remove('err'));
}