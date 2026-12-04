/* English blog posts — same slugs as js/posts.js */

const POSTS = [
  {
    slug: "jarviscore-yerel-ai-ajan",
    title: "JarvisCore: An AI Agent Running on My Own Computer",
    date: "2025-11",
    category: "AI",
    readingTime: 4,
    excerpt: "How I built my favorite project: JarvisCore — a personal AI workspace that writes software with local language models.",
    content: `
<p>Hi, I'm Selçuk. In this post I want to tell you about my favorite project: <strong>JarvisCore</strong> — a personal agent platform that develops software on my own computer using local language models.</p>
<h2>Why local?</h2>
<p>Cloud-based AI assistants are fast but limited. I wanted the opposite: my models and data stay on my machine, nothing leaves. That's possible with llama.cpp-based local models.</p>
<h2>Architecture</h2>
<p>JarvisCore consists of a FastAPI backend + a single-page web UI. It works both as a desktop app (pywebview) and in the browser. Through chat it does project planning, code writing, test running and tracking — in other words, a system that "develops software by itself".</p>
<h2>The most critical part: security</h2>
<p>An AI agent running arbitrary commands is dangerous. That's why JarvisCore has an immutable rule: <strong>every action must pass through the policy engine and the journal log.</strong> Access to financial systems is strictly forbidden; even when approvals are learned and repeated operations automate, hard-coded limits always remain. A system verified by ~1146 automated tests.</p>
<h2>Result</h2>
<p>The project is open source on GitHub: <a href="https://github.com/SelcukCodesTr/JarvisCore">SelcukCodesTr/JarvisCore</a>. Feel free to check it out and even run it on your own machine.</p>
`
  },
  {
    slug: "yildizsavar-play-store",
    title: "Yıldızsavar: A Game from Zero to the Play Store",
    date: "2025-09",
    category: "Gaming",
    readingTime: 5,
    excerpt: "The journey of my mobile game from idea to Google Play release: fleet building, auction economy, and lessons learned in the publishing process.",
    content: `
<p>Hi, I'm Selçuk. In this post I'll tell you how I took my first mobile game <strong>Yıldızsavar: Space Shooter</strong> to Google Play. The game is free, live under package <code>com.yildizsavar.game</code>.</p>
<h2>What is the game?</h2>
<p>Built on a classic space shooter foundation, its real difference is the economy system: enemy ships roam the galaxy and you <strong>bid in real-time auctions</strong>. You build a fleet, buy upgrades, form clans and compete on global leaderboards. So it's not just aiming — there's strategy too.</p>
<h2>The technical side</h2>
<p>The game was developed with a mobile-first web-based engine and packaged for Android. Completing Play Store's current requirements (target SDK, data safety form, content rating) was the most time-consuming part of the release — especially the data safety questionnaire.</p>
<h2>Release process</h2>
<p>I opened a developer account on Play Console and prepared the store page: icon, screenshots, short and full description, PEGI rating. The first review took a few days; subsequent updates get approved much faster.</p>
<h2>Lessons</h2>
<p>Biggest lesson: store visuals matter as much as the game itself. After carefully selecting 8 screenshots, download rate increased noticeably. Check the game page: <a href="https://play.google.com/store/apps/details?id=com.yildizsavar.game">Google Play</a>.</p>
`
  },
  {
    slug: "english-word-rally",
    title: "English Word Rally: Gamified English Learning",
    date: "2025-08",
    category: "EdTech",
    readingTime: 4,
    excerpt: "How I built my gamified English learning web app on Firebase: lessons, XP, leagues and speaking practice.",
    content: `
<p>I'm Selçuk. In this post I'll tell you about <a href="https://english-word-rally.web.app">English Word Rally</a> — a gamified English learning app that runs in the browser.</p>
<h2>The idea</h2>
<p>Language learning can be boring. The solution: the model Duolingo proved — short lessons, XP rewards, daily goals, streak tracking and league competition. But everything in the browser, no install required.</p>
<h2>Features</h2>
<p>The app has language selection, level placement and daily goal settings. The home screen contains lessons, a review module, shop and profile. It includes speaking practice and word-matching exercises; progress is stored in Firebase.</p>
<h2>Tech</h2>
<p>The frontend was written entirely in vanilla JavaScript — no framework dependency, loads instantly. Firebase powers the backend: Hosting for publishing, plus auth and cloud services for progress data. Deployed at zero cost.</p>
<h2>Why it matters</h2>
<p>This project is my "small but complete" product: from idea to release entirely on my own, design to deploy. It proved I can deliver to freelance clients at the same speed.</p>
`
  },
  {
    slug: "diggo-storefront",
    title: "Diggo Storefront: A Modern E-Commerce Experience",
    date: "2025-07",
    category: "Web Dev",
    readingTime: 3,
    excerpt: "How I built my Next.js-based e-commerce storefront with a 3D product viewer and a fluid cart experience.",
    content: `
<p>Hi, I'm Selçuk. In this post I'll tell you about my e-commerce work: <strong>Diggo Storefront</strong>.</p>
<h2>Goal</h2>
<p>Building the full flow of a modern e-commerce site from scratch: product listing, detail pages, cart and checkout. Speed and visual quality are front and center — products must load fast, the UI must not tire the eyes.</p>
<h2>Highlights</h2>
<p>I used Next.js with server-side rendering and static optimizations. On the product detail page I experimented with a <strong>3D viewer</strong> — so customers can rotate and inspect products. The cart experience is fluid and animated; the mobile view was designed with separate care.</p>
<h2>Process</h2>
<p>The project was developed iteratively: storefront and listing first, then product detail and cart, finally checkout and contact flows. Responsive checks were done at every step.</p>
<p>You can browse the project's screenshots on <a href="https://selcukcodestr.github.io/devselcukyigit/projeler.html">my projects page</a>.</p>
`
  },
  {
    slug: "web-tabanli-uzay-rpg-mimari",
    title: "The Architecture Behind a Web-Based Space RPG",
    date: "2025-06",
    category: "Gaming",
    readingTime: 5,
    excerpt: "How does Yıldızsavar's web-based engine work? Canvas rendering, state management, Firebase sync and the mobile packaging process.",
    content: `
<p>Hi, I'm Selçuk. In this post we look at the technical side of <strong>Yıldızsavar: Space Shooter</strong> — the game runs on the web and the same codebase is packaged for Android.</p>
<h2>Why a web-based engine?</h2>
<p>I chose web technologies over a game engine (Unity/Godot) because: single codebase for web + mobile, fast iteration, and I could use my JavaScript skills directly. The game is built on the Canvas API; the render loop runs via <code>requestAnimationFrame</code>, entities managed as simple state objects.</p>
<h2>State management</h2>
<p>All game state (fleet, resources, auction rounds, clan data) lives in a single store object. The UI layer subscribes to this store — I wrote a small pub/sub in vanilla JS, no React. This completely separates render logic from game logic.</p>
<h2>Online sync</h2>
<p>Auctions and clan leaderboards need real-time data. I use Firebase Firestore snapshot listeners: every server-side write instantly propagates to all players. Authentication via Firebase Auth.</p>
<h2>Mobile packaging</h2>
<p>The same web build was wrapped for Android with Capacitor/TWA; touch controls and fullscreen support were added. We shipped to the Play Store as a single package.</p>
<h2>Lesson</h2>
<p>A web-based game engine is surprisingly sufficient for indie projects — and distribution cost is zero. I recommend trying it.</p>
`
  },
  {
    slug: "ucretsiz-yapay-zeka-gelistirme",
    title: "Developing with Free AI: A Zero-Cost Guide",
    date: "2025-05",
    category: "AI",
    readingTime: 4,
    excerpt: "What can you do with the free tiers of ChatGPT, Claude and Gemini? A realistic roadmap from no-API to free API tiers.",
    content: `
<p>Selçuk here. Let me answer the most asked question lately: <strong>"Does AI development cost money?"</strong> Short answer: no, you don't need money to start.</p>
<h2>Three big free tiers</h2>
<p>ChatGPT, Claude and Gemini all have free chat interfaces and are quite generous with daily limits. For code writing, debugging and architecture advice, they're more than enough.</p>
<h2>The API side</h2>
<p>If you want to add AI to your app, it's different: API usage is paid. But Google Gemini has a free API tier (daily request limited) — ideal for chatbots and small automations. The assistant on this very site is designed to run on that free tier.</p>
<h2>The local alternative</h2>
<p>Even further: like in my JarvisCore project, you can run llama.cpp-based models on your own computer — unlimited, completely free, and your data never leaves your device. If your hardware is up to it, this is the strongest option.</p>
<h2>Practical advice</h2>
<p>Start with free chat interfaces for learning; move to Gemini's free API when you turn it into a project; consider local models for serious use. You can stop at any point with zero cost.</p>
`
  },
  {
    slug: "html-css-animasyon-tasarimi",
    title: "HTML & CSS Animation Design: Zero Libraries",
    date: "2025-04",
    category: "Web Dev",
    readingTime: 3,
    excerpt: "Animations without GSAP or libraries: how to build modern scroll animations with CSS transitions, keyframes and IntersectionObserver.",
    content: `
<p>I'm Selçuk. In this post I'll explain how to animate without libraries — this very site runs on these techniques.</p>
<h2>Core tools</h2>
<p>Three things are enough: <strong>CSS transitions</strong> (hover and state changes), <strong>CSS keyframes</strong> (continuous animations) and <strong>IntersectionObserver</strong> (scroll-triggered entrance animations).</p>
<h2>The pattern: scroll reveal</h2>
<p>Elements start with <code>opacity:0</code> and a slight <code>transform</code>. When IntersectionObserver brings an element into view, a <code>.visible</code> class is added and the transition animation plays. Performance-friendly because only visible elements animate.</p>
<h2>Things to watch</h2>
<p>Don't overdo it — 40-60px movement and 0.4-0.6s duration is ideal on modern sites. <code>translateX</code> side entrances risk horizontal scrollbars; protect with <code>overflow-x: clip</code>. And always add the <code>prefers-reduced-motion</code> media query; disable animations for users sensitive to motion.</p>
<h2>Result</h2>
<p>Simple animations don't need libraries — CSS plus a few lines of JS gives smooth, lightweight, maintainable results. You can see the examples in this site's source code.</p>
`
  }
];
