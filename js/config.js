/* ============================================================
   SITE AYARLARI — İçeriğinizi buradan yönetin.
   Buradaki bilgileri değiştirdiğinizde tüm site güncellenir.
   ============================================================ */

const SITE = {

  /* --- Genel --- */
  name: "Selçuk Yiğit",          // Örn: "Ahmet Yılmaz"
  title: "Yazılım & Ürün Geliştirme",
  tagline: "Fikirlerinizi hayata geçiren ürünler geliştiriyorum.",
  domain: "https://selcukcodestr.github.io/devselcukyigit/",

  /* --- İletişim --- */
  email: "selcuk.dev.tr@gmail.com",
  phone: "+90 546 473 86 28",
  whatsapp: "905464738628",          // Ülke kodu + numara, + ve boşluk yok
  address: "Osmaniye, Türkiye",
  // Form artık doğrudan WhatsApp'a gider (site formu → hazır WhatsApp mesajı).
  // formEndpoint ileriye dönük uyumluluk için tutulur; boş bırakın.
  formEndpoint: "",

  /* --- Sosyal Medya (boş bıraktığınız linkler görünmez) --- */
  socials: {
    linkedin: "https://linkedin.com/in/kullaniciadi",
    instagram: "https://instagram.com/kullaniciadi",
    github: "https://github.com/SelcukCodesTr",
    x: "https://x.com/kullaniciadi",
    youtube: "https://www.youtube.com/@selcukcodes"
  },

  /* --- YouTube --- */
  // videoIds: GITHUB ACTIONS ile otomatik güncellenir (.github/scripts/yt-sync.mjs,
  // her Pazartesi 06:00 UTC + elle tetiklenebilir). Sıra: önce en çok
  // izlenenler, sonra en yeni videolar. Bu diziyi elle düzenlemeyin.
  // gameIds: SİTEDE GÖSTERİLMEYECEK videolar (oyun/kişisel içerik). Bot bu
  // ID'leri videoIds'e asla almaz (başlık değişse bile). Yeni gösterilmeyen
  // video eklerken buraya ID'yi yazın.
  youtube: {
    channelId: "UC1osc34xfn25nQWS-GTEjig",
    videoIds: [
      "VosQ41N9gHE",
      "m6oPdimkKMg",
      "l_bVrJwP4bM",
      "Ly4sDgWnafU",
      "z6gYV_PpxQg",
      "61j-qy496-k",
      "JXyCCSDdU9A",
      "vvyPBfWGLVA",
      "JkfMB4hMgww"
    ],
    gameIds: [
      "dfZ3aES1YOY",
      "jV6KbM_ntVk"
    ]
  },

  /* --- İstatistikler (ana sayfada gösterilir) --- */
  // "Web Sitesi" sayısı config'teki demo/tanıtım sitesi sayısıdır (şu an 8).
  // Yeni proje ekleyince bu sayıları ve "projects" listesini birlikte güncelleyin.
  stats: [
    { value: "11",    label: "Proje" },
    { value: "8",     label: "Web Sitesi" },
    { value: "2",     label: "Web Uygulaması" },
    { value: "1",     label: "Play Store Oyunu" },
    { value: "1100+", label: "Otomatik Test" },
    { value: "2+",    label: "Yıl Deneyim" }
  ],

  /* --- Hizmetler / Ürünler (ana sayfa + teklif formunda kullanılır) --- */
  // "price": kartta gösterilen başlangıç fiyatı. "cta": WhatsApp mesajı.
  services: [
    { icon: "🚀", title: "Landing Page Paketi", price: "1.500 TL'den",
      desc: "1-2 günde teslim, mobil uyumlu tek sayfa site. WhatsApp butonu ve form dahil.",
      cta: "Landing Page Paketi hakkında teklif almak istiyorum." },
    { icon: "📦", title: "E-Ticaret Başlangıç", price: "8.000 TL'den",
      desc: "Ürün kataloğu, sepet ve ödeme akışı, admin paneli. Diggo Storefront projesiyle kanıtlı deneyim.",
      cta: "E-Ticaret mağaza kurulumu hakkında teklif almak istiyorum." },
    { icon: "📲", title: "Web → Android Dönüşüm", price: "10.000 TL'den",
      desc: "Mevcut web sitenizi Play Store'da yayına hazır Android uygulamasına dönüştürürüm. Yıldızsavar yayında.",
      cta: "Web sitemi Android uygulamaya dönüştürmek istiyorum." },
    { icon: "🤖", title: "AI Otomasyon & Bot", price: "5.000 TL'den",
      desc: "WhatsApp bot, chatbot ve iş süreçleri için yapay zekâ otomasyonları.",
      cta: "AI otomasyon / chatbot projesi hakkında danışmak istiyorum." }
  ],

  /* --- Projeler (projeler.html + ana sayfa vitrini) --- */
  // "image": kartta görünen görsel. "link": canlı site/mağaza linki.
  // "tabs": proje kartındaki "Görüntüleri Gör" butonuyla açılan sekmeli
  //   galeri. Her sekme: { label: "Sekme Adı", images: ["img/...", ...] }
  //   Kendi ekran görüntülerinizi ekleyip sekme adlarını değiştirebilirsiniz.
  projects: [
    {
      slug: "diggo-storefront",
      period: "Ara 2026 —",
      title: "Diggo Storefront",
      desc: "Diggo markası için geliştirdiğim tam özellikli e-ticaret vitrini. Next.js + TypeScript ile ürün kataloğu, interaktif 3D ürün görüntüleyici, sepet ve ödeme akışı, müşteri hesapları ve ürün yönetimli admin paneli içeriyor. SQLite/PostgreSQL veritabanı desteği ve S3 uyumlu dosya depolama ile production'a hazır.",
      detail: "Diggo'nun kendi online mağazası olarak tasarlanan bu proje, ayakkabı ve genel ürün kataloğunu tek çatı altında topluyor. Next.js App Router ve TypeScript ile geliştirildi; ürünler JSON'dan SQLite/PostgreSQL'e seed edilen bir veritabanında tutuluyor. Müşteriler kayıt olup giriş yapabiliyor, sepet ve ödeme akışını tamamlayabiliyor. Admin paneli üzerinden ürün ekleme/düzenleme, stok ve kampanya yönetimi yapılıyor. Ürün görsellerine ek olarak gerçek GLB 3D modeller yüklenebiliyor ve interaktif ürün görüntüleyici ile sergileniyor — prosedürel geometri gerçek modelmiş gibi sunulmuyor. Dosya depolama S3 uyumlu bir soyutlamayla yapılıyor; tek komutla production'a alınabilir.",
      tags: ["Next.js", "TypeScript", "SQLite/PostgreSQL", "E-Ticaret"],
      image: "img/diggo/home.webp",
      tabs: [
        { label: "Mağaza", images: ["img/diggo/home.webp", "img/diggo/products.webp", "img/diggo/new-arrivals.webp"] },
        { label: "Ürün & Sepet", images: ["img/diggo/product-detail.webp", "img/diggo/cart.webp"] },
        { label: "Deneyimler", images: ["img/diggo/3d.webp", "img/diggo/contact.webp"] }
      ],
      link: "",
      // Diggo gizli/ticari projedir: canlı adres paylaşılmaz (müşteri onayı bekleniyor).
      note: "🔒 Gizli proje — müşteri talebi üzerine canlı adres paylaşılmıyor. Detaylı teknik bilgi için iletişime geçin.",
      featured: true
    },
    {
      slug: "jarviscore",
      period: "2025 — Ara 2026",
      title: "JarvisCore — Yerel AI Çalışma Ortamı",
      desc: "Kendi bilgisayarımda çalışan, yerel dil modelleriyle yazılım geliştiren kişisel yapay zekâ ajanı. FastAPI backend + masaüstü arayüzü; kod yazma, test çalıştırma ve proje takibini sohbet üzerinden yapar. Değiştirilemez politika motoru ve onay sistemiyle her etki kayıt altına alınır (~1100 test).",
      detail: "JarvisCore, tamamen yerel çalışan bir AI ajan platformu. llama.cpp tabanlı modellerle sohbet üzerinden yazılım planlama, kod yazma, test çalıştırma ve proje takibi yapıyor. FastAPI backend + pywebview/tek-sayfa web arayüzüyle hem masaüstü hem tarayıcıdan kullanılabiliyor. En dikkat çekici yanı güvenlik mimarisi: finansal sistemlere erişim değiştirilemez şekilde yasak, her eylem politika motoru ve günlük (journal) kaydından geçiyor, onaylar öğrenilerek tekrarlanan işlemler otomatikleşiyor ama hard-coded sınırlar her zaman duruyor. Atomik kayıt, iş defteri ve dayanıklılık prensipleriyle çökme sonrası durum kaybolmuyor. ~1146 otomatik test ile doğrulanıyor.",
      tags: ["Python", "FastAPI", "LLM", "llama.cpp", "Masaüstü Uygulama"],
      image: "img/jarviscore/app.webp",
      tabs: [
        { label: "Genel Bakış", images: ["img/jarviscore/app.webp"] },
        { label: "Tam Arayüz", images: ["img/jarviscore/app-full.webp"] }
      ],
      link: "https://github.com/SelcukCodesTr/JarvisCore",
      featured: true
    },
    {
      slug: "uzay-site",
      period: "2026 —",
      title: "KEŞİF — Derin Uzay Programı",
      desc: "Gezegenlerden ötegezegenlere, yıldız tozundan kara deliklere: otonom gözlem ve keşif ağıyla evreni anlatan derin uzay sitesi. Prosedürel hero sahnesi + N-body evren simülatörü gerçek zamanlı çalışıyor.",
      detail: "KEŞİF Derin Uzay Programı, uzay keşfini anlatan etkileşimli tek sayfalık deneyim: prosedürel hero sahnesi ve N-body evren simülatörü tarayıcıda gerçek zamanlı çalışıyor; otonom gözlem, kuantum haberleşme ve yaşam desteği bölümleri derin uzay misyonlarını anlatıyor. Tamamen statik ve yerel çalışan yapı (harici bağımlılık yok), mobil öncelikli düzen.",
      tags: ["Web", "Simülasyon", "Prosedürel", "Uzay"],
      image: "img/uzay-site/hero.png",
      tabs: [
        { label: "Hero & Simülasyon", images: ["img/uzay-site/hero.png", "img/uzay-site/galaxy.png"] },
        { label: "Etkileşim", images: ["img/uzay-site/sandbox.png"] }
      ],
      link: "demo/uzay-site/index.html",
      featured: true
    },
    {
      slug: "yildizsavar",
      period: "Şub — Haz 2026",
      title: "Yıldızsavar: Space Shooter",
      desc: "Google Play'de yayınladığım Android uzay nişancı oyunu. Filonu kur, düşman dalgalarını yok et, gerçek zamanlı açık artırmalara katıl ve klanlar halinde küresel sıralamada yarış. Pasif gelir sistemi ve komutan gelişim ağacı ile idle RPG deneyimi. Firebase altyapısı, AdMob ve 32 ekran görüntülü mağaza sayfası.",
      detail: "Yıldızsavar, Android için sıfırdan geliştirdiğim ve Google Play'de yayınladığım bir uzay nişancı RPG'si. Oyuncu küçük bir savaş gemisiyle başlar; silah, jeneratör ve modül slotlarına stratejik ekipman yerleştirerek Anubis, Odin, Marduk ve Typhon gibi elit savaş gemilerinin kilidini açar. 45 dakikalık gerçek zamanlı açık artırma turları, 2× hasar / 3× kalkan gibi savaş güçlendirmeleri, komutan seviye atlama ve yetenek ağacı, klan sistemi ve küresel liderlik tablosu içeriyor. Oyundan çıkıldığında filonun pasif gelir üretmesiyle idle mekanik sunuyor. Firebase Authentication, Firestore, Analytics ve AdMob entegrasyonlarıyla canlı servisler üzerinde çalışıyor.",
      tags: ["Android", "Oyun Geliştirme", "Firebase", "AdMob"],
      image: "img/yildizsavar/ss1.webp",
      tabs: [
        { label: "Oyun İçi Görüntüler", images: [
          "img/yildizsavar/ss1.webp", "img/yildizsavar/ss2.webp", "img/yildizsavar/ss3.webp",
          "img/yildizsavar/ss4.webp", "img/yildizsavar/ss5.webp", "img/yildizsavar/ss6.webp",
          "img/yildizsavar/ss7.webp", "img/yildizsavar/ss8.webp"
        ]}
      ],
      link: "https://play.google.com/store/apps/details?id=com.yildizsavar.game",
      landing: "yildizsavar.html",
      featured: true
    },
    {
      slug: "english-word-rally",
      period: "Eki 2026 —",
      title: "English Word Rally",
      desc: "Oyunlaştırılmış İngilizce öğrenme uygulaması. Kısa dersler, günlük hedefler, XP ve lig sistemi, sesli pratik, mağaza ve profil takibi ile düzenli İngilizce çalışma alışkanlığı kazandırıyor. Firebase altyapısı üzerinde yayınlandı.",
      detail: "English Word Rally, Duolingo tarzı oyunlaştırmayla İngilizce öğreten bir web uygulaması. Kullanıcılar kısa derslerle kelime eşleştirme, dinleme ve konuşma pratikleri yapıyor; her ders XP kazandırıyor, günlük hedefler seriyi canlı tutuyor ve lig tablosunda diğer öğrenenlerle yarışılıyor. Ek olarak tekrar modülü, mağaza, profil ve seviye sistemi içeriyor. Tamamen tarayıcıda çalışıyor; kurulum gerektirmeden Firebase Hosting üzerinden yayında.",
      tags: ["JavaScript", "Firebase", "Web Uygulaması", "Eğitim Teknolojisi"],
      image: "img/wordrally/home.webp",
      tabs: [
        { label: "Ana Sayfa", images: ["img/wordrally/home.webp"] },
        { label: "Ders", images: ["img/wordrally/lesson.webp"] },
        { label: "Öğren", images: ["img/wordrally/learn.webp"] },
        { label: "Mağaza", images: ["img/wordrally/shop.webp"] },
        { label: "Profil", images: ["img/wordrally/profile.webp"] },
        { label: "Mobil", images: ["img/wordrally/mobile.webp"] }
      ],
      link: "https://english-word-rally.web.app",
      featured: true
    },
    {
      slug: "kisisel-portfolyo",
      period: "4 Ara 2026",
      title: "Kişisel Portfolyo Sitesi",
      desc: "Bu sitenin kendisi: sıfırdan tasarladığım, iki dilli (TR/EN) kişisel portfolyo ve blog platformu. Statik HTML/CSS/JS ile bağımlılıksız, GitHub Pages üzerinde yayınlanıyor; SEO şeması, RSS feed, otomatik YouTube senkronu ve GitHub Actions ile sürekli güncelleniyor.",
      detail: "Portfolyomun tamamı tek bir statik sitede toplandı: ana sayfa, hakkımda zaman çizelgesi, proje detay sayfaları, iki dilli blog ve iletişim formu. Tüm içerik js/config.js üzerinden merkezi yönetiliyor — proje, SSS, referans ve video listeleri tek dosyadan besleniyor. SEO için Schema.org yapısal verisi, sitemap, robots.txt ve RSS feed'leri mevcut. YouTube videoları tıklayınca oynatılan hafif embed'lerle gösteriliyor; kanal RSS'i GitHub Action ile haftalık otomatik senkronize ediliyor. Animasyonlar IntersectionObserver tabanlı, prefers-reduced-motion destekli. Netlify Functions altyapısı hazır olduğundan form ve chatbot tek anahtarla aktifleşebiliyor.",
      tags: ["HTML/CSS/JS", "GitHub Pages", "SEO", "GitHub Actions", "İki Dilli"],
      image: "img/site/home.webp",
      tabs: [
        { label: "Ana Sayfa", images: ["img/site/home.webp"] },
        { label: "Projeler", images: ["img/site/projeler.webp"] },
        { label: "Blog", images: ["img/site/blog.webp"] }
      ],
      link: "https://selcukcodestr.github.io/devselcukyigit/",
      featured: false
    },
    {
      slug: "qwen4-testleri",
      period: "Aralık 2025 —",
      title: "Qwen4 Testleri — Yerel LLM Denemeleri",
      desc: "Qwen4-35B-A3B modelini llama.cpp ile kendi makinemde yerel olarak çalıştırıp test etme denemem. OpenAI uyumlu API sunucusu kurulumundan, ~390 token/sn'ye varan decode hızlarına kadar tam bir performans analizi.",
      detail: "Qwen4-35B-A3B modelini llama.cpp ile yerel olarak derleyip çalıştırdım ve OpenAI uyumlu bir API sunucusu olarak ayağa kaldırdım. Terminal loglarıyla detaylı bir performans analizi yaptım: decode (token üretimi) hızları ~290-390 token/sn arasında seyretti, prompt işleme ~200-290 token/sn hızıyla 8K+ context'i saniyeler içinde işledi. Antigravity IDE üzerinden interaktif testler yaparak çok adımlı görev planlama, web araştırma ve kod üretimi senaryolarını denedim; modelin gerçek dünya görevlerindeki hızını ve davranışını yakından gözlemledim. Test sırasında karşılaşılan sınırlamalar da belgelendi.",
      tags: ["llama.cpp", "Qwen4", "Yerel LLM", "Antigravity", "AI Test"],
      image: "img/qwen4-testleri/llamacpp-1.jpg",
      tabs: [
        { label: "llama.cpp", images: ["img/qwen4-testleri/llamacpp-1.jpg", "img/qwen4-testleri/llamacpp-2.jpg"] },
        { label: "Antigravity", images: ["img/qwen4-testleri/antigravity-1.jpg", "img/qwen4-testleri/antigravity-2.jpg", "img/qwen4-testleri/antigravity-3.jpg"], note: "Model, Antigravity IDE içinde mmproj (multimodal projeksiyon) dosyası sağlanmadığı için başlangıçta hata veriyordu; bu dosya olmadan model görsel işleme tarafında doğrulanamıyordu. Son yapılan iyileştirmeyle birlikte hız ciddi şekilde arttı: prompt işleme ~600-1075 token/sn seviyelerine çıkarken, üretimi yaklaşık 27-28 token/sn hızında devam ediyor (312 token'lık yanıt ~11 saniyede tamamlandı). Ekran görüntüsünde bu iyileştirmenin llama.cpp loglarına yansıması görülmekte." },
        { label: "Blender CGI — Akışkan Çikolata", video: "video/molten-chocolate.mp4", note: "Bu 30 saniyelik video, Blender'ın Python API'si ile tamamen kodla oluşturuldu: malzemeler, ışıklar, kamera ve çikolata akışı animasyonunun tamamı yazılımla üretildi. Sahne, Cycles render motoruyla 1280×720 çözünürlükte ve 24 fps hızında 720 kare olarak işlendi (64 örnek + gürültü azaltma). Her kare CPU'da yaklaşık 12-15 saniye sürdü; toplam render yaklaşık 2,5 saat tamamlandı ve kareler H.264 MP4 formatına kodlandı." }
      ],
      link: "",
      featured: false
    },
    {
      slug: "ocakbasi-restaurant",
      period: "Aralık 2026 —",
      title: "Ocakbaşı — Restaurant Tanıtım Sayfası",
      desc: "Restoranlar için tasarladığım tek sayfalık tanıtım sitesi demosu. Sıcak ve davetkâr bir tasarım diliyle menü tahtası, hakkında, galeri ve iletişim bölümlerini tek sayfada topluyor. Mobil uyumlu, bağımlılıksız ve hızlı yükleniyor; CC-BY lisanslı görseller atıflarıyla birlikte kullanıldı.",
      detail: "Ocakbaşı, restoran ve kafeler için hazırlanmış tek sayfalık bir tanıtım sitesi demosudur. Ziyaretçi sayfada menü tahtasını, hakkında hikâyeyi, fotoğraf galerisini ve iletişim bilgilerini bulur. Tasarım dili sıcak ve davetkârdır: koyu kahve zemin üzerine alev tonlu vurgular, Lora ve Archivo yazı tipleri. Teknik tarafta bağımlılıksız HTML/CSS/JS ile yazıldı; sayfa mobil uyumlu, hızlı yükleniyor ve smooth scroll ile reveal animasyonları içeriyor. Görseller CC-BY lisanslıdır ve lisans gereği atıfları sayfanın altında görünür. Menü kart sistemi, ortalama fiyat göstergeleri ve iletişim bölümü ile gerçek bir işletme sitesine dönüştürülmeye hazır bir iskelet sunar.",
      tags: ["HTML/CSS/JS", "Şablon Melezleme", "CC-BY", "Openverse", "Restaurant"],
      image: "img/restaurant/site-hero.webp",
      tabs: [
        { label: "Sayfa", images: ["img/restaurant/site-hero.webp", "img/restaurant/site-secim.webp", "img/restaurant/site-footer.webp"] },
        { label: "Menü", images: ["img/restaurant/site-menu-1.webp", "img/restaurant/site-menu-2.webp", "img/restaurant/site-menu-3.webp"] },
        { label: "Hakkında & Galeri", images: ["img/restaurant/site-hakkinda.webp", "img/restaurant/site-galeri.webp"] },
        { label: "Yorumlar & İletişim", images: ["img/restaurant/site-yorumlar.webp", "img/restaurant/site-iletisim.webp"] }
      ],
      link: "demo/ocakbasi/index.html",
      featured: false
    },
    {
      slug: "jelatin-foto",
      period: "Aralık 2026 —",
      title: "Jelatin — Analog Fotoğraf Demo Sitesi",
      desc: "Analog fotoğraf mağazası ve karanlık oda laboratuvarı için tasarladığım tek sayfalık demo. Film kataloğu, elle geliştirme fiyat tablosu, atölye hikâyesi ve kare galerisi tek sayfada; kararan kırmızı-safelight tasarım dili ve prosedürel film şeridi imzasıyla.",
      detail: "Jelatin, analog fotoğraf tutkunlarına hizmet veren bir mağaza + laboratuvar demosudur. Sayfa film kataloğunu (ISO/DX/POZ spec çipleri), C-41 ve B&W geliştirme fiyat tablosunu, üç adımlık süreç akışını ve kare galerisini içerir. Tasarım dili 'karanlık oda' konseptidir: koyu zemin üzerine kırmızı safelight parıltısı, asılı film şeridi ve makara halkası gibi prosedürel CSS imzaları. Tipografi Bricolage Grotesque + Archivo + Spline Sans Mono. Teknik tarafta bağımlılıksız HTML/CSS/JS; mobil uyumlu, prefers-reduced-motion destekli. Fiyatlar örnek aralık etiketlidir; yorum alanları YER TUTUCU rozetiyle dürüstçe boş bırakılmıştır.",
      tags: ["HTML/CSS/JS", "Tek Sayfa", "Openverse", "Analog Fotoğraf", "Demo"],
      image: "img/jelatin-foto/site-01.webp",
      tabs: [
        { label: "Hero & Katalog", images: ["img/jelatin-foto/site-01.webp", "img/jelatin-foto/site-02.webp"] },
        { label: "Laboratuvar", images: ["img/jelatin-foto/site-03.webp", "img/jelatin-foto/site-04.webp"] },
        { label: "Galeri & Yorumlar", images: ["img/jelatin-foto/site-05.webp", "img/jelatin-foto/site-06.webp"] },
        { label: "İletişim", images: ["img/jelatin-foto/site-07.webp"] }
      ],
      link: "demo/jelatin-foto/index.html",
      featured: false
    },
    {
      slug: "kare-cekim",
      period: "Aralık 2026 —",
      title: "Kare Çekim — Ürün Fotoğrafçılığı Demo Sitesi",
      desc: "e-ticaret satıcıları için ürün fotoğrafçılığı stüdyosu demosu. Beyaz zemin (RGB 255) spesifikasyonu, paket fiyatları, dört adımlık süreç ve viewfinder imzalı örnek kare galerisi; açık, stüdyo ışığı tasarım diliyle.",
      detail: "Kare Çekim, Trendyol/Hepsiburada/Amazon satıcılarına ürün fotoğrafçılığı hizmeti sunan bir stüdyo demosudur. Sayfa üç paketi (Tek Ürün/Set/Katalog), beyaz zemin + pazar yeri spec taahhüdünü, ürünün stüdyodan kareye dört adımını ve viewfinder köşeli örnek kare galerisini içerir. Tasarım dili açık ve stüdyo ışığındadır: kırık beyaz zemin, amber vurgu, viewfinder ve ışık kutusu prosedürel çizimleri. Tipografi Chivo + Instrument Sans. Teknik tarafta bağımlılıksız HTML/CSS/JS; mobil uyumlu, prefers-reduced-motion destekli. Fiyatlar örnek etiketlidir; galeri kareleri CC0/BY lisanslı örnek fotoğraflardır ve KAYNAK.md'de belgelenmiştir.",
      tags: ["HTML/CSS/JS", "B2B", "Ürün Fotoğrafçılığı", "Openverse", "Demo"],
      image: "img/kare-cekim/site-01.webp",
      tabs: [
        { label: "Hero & Paketler", images: ["img/kare-cekim/site-01.webp", "img/kare-cekim/site-02.webp"] },
        { label: "Süreç & Kareler", images: ["img/kare-cekim/site-03.webp", "img/kare-cekim/site-04.webp"] },
        { label: "SSS & Randevu", images: ["img/kare-cekim/site-05.webp", "img/kare-cekim/site-06.webp"] }
      ],
      link: "demo/kare-cekim/index.html",
      featured: false
    },
    {
      slug: "balonluk",
      period: "Aralık 2026 —",
      title: "Balonluk — Sokak Balon Sanatı Demo Sitesi",
      desc: "Doğum günü, nişan ve açılış etkinlikleri için sokak balon sanatı ve etkinlik eğlencesi demosu. Üç paket, üç adımlı akış ve balon işlerinden kare galerisi; krem zemin üzerine dört renkli palet ve balon kümesi imzasıyla.",
      detail: "Balonluk, sokak balon sanatı ve etkinlik eğlencesi sunan bir demo sitesi. Sayfa hizmet kartlarını, üç paketi (Küçük Kutlama/Aile Kutlaması/Büyük Etkinlik), 'fikri anlat → tarih ayır → etkinliğe gel' üç adımını ve balon işlerinden kare galerisini içerir. Tasarım dili neşeli ve sokaktır: krem zemin, mercan/deniz/ayçiçeği/üzüm dört renkli palet, prosedürel balon kümesi ve dalga geçişleri. Tipografi Baloo 2 + Nunito. Teknik tarafta bağımlılıksız HTML/CSS/JS; mobil uyumlu, prefers-reduced-motion destekli. Fiyatlar örnek etiketlidir; yorum alanı YER TUTUCU rozetiyle dürüstçe boş bırakılmıştır.",
      tags: ["HTML/CSS/JS", "Etkinlik", "Sokak Sanatı", "Openverse", "Demo"],
      image: "img/balonluk/site-01.webp",
      tabs: [
        { label: "Hero & Hizmetler", images: ["img/balonluk/site-01.webp", "img/balonluk/site-02.webp"] },
        { label: "Nasıl Çalışır & İşler", images: ["img/balonluk/site-03.webp", "img/balonluk/site-04.webp"] },
        { label: "Paketler & Yorumlar", images: ["img/balonluk/site-05.webp", "img/balonluk/site-06.webp"] },
        { label: "İletişim", images: ["img/balonluk/site-07.webp"] }
      ],
      link: "demo/balonluk/index.html",
      featured: false
    },
    {
      slug: "hatira-kutusu",
      period: "Aralık 2026 —",
      title: "Hatıra Kutusu — Analog Medya Dijitalleştirme Demo Sitesi",
      desc: "VHS bant, fotoğraf albümü ve kaset dijitalleştirme hizmeti demosu. Üç hizmet kartı, üç adımlı akış, örnek paketler ve 'geçmiş kayıtta' temasıyla; indigo zemin üzerine magenta-cyan retro vurgular.",
      detail: "Hatıra Kutusu, aile arşivlerini (VHS bantlar, albümler, kasetler) dijitalleştirme hizmeti sunan bir demo sitesi. Sayfa üç hizmet kartını (bant aktarımı, fotoğraf tarama, kaset MP3), 'kaset gelsin → aktarım → USB teslim' üç adımını, örnek paketleri ve 'bir bant her yıl biraz kaybolur' gerilik mesajını içerir. Tasarım dili retrospektiftir: indigo zemin, magenta + cyan VHS vurguları, prosedürel kaset SVG'si ve REC kayıttaki rozeti. Tipografi Unbounded + Archivo. Teknik tarafta bağımlılıksız HTML/CSS/JS; mobil uyumlu, prefers-reduced-motion destekli. Fiyatlar örnek aralık etiketlidir; yorum alanı YER TUTUCU rozetiyle boş bırakılmıştır.",
      tags: ["HTML/CSS/JS", "Dijitalleştirme", "Retro", "Openverse", "Demo"],
      image: "img/hatira-kutusu/site-01.webp",
      tabs: [
        { label: "Hero & Hizmetler", images: ["img/hatira-kutusu/site-01.webp", "img/hatira-kutusu/site-02.webp"] },
        { label: "Süreç & Önemli Kareler", images: ["img/hatira-kutusu/site-03.webp", "img/hatira-kutusu/site-04.webp"] },
        { label: "Paketler & İletişim", images: ["img/hatira-kutusu/site-05.webp", "img/hatira-kutusu/site-06.webp"] }
      ],
      link: "demo/hatira-kutusu/index.html",
      featured: false
    }
  ],

  /* --- Sık Sorulan Sorular (ana sayfada görünür) --- */
  faq: [
    {
      q: "Proje ne kadar sürede tamamlanır?",
      a: "Projenin kapsamına göre değişir. Basit tanıtım siteleri 1-2 hafta, özel yazılım ve oyun projeleri birkaç ay sürebilir. İlk görüşmede net bir takvim çıkarılır."
    },
    {
      q: "Fiyatlandırma nasıl çalışıyor?",
      a: "Paketlerimize göre başlangıç fiyatları: landing page 1.500 TL'den, AI otomasyon 5.000 TL'den, e-ticaret mağaza 8.000 TL'den, Android uygulama dönüşümü 10.000 TL'den başlar. Büyük ölçekli ve özel projeler için teklif üzerinden ilerliyoruz. Öğrenci ve küçük işletmelere indirim mevcuttur — net fiyat için WhatsApp'tan yazın veya teklif formu doldurun."
    },
    {
      q: "Revizyon hakkı var mı?",
      a: "Evet. Proje süresince makul revizyonlar fiyata dahildir; kapsam değişiklikleri ayrıca değerlendirilir."
    },
    {
      q: "Yayınlama ve domain desteği sağlıyor musunuz?",
      a: "Evet. Domain kayıt, hosting kurulumu ve yayınlama sürecini de üstlenebilirim."
    },
    {
      q: "Uzaktan mı çalışıyorsunuz?",
      a: "Evet, tamamen uzaktan çalışıyorum. İletişim WhatsApp, e-posta veya online toplantılarla yürür."
    }
  ],

  /* --- Referanslar / Müşteri Yorumları --- */
  // Gerçek yorumlarınızı ekleyin; boş bırakırsanız bölüm gizlenir.
  // Örnek:
  // { quote: "Yorum metni...", author: "Ad Soyad", role: "Şirket / Proje" }
  testimonials: [],

  /* --- AI Chatbot --- */
  chatbot: {
    enabled: true,
    name: "Asistan",
    welcome: "Merhaba! Size nasıl yardımcı olabilirim? Ürünlerim, projelerim veya teklif hakkında soru sorabilirsiniz.",
    // Chatbot'un bileceği site bilgisi (otomatik RAG — buraya yazdıklarınız
    // asistanın cevaplarının temeli olur. Hizmet/fiyat bilgisi ekleyin.)
    knowledge: `
Hizmet paketleri: Landing Page Paketi 1.500 TL'den (1-2 günde teslim), AI Otomasyon & Bot 5.000 TL'den, E-Ticaret Başlangıç 8.000 TL'den, Web→Android Dönüşüm 10.000 TL'den (Play Store yayınlama dahil).
Teklif almak için ziyaretçiler iletişim formunu doldurabilir veya WhatsApp üzerinden yazabilir.
Öğrenci ve küçük işletmelere indirim mevcut. Büyük ölçekli özel projeler için teklif üzerinden görüşülür.
`,
    // Fiyat aralıkları hakkında genel bilgi verebilmesi için örnek:
    // "Web siteleri genelde X-Y TL aralığındadır."
    priceInfo: "Landing page 1.500 TL'den, AI otomasyon 5.000 TL'den, e-ticaret mağaza 8.000 TL'den, Android uygulama dönüşümü 10.000 TL'den başlıyor. Kesin fiyat için WhatsApp'tan yazabilirsiniz."
  },

  /* --- Analitik --- */
  analytics: {
    // Google Analytics 4 ölçüm ID'niz (G-XXXXXXXXXX). Boşsa takip çalışmaz.
    gaId: "G-66X8NGH4K0"
  }
};
