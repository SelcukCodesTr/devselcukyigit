/* ============================================================
   SITE AYARLARI — İçeriğinizi buradan yönetin.
   Buradaki bilgileri değiştirdiğinizde tüm site güncellenir.
   ============================================================ */

const SITE = {

  /* --- Genel --- */
  name: "Selçuk YİĞİT",          // Örn: "Ahmet Yılmaz"
  title: "Yazılım & Ürün Geliştirme",
  tagline: "Fikirlerinizi hayata geçiren ürünler geliştiriyorum.",
  domain: "https://selcukcodestr.github.io/devselcukyigit/",

  /* --- İletişim --- */
  email: "selcuk.dev.tr@gmail.com",
  phone: "+90 546 473 86 28",
  whatsapp: "905464738628",          // Ülke kodu + numara, + ve boşluk yok
  address: "Osmaniye, Türkiye",

  /* --- Sosyal Medya (boş bıraktığınız linkler görünmez) --- */
  socials: {
    linkedin: "https://linkedin.com/in/kullaniciadi",
    instagram: "https://instagram.com/kullaniciadi",
    github: "https://github.com/kullaniciadi",
    x: "https://x.com/kullaniciadi",
    youtube: "https://www.youtube.com/@selcukcodes"
  },

  /* --- YouTube --- */
  youtube: {
    // "auto": kanal ID'nizi girerseniz en son videolar otomatik gelir.
    // "manual": false yapıp videoId listesi girerseniz seçtikleriniz gösterilir.
    auto: false,   // RSS tarayıcıdan okunamıyor (CORS); videoIds kullanılıyor
    channelId: "UC1osc34xfn25nQWS-GTEjig",
    // Kanalınızın son videoları (youtube.com/@selcukcodes → video linklerindeki ID'ler)
    videoIds: [
      "vvyPBfWGLVA",  // Marjio ile Profesyonel E-Ticaret Deneyimi // DİGGO
      "z6gYV_PpxQg",  // ChatGPT Claude ve Gemini Maliyetsiz Üretim: Marjio
      "JAHIXwv-mHg",  // Ücretsiz Yapay Zeka Geliştirmek
      "Ly4sDgWnafU",  // Kendi AI Asistanım: JarvisCore İlk Demosu
      "vddAHA8wPDE",  // Web Tabanlı Uzay RPG Mimari Anatomisi
      "l_bVrJwP4bM"   // HTML & CSS Animation Tasarım
    ]
  },

  /* --- İstatistikler (ana sayfada gösterilir) --- */
  stats: [
    { value: "4+",    label: "Tamamlanan Proje" },
    { value: "2+",    label: "Yıl Deneyim" },
    { value: "1100+", label: "Otomatik Test" },
    { value: "1",     label: "Google Play Oyunu" }
  ],

  /* --- Hizmetler / Ürünler (ana sayfa + teklif formunda kullanılır) --- */
  services: [
    { icon: "💻", title: "Web Sitesi Geliştirme", desc: "Kurumsal siteler, e-ticaret, landing page'ler." },
    { icon: "📱", title: "Mobil Uygulama",       desc: "Android için native/hibrit uygulamalar." },
    { icon: "🤖", title: "Yapay Zeka Çözümleri", desc: "Chatbot, otomasyon ve AI entegrasyonları." },
    { icon: "⚙️", title: "Özel Yazılım",         desc: "İş süreçlerinize özel yazılım ve API geliştirme." }
  ],

  /* --- Projeler (projeler.html + ana sayfa vitrini) --- */
  // "image": kartta görünen görsel. "link": canlı site/mağaza linki.
  // "tabs": proje kartındaki "Görüntüleri Gör" butonuyla açılan sekmeli
  //   galeri. Her sekme: { label: "Sekme Adı", images: ["img/...", ...] }
  //   Kendi ekran görüntülerinizi ekleyip sekme adlarını değiştirebilirsiniz.
  projects: [
    {
      slug: "diggo-storefront",
      title: "Diggo Storefront",
      desc: "Diggo markası için geliştirdiğim tam özellikli e-ticaret vitrini. Next.js + TypeScript ile ürün kataloğu, interaktif 3D ürün görüntüleyici, sepet ve ödeme akışı, müşteri hesapları ve ürün yönetimli admin paneli içeriyor. SQLite/PostgreSQL veritabanı desteği ve S3 uyumlu dosya depolama ile production'a hazır.",
      detail: "Diggo'nun kendi online mağazası olarak tasarlanan bu proje, ayakkabı ve genel ürün kataloğunu tek çatı altında topluyor. Next.js App Router ve TypeScript ile geliştirildi; ürünler JSON'dan SQLite/PostgreSQL'e seed edilen bir veritabanında tutuluyor. Müşteriler kayıt olup giriş yapabiliyor, sepet ve ödeme akışını tamamlayabiliyor. Admin paneli üzerinden ürün ekleme/düzenleme, stok ve kampanya yönetimi yapılıyor. Ürün görsellerine ek olarak gerçek GLB 3D modeller yüklenebiliyor ve interaktif ürün görüntüleyici ile sergileniyor — prosedürel geometri gerçek modelmiş gibi sunulmuyor. Dosya depolama S3 uyumlu bir soyutlamayla yapılıyor; tek komutla production'a alınabilir.",
      tags: ["Next.js", "TypeScript", "SQLite/PostgreSQL", "E-Ticaret"],
      image: "img/diggo/home.png",
      tabs: [
        { label: "Mağaza", images: ["img/diggo/home.png", "img/diggo/products.png", "img/diggo/new-arrivals.png"] },
        { label: "Ürün & Sepet", images: ["img/diggo/product-detail.png", "img/diggo/cart.png"] },
        { label: "Deneyimler", images: ["img/diggo/3d.png", "img/diggo/contact.png"] }
      ],
      link: "",
      featured: true
    },
    {
      slug: "jarviscore",
      title: "JarvisCore — Yerel AI Çalışma Ortamı",
      desc: "Kendi bilgisayarımda çalışan, yerel dil modelleriyle yazılım geliştiren kişisel yapay zekâ ajanı. FastAPI backend + masaüstü arayüzü; kod yazma, test çalıştırma ve proje takibini sohbet üzerinden yapar. Değiştirilemez politika motoru ve onay sistemiyle her etki kayıt altına alınır (~1100 test).",
      detail: "JarvisCore, tamamen yerel çalışan bir AI ajan platformu. llama.cpp tabanlı modellerle sohbet üzerinden yazılım planlama, kod yazma, test çalıştırma ve proje takibi yapıyor. FastAPI backend + pywebview/tek-sayfa web arayüzüyle hem masaüstü hem tarayıcıdan kullanılabiliyor. En dikkat çekici yanı güvenlik mimarisi: finansal sistemlere erişim değiştirilemez şekilde yasak, her eylem politika motoru ve günlük (journal) kaydından geçiyor, onaylar öğrenilerek tekrarlanan işlemler otomatikleşiyor ama hard-coded sınırlar her zaman duruyor. Atomik kayıt, iş defteri ve dayanıklılık prensipleriyle çökme sonrası durum kaybolmuyor. ~1146 otomatik test ile doğrulanıyor.",
      tags: ["Python", "FastAPI", "LLM", "llama.cpp", "Masaüstü Uygulama"],
      image: "img/jarviscore/app.png",
      tabs: [
        { label: "Genel Bakış", images: ["img/jarviscore/app.png"] },
        { label: "Tam Arayüz", images: ["img/jarviscore/app-full.png"] }
      ],
      link: "https://github.com/SelcukCodesTr/JarvisCore",
      featured: true
    },
    {
      slug: "yildizsavar",
      title: "Yıldızsavar: Space Shooter",
      desc: "Google Play'de yayınladığım Android uzay nişancı oyunu. Filonu kur, düşman dalgalarını yok et, gerçek zamanlı açık artırmalara katıl ve klanlar halinde küresel sıralamada yarış. Pasif gelir sistemi ve komutan gelişim ağacı ile idle RPG deneyimi. Firebase altyapısı, AdMob ve 32 ekran görüntülü mağaza sayfası.",
      detail: "Yıldızsavar, Android için sıfırdan geliştirdiğim ve Google Play'de yayınladığım bir uzay nişancı RPG'si. Oyuncu küçük bir savaş gemisiyle başlar; silah, jeneratör ve modül slotlarına stratejik ekipman yerleştirerek Anubis, Odin, Marduk ve Typhon gibi elit savaş gemilerinin kilidini açar. 45 dakikalık gerçek zamanlı açık artırma turları, 2× hasar / 3× kalkan gibi savaş güçlendirmeleri, komutan seviye atlama ve yetenek ağacı, klan sistemi ve küresel liderlik tablosu içeriyor. Oyundan çıkıldığında filonun pasif gelir üretmesiyle idle mekanik sunuyor. Firebase Authentication, Firestore, Analytics ve AdMob entegrasyonlarıyla canlı servisler üzerinde çalışıyor.",
      tags: ["Android", "Oyun Geliştirme", "Firebase", "AdMob"],
      image: "img/yildizsavar/ss1.png",
      tabs: [
        { label: "Oyun İçi Görüntüler", images: [
          "img/yildizsavar/ss1.png", "img/yildizsavar/ss2.png", "img/yildizsavar/ss3.png",
          "img/yildizsavar/ss4.png", "img/yildizsavar/ss5.png", "img/yildizsavar/ss6.png",
          "img/yildizsavar/ss7.png", "img/yildizsavar/ss8.png"
        ]}
      ],
      link: "https://play.google.com/store/apps/details?id=com.yildizsavar.game",
      landing: "yildizsavar.html",
      featured: true
    },
    {
      slug: "english-word-rally",
      title: "English Word Rally",
      desc: "Oyunlaştırılmış İngilizce öğrenme uygulaması. Kısa dersler, günlük hedefler, XP ve lig sistemi, sesli pratik, mağaza ve profil takibi ile düzenli İngilizce çalışma alışkanlığı kazandırıyor. Firebase altyapısı üzerinde yayınlandı.",
      detail: "English Word Rally, Duolingo tarzı oyunlaştırmayla İngilizce öğreten bir web uygulaması. Kullanıcılar kısa derslerle kelime eşleştirme, dinleme ve konuşma pratikleri yapıyor; her ders XP kazandırıyor, günlük hedefler seriyi canlı tutuyor ve lig tablosunda diğer öğrenenlerle yarışılıyor. Ek olarak tekrar modülü, mağaza, profil ve seviye sistemi içeriyor. Tamamen tarayıcıda çalışıyor; kurulum gerektirmeden Firebase Hosting üzerinden yayında.",
      tags: ["JavaScript", "Firebase", "Web Uygulaması", "Eğitim Teknolojisi"],
      image: "img/wordrally/home.png",
      tabs: [
        { label: "Ana Sayfa", images: ["img/wordrally/home.png"] },
        { label: "Ders", images: ["img/wordrally/lesson.png"] },
        { label: "Öğren", images: ["img/wordrally/learn.png"] },
        { label: "Mağaza", images: ["img/wordrally/shop.png"] },
        { label: "Profil", images: ["img/wordrally/profile.png"] },
        { label: "Mobil", images: ["img/wordrally/mobile.png"] }
      ],
      link: "https://english-word-rally.web.app",
      featured: true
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
      a: "Her proje kapsamına göre fiyatlandırılır. Genel aralıklar: tanıtım web sitesi 15.000-40.000 TL, kurumsal/e-ticaret sitesi 40.000-120.000 TL, özel yazılım ve oyun projeleri 100.000 TL ve üzeri. Net fiyat için teklif formu doldurun."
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
Hizmetler: Web sitesi geliştirme, mobil uygulama, yapay zeka çözümleri, özel yazılım.
Teklif almak için ziyaretçiler iletişim formunu doldurabilir veya WhatsApp üzerinden yazabilir.
Proje süreleri ve fiyatlar projeye göre değişir; kesin bilgi için teklif formu doldurulmalıdır.
`,
    // Fiyat aralıkları hakkında genel bilgi verebilmesi için örnek:
    // "Web siteleri genelde X-Y TL aralığındadır."
    priceInfo: ""
  },

  /* --- Analitik --- */
  analytics: {
    // Google Analytics 4 ölçüm ID'niz (G-XXXXXXXXXX). Boşsa takip çalışmaz.
    gaId: "G-66X8NGH4K0"
  }
};
