/* English site config — same shape as js/config.js */

const SITE = {

  name: "Selçuk Yiğit",
  title: "Software & Product Development",
  tagline: "I turn ideas into working products.",
  domain: "https://selcukcodestr.github.io/devselcukyigit/",

  email: "selcuk.dev.tr@gmail.com",
  phone: "+90 546 473 86 28",
  whatsapp: "905464738628",
  address: "Osmaniye, Türkiye",
  formEndpoint: "",

  socials: {
    linkedin: "https://linkedin.com/in/kullaniciadi",
    instagram: "https://instagram.com/kullaniciadi",
    github: "https://github.com/SelcukCodesTr",
    x: "https://x.com/kullaniciadi",
    youtube: "https://www.youtube.com/@selcukcodes"
  },

  youtube: {
    auto: false,
    channelId: "UC1osc34xfn25nQWS-GTEjig",
    videoIds: [
      "vvyPBfWGLVA", "z6gYV_PpxQg", "JAHIXwv-mHg", "Ly4sDgWnafU",
      "vddAHA8wPDE", "l_bVrJwP4bM", "rxbzlFuF10Y", "vh0728X9Blc"
    ]
  },

  stats: [
    { value: "4+",    label: "Completed Projects" },
    { value: "2+",    label: "Years of Experience" },
    { value: "1100+", label: "Automated Tests" },
    { value: "1",     label: "Google Play Game" }
  ],

  services: [
    { icon: "💻", title: "Web Development",   desc: "Business sites, e-commerce, landing pages." },
    { icon: "📱", title: "Mobile Apps",       desc: "Native/hybrid Android applications." },
    { icon: "🤖", title: "AI Solutions",      desc: "Chatbots, automation and AI integrations." },
    { icon: "⚙️", title: "Custom Software",   desc: "Bespoke software and API development." }
  ],

  projects: [
    {
      slug: "diggo-storefront",
      period: "Dec 2026 —",
      title: "Diggo Storefront",
      desc: "A full-featured e-commerce storefront I built for the Diggo brand. Product catalog, interactive 3D product viewer, cart and checkout, customer accounts and an admin panel — built with Next.js + TypeScript, ready for production with SQLite/PostgreSQL and S3-compatible storage.",
      detail: "Designed as Diggo's own online store, this project brings footwear and general products under one roof. Built with Next.js App Router and TypeScript; products live in a database seeded from JSON into SQLite/PostgreSQL. Customers can register, log in, complete cart and checkout flows. The admin panel handles product add/edit, stock and campaign management. Alongside product images, real GLB 3D models can be uploaded and showcased in an interactive viewer — procedural geometry is never passed off as a real model. File storage uses an S3-compatible abstraction; deployable to production with a single command.",
      tags: ["Next.js", "TypeScript", "SQLite/PostgreSQL", "E-Commerce"],
      image: "../img/diggo/home.webp",
      tabs: [
        { label: "Store", images: ["../img/diggo/home.webp", "../img/diggo/products.webp", "../img/diggo/new-arrivals.webp"] },
        { label: "Product & Cart", images: ["../img/diggo/product-detail.webp", "../img/diggo/cart.webp"] },
        { label: "Experiences", images: ["../img/diggo/3d.webp", "../img/diggo/contact.webp"] }
      ],
      link: "",
      featured: true
    },
    {
      slug: "jarviscore",
      period: "2025 — Dec 2026",
      title: "JarvisCore — Local AI Workspace",
      desc: "A personal AI agent that runs on my own computer, writing software with local language models. FastAPI backend + desktop UI; plans, writes code, runs tests and tracks projects via chat. Every action passes through an immutable policy engine and audit journal (~1100 tests).",
      detail: "JarvisCore is a fully local AI agent platform. Using llama.cpp-based models it plans software, writes code, runs tests and tracks projects through chat. A FastAPI backend plus a pywebview/single-page web UI works both as a desktop app and in the browser. Its most notable feature is the security architecture: access to financial systems is immutably forbidden, every action passes through a policy engine and journal log, and approvals are learned so repeated operations automate — while hard-coded limits always remain. Atomic writes, a ledger and durability principles mean state survives crashes. Verified with ~1146 automated tests.",
      tags: ["Python", "FastAPI", "LLM", "llama.cpp", "Desktop App"],
      image: "../img/jarviscore/app.webp",
      tabs: [
        { label: "Overview", images: ["../img/jarviscore/app.webp"] },
        { label: "Full UI", images: ["../img/jarviscore/app-full.webp"] }
      ],
      link: "https://github.com/SelcukCodesTr/JarvisCore",
      featured: true
    },
    {
      slug: "yildizsavar",
      period: "Feb — Jun 2026",
      title: "Yıldızsavar: Space Shooter",
      desc: "My Android space shooter published on Google Play. Build your fleet, destroy enemy waves, join real-time auctions and compete on global leaderboards with clans. Idle RPG experience with passive income and a commander skill tree. Firebase backend, AdMob and a store page with 8 screenshots.",
      detail: "Yıldızsavar is a space shooter RPG I developed from scratch and published on Google Play. Players start with a small warship; by strategically equipping weapon, generator and module slots they unlock elite warships like Anubis, Odin, Marduk and Typhon. It features 45-minute real-time auction rounds, battle buffs like 2× damage / 3× shield, commander leveling with an ability tree, a clan system and a global leaderboard. An idle mechanic lets your fleet generate passive income while you're offline. Built on Firebase Authentication, Firestore, Analytics and AdMob.",
      tags: ["Android", "Game Development", "Firebase", "AdMob"],
      image: "../img/yildizsavar/ss1.webp",
      tabs: [
        { label: "In-Game", images: [
          "../img/yildizsavar/ss1.webp", "../img/yildizsavar/ss2.webp", "../img/yildizsavar/ss3.webp",
          "../img/yildizsavar/ss4.webp", "../img/yildizsavar/ss5.webp", "../img/yildizsavar/ss6.webp",
          "../img/yildizsavar/ss7.webp", "../img/yildizsavar/ss8.webp"
        ]}
      ],
      link: "https://play.google.com/store/apps/details?id=com.yildizsavar.game",
      landing: "yildizsavar.html",
      featured: true
    },
    {
      slug: "english-word-rally",
      period: "Oct 2026 —",
      title: "English Word Rally",
      desc: "A gamified English-learning web app. Short lessons, daily goals, XP and league systems, speaking practice, shop and profile tracking — built to make English practice a daily habit. Live on Firebase.",
      detail: "English Word Rally is a Duolingo-style gamified English learning web app. Users take short lessons practicing word matching, listening and speaking; every lesson awards XP, daily goals keep the streak alive, and a league leaderboard lets learners compete. It also includes a review module, shop, profile and level system. Runs entirely in the browser with no install; live on Firebase Hosting.",
      tags: ["JavaScript", "Firebase", "Web App", "EdTech"],
      image: "../img/wordrally/home.webp",
      tabs: [
        { label: "Home", images: ["../img/wordrally/home.webp"] },
        { label: "Lesson", images: ["../img/wordrally/lesson.webp"] },
        { label: "Learn", images: ["../img/wordrally/learn.webp"] },
        { label: "Shop", images: ["../img/wordrally/shop.webp"] },
        { label: "Profile", images: ["../img/wordrally/profile.webp"] },
        { label: "Mobile", images: ["../img/wordrally/mobile.webp"] }
      ],
      link: "https://english-word-rally.web.app",
      featured: true
    },
    {
      slug: "kisisel-portfolyo",
      period: "Dec 4, 2026",
      title: "Personal Portfolio Website",
      desc: "This site itself: a bilingual (TR/EN) personal portfolio and blog platform I designed from scratch. Dependency-free static HTML/CSS/JS, hosted on GitHub Pages; continuously updated with SEO schema, RSS feeds, automatic YouTube sync and GitHub Actions.",
      detail: "My entire portfolio lives on a single static site: homepage, about timeline, project detail pages, a bilingual blog and a contact form. All content is centrally managed through js/config.js — projects, FAQ, testimonials and video lists are fed from one file. SEO includes Schema.org structured data, sitemap, robots.txt and RSS feeds. YouTube videos are shown as lite embeds that load on click; the channel RSS is synced weekly by a GitHub Action. Animations are IntersectionObserver-based with prefers-reduced-motion support. Netlify Functions are ready, so the form and chatbot can be activated with a single key.",
      tags: ["HTML/CSS/JS", "GitHub Pages", "SEO", "GitHub Actions", "Bilingual"],
      image: "../img/site/home.webp",
      tabs: [
        { label: "Home", images: ["../img/site/home.webp"] },
        { label: "Projects", images: ["../img/site/projeler.webp"] },
        { label: "Blog", images: ["../img/site/blog.webp"] }
      ],
      link: "https://selcukcodestr.github.io/devselcukyigit/",
      featured: false
    },
    {
      slug: "qwen4-testleri",
      period: "Dec 2025 —",
      title: "Qwen4 Tests — Local LLM Experiments",
      desc: "My experiment running the Qwen4-35B-A3B model locally with llama.cpp. From OpenAI-compatible API setup to a full performance analysis with decode speeds reaching ~390 tokens/s.",
      detail: "I compiled and ran the Qwen4-35B-A3B model locally with llama.cpp and served it as an OpenAI-compatible API server. I performed a detailed performance analysis from terminal logs: decode (token generation) speeds ranged between ~290-390 tokens/s, while prompt processing handled 8K+ context in seconds at ~200-290 tokens/s. Through the Antigravity IDE I ran interactive tests covering multi-step task planning, web research and code generation scenarios, closely observing the model's speed and behavior on real-world tasks. Limitations encountered during testing were also documented.",
      tags: ["llama.cpp", "Qwen4", "Local LLM", "Antigravity", "AI Testing"],
      image: "../img/qwen4-testleri/llamacpp-1.jpg",
      tabs: [
        { label: "llama.cpp", images: ["../img/qwen4-testleri/llamacpp-1.jpg", "../img/qwen4-testleri/llamacpp-2.jpg"] },
        { label: "Antigravity", images: ["../img/qwen4-testleri/antigravity-1.jpg", "../img/qwen4-testleri/antigravity-2.jpg"] },
        { label: "Blender CGI — Molten Chocolate", video: "../video/molten-chocolate.mp4", note: "This 30-second video was created entirely in code using Blender's Python API: materials, lighting, camera and the chocolate flow animation were all generated programmatically. The scene was rendered with the Cycles engine at 1280×720 and 24 fps as 720 frames (64 samples + denoising). Each frame took about 12-15 seconds on CPU; the full render finished in roughly 2.5 hours, and the frames were then encoded into an H.264 MP4." }
      ],
      link: "",
      featured: false
    },
    {
      slug: "ocakbasi-restaurant",
      period: "Dec 2026 —",
      title: "Ocakbaşı — Restaurant Landing Page",
      desc: "A single-page landing page demo designed for restaurants. With a warm, inviting design language it brings the menu board, about story, photo gallery and contact info together on one page. Mobile-friendly, dependency-free and fast-loading; CC-BY licensed images are used with their attributions.",
      detail: "Ocakbaşı is a single-page landing page demo prepared for restaurants and cafés. Visitors find the menu board, the story behind the place, a photo gallery and contact info on one page. The design language is warm and inviting: flame-toned accents on a dark brown background, with Lora and Archivo typefaces. Technically it is written in dependency-free HTML/CSS/JS; the page is mobile-friendly, loads fast and includes smooth scroll and reveal animations. Images are CC-BY licensed and, as required by the license, attributions are visible at the bottom of the page. With its menu card system, average price indicators and contact section, it offers a skeleton ready to be turned into a real business site.",
      tags: ["HTML/CSS/JS", "Template Hybridization", "CC-BY", "Openverse", "Restaurant"],
      image: "../img/restaurant/site-hero.webp",
      tabs: [
        { label: "Page", images: ["../img/restaurant/site-hero.webp", "../img/restaurant/site-secim.webp", "../img/restaurant/site-footer.webp"] },
        { label: "Menu", images: ["../img/restaurant/site-menu-1.webp", "../img/restaurant/site-menu-2.webp", "../img/restaurant/site-menu-3.webp"] },
        { label: "About & Gallery", images: ["../img/restaurant/site-hakkinda.webp", "../img/restaurant/site-galeri.webp"] },
        { label: "Reviews & Contact", images: ["../img/restaurant/site-yorumlar.webp", "../img/restaurant/site-iletisim.webp"] }
      ],
      link: "",
      featured: false
    }
  ],

  faq: [
    {
      q: "How long does a project take?",
      a: "It depends on scope. Simple brochure sites take 1-2 weeks, custom software and game projects can take a few months. A clear timeline is provided after the first meeting."
    },
    {
      q: "How does pricing work?",
      a: "Every project is priced by scope. Rough ranges: brochure website 15,000-40,000 TL, corporate/e-commerce 40,000-120,000 TL, custom software and games 100,000 TL and up. Fill in the quote form for an exact price."
    },
    {
      q: "Are revisions included?",
      a: "Yes. Reasonable revisions during the project are included; scope changes are evaluated separately."
    },
    {
      q: "Do you handle publishing and domain setup?",
      a: "Yes. I can also take care of domain registration, hosting setup and publishing."
    },
    {
      q: "Do you work remotely?",
      a: "Yes, I work fully remotely. Communication happens via WhatsApp, email or online meetings."
    }
  ],

  testimonials: [],

  chatbot: {
    enabled: true,
    name: "Assistant",
    welcome: "Hi! How can I help? Feel free to ask about my services, projects or getting a quote.",
    offlineMsg: "The AI assistant is currently offline. Please fill in the contact form or message me on WhatsApp.",
    knowledge: `
Services: web development, mobile apps, AI solutions, custom software.
Projects: Diggo e-commerce storefront, JarvisCore local AI agent (open source), Yıldızsavar game on Google Play, English Word Rally learning app.
Please fill in the contact form for a quote.
`,
    priceInfo: ""
  },

  ui: {
    details: "Details →",
    gallery: "📷 View Screenshots",
    viewProject: "View Project",
    noImage: "No image",
    ytEmpty: "Add your YouTube video IDs to js/config-en.js."
  },

  analytics: {
    gaId: "G-66X8NGH4K0"
  }
};
