/* English blog posts — same slugs as js/posts.js */

const POSTS = [
  {
    slug: "jarviscore-yerel-ai-ajan",
    title: "JarvisCore: An AI Agent Running on My Own Computer",
    date: "2026-12",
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
    date: "2026-07",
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
    date: "2026-11",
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
    date: "2026-12",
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
    date: "2026-06",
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
    date: "2026-05",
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
    date: "2026-04",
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
  },
  {
    slug: "ocakbasi-sablon-melezleme",
    title: "Ocakbaşı: Restaurant Page with Template Hybridization",
    date: "2026-12",
    category: "Web Dev",
    readingTime: 4,
    excerpt: "How I built a restaurant demo by hybridizing StartBootstrap/Templatemo ready-made parts with my own design world: licensing discipline, image sourcing and modular file structure.",
    content: `
<p>I'm Selçuk. In this post I'll talk about one of my recent projects: <strong>Ocakbaşı</strong> — a restaurant landing page demo. But this isn't an ordinary demo: I built it with the template hybridization method.</p>
<h2>What is template hybridization?</h2>
<p>Instead of writing a site from scratch, I selected ready-made template parts (StartBootstrap MIT + Templatemo CC-BY) and overlaid my own design world. This gave me speed but kept licensing discipline: MIT parts only need a copyright line in the footer; CC-BY parts keep their attribution visible.</p>
<h2>Design world</h2>
<p>Dark brown background (#2A1A12 / #1E120C), cream porcelain text, flame #D96C2C primary accent + leaf green #6B8E4E secondary accent. Lora display + Archivo body typography. "Ocakbaşı" concept: meats cooked over fire, warm and inviting atmosphere.</p>
<h2>Images</h2>
<p>9 CC-BY licensed food images sourced via the Openverse API (keyless, free). Images were downloaded locally from Flickr; each one's source is visible at the bottom of the page as required by the license. On my project card, however, there are screenshots of the page itself: hero, menu board, about and gallery sections.</p>
<h2>Code structure</h2>
<p>For maintainability the code is kept modular: every function lives in its own file (8 CSS + 2 JS + a single HTML), no file was bloated. This keeps reading clear and updates safe.</p>
<h2>Demo honesty</h2>
<p>This is a showcase demo: the brand name is an example and prices are indicative. But all details are realistic and consistent — a real business site can be derived from this skeleton.</p>
<h2>Result</h2>
<p>Template hybridization speeds up freelance work but shouldn't be done without licensing discipline. This project shows how to balance "ready-made parts + original world." You can view the demo on my <a href="https://selcukcodestr.github.io/devselcukyigit/projeler.html">projects page</a>.</p>
`
  },
  {
    slug: "kusolamaz-playtest-dersi",
    title: "KUŞOLAMAZ: Passing Tests ≠ Good Game",
    date: "2026-12",
    category: "Game Dev",
    readingTime: 3,
    excerpt: "Playtest feedback on my Godot-based KUŞOLAMAZ prototype: cursor-crystal alignment, scarf rendering and shop balance. The lesson that 'passing tests doesn't mean the game is good.'",
    content: `
<p>I'm Selçuk. In this post I won't talk about a game I finished, but a project I <strong>stopped</strong>: KUŞOLAMAZ NEFESİN — a shooter RPG prototype I developed with Godot 4.7.2.</p>
<h2>What was the prototype?</h2>
<p>A game where you destroy enemy waves with a bird-shaped ship, buy weapons/generators/modules from the shop, and earn idle income. 3 main systems: shooter mechanics, shop economy and passive income loop.</p>
<h2>Playtest feedback</h2>
<p>The user (not me, a real playtester) reported three issues:</p>
<ol>
<li><strong>Cursor-crystal alignment broken:</strong> While aiming, there was a misalignment between the crystal target and cursor.</li>
<li><strong>Scarf rendering broken:</strong> The ship's scarf texture couldn't render.</li>
<li><strong>Shop too simple:</strong> Only 5 products, "consumed in 30 seconds" with ~2800 fish — no economy balance.</li>
</ol>
<h2>Decision: stop</h2>
<p>When the user said "I don't want to continue," I first misinterpreted it (continued diagnosing). The right move: stop at that moment. KUŞOLAMAZ was fully moved to archive (<code>arsiv/kusolamaz/</code>), commit 2588c40.</p>
<h2>Lesson: passing tests ≠ good game</h2>
<p>The prototype worked technically — tests passed, build succeeded. But <strong>the user's eye wasn't satisfied.</strong> Technical validation (unit tests, build, lint) and user experience (alignment, visual consistency, economy balance) are different things. Using one in place of the other leads to disaster.</p>
<h2>Result</h2>
<p>A game project doesn't end when it's finished, but when it's <strong>worth playing.</strong> Sometimes stopping is also a decision. KUŞOLAMAZ stays in the archive; maybe one day, but not now.</p>
`
  },
  {
    slug: "dort-nis-demo-siteleri",
    title: "Four Niches, Four Design Worlds: Jelatin, Kare Çekim, Balonluk, Hatıra Kutusu",
    date: "2026-12",
    category: "Web Development",
    readingTime: 5,
    excerpt: "From analog photography to product shoots, from street balloons to VHS digitization: how I designed single-page demo sites for four completely different niches.",
    content: `
<p>I'm Selçuk. In this post I'm covering four of my recent works: <strong>Jelatin</strong> (analog photo shop), <strong>Kare Çekim</strong> (product photography studio), <strong>Balonluk</strong> (street balloon art) and <strong>Hatıra Kutusu</strong> (VHS/photo digitization). Four different niches, four different design worlds — all single-page, dependency-free HTML/CSS/JS.</p>
<h2>Why four separate worlds?</h2>
<p>Every niche has its own light, texture and rhythm. Analog photography lives in a darkroom under a red safelight glow; product photography happens on a white background (RGB 255) with amber accents; street balloons pop in four-color cheer on a cream base; VHS digitization runs on indigo with retro magenta-cyan accents. Same skeleton, four different souls — and that's the hard part: designing the <em>world</em>, not the template.</p>
<h2>Method: ready-made parts + original world</h2>
<p>In every demo I based the section skeleton (hero, price table, process flow, gallery, contact) on ready-made template parts, then layered that niche's design language on top. Signature examples: a hanging film strip and reel ring in Jelatin, viewfinder corners and softbox drawings in Kare Çekim, a procedural balloon cluster in Balonluk, and a cassette SVG with a REC badge in Hatıra Kutusu. All procedural CSS/SVG — not a single stock icon.</p>
<h2>Image sourcing and licensing discipline</h2>
<p>All photos were sourced via the Openverse API under CC0/PDM/BY licenses; attributions are visible in every site's footer and each folder carries a KAYNAK.md file. One critical rule I applied: <strong>contextual integrity.</strong> A studio site must show product shots, not crystal explosions; a digitization site must show cassette tapes, not smartphones. An image has to support the service promise.</p>
<h2>Three-eye audit</h2>
<p>I audited every section from three angles: technical (file integrity, 600-line limit, modular structure), aesthetic (composition and readability via screenshots) and contextual (image-text consistency). The first round surfaced six contextual flaws — all fixed, screenshots re-captured. Saying "I rendered it" isn't enough; you have to open the output and read it with your own eyes.</p>
<h2>Result</h2>
<p>Four demos, one lesson: ready-made parts give speed but don't carry the work; what carries it is the design world, licensing discipline and eyeball-level auditing. You can browse all four frame by frame on my <a href="en/projeler.html">projects page</a>.</p>
`
  }
];
