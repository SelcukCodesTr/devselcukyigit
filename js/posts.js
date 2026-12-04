/* Blog yazıları — her yazı bir nesne.
   content: HTML olarak yazılır (paragraf için <p>, başlık için <h2> vb.)
   Yeni yazı eklemek için listeye yeni bir nesne ekleyin. */

const POSTS = [
  {
    slug: "jarviscore-yerel-ai-ajan",
    title: "JarvisCore: Kendi Bilgisayarımda Çalışan Yapay Zekâ Ajanı",
    date: "2026-12",
    category: "Yapay Zeka",
    readingTime: 4,
    excerpt: "Yerel dil modelleriyle kod yazan, test eden ve proje takip eden kişisel AI çalışma ortamımı nasıl geliştirdiğimi anlatıyorum.",
    content: `
<p>Merhaba, ben Selçuk. Bu yazıda size en sevdiğim projemi anlatmak istiyorum: <strong>JarvisCore</strong> — kendi bilgisayarımda çalışan, yerel yapay zekâ modelleriyle yazılım geliştiren kişisel bir ajan platformu.</p>
<h2>Neden yerel?</h2>
<p>Bulut tabanlı AI asistanları hızlı ama sınırlı. Ben tam tersini istedim: modellerim ve verilerim benim makinemde kalsın, hiçbir şey dışarı çıkmasın. llama.cpp tabanlı yerel modellerle bu mümkün oldu.</p>
<h2>Mimari</h2>
<p>JarvisCore bir FastAPI backend + tek sayfalık web arayüzünden oluşuyor. Hem masaüstü (pywebview) hem tarayıcıdan çalışabiliyor. Sohbet üzerinden proje planlama, kod yazma, test çalıştırma ve takip yapıyor — yani bir nevi "kendi kendine yazılım geliştiren" bir sistem.</p>
<h2>En kritik parça: güvenlik</h2>
<p>Bir AI ajanının keyfi komut çalıştırması tehlikeli. Bu yüzden JarvisCore'da değiştirilemez bir kural var: <strong>her etki politika motorundan ve günlük kaydından geçmek zorunda.</strong> Finansal sistemlere erişim kesin yasak, tekrarlanan onaylar öğrenilip otomatikleşse bile hard-coded sınırlar her zaman duruyor. Yaklaşık 1146 otomatik test ile doğrulanan bir sistem.</p>
<h2>Sonuç</h2>
<p>Proje açık kaynak olarak GitHub'da: <a href="https://github.com/SelcukCodesTr/JarvisCore">SelcukCodesTr/JarvisCore</a>. İsterseniz inceleyebilir, hatta kendi makinenizde çalıştırabilirsiniz.</p>
`
  },
  {
    slug: "yildizsavar-play-store",
    title: "Yıldızsavar: Sıfırdan Play Store'a Bir Oyun",
    date: "2026-07",
    category: "Oyun",
    readingTime: 5,
    excerpt: "Uzay temalı mobil oyunumun fikrinden Google Play yayınına kadar olan süreci: filo kurma, açık artırma ekonomisi ve yayın sürecinde öğrenilenler.",
    content: `
<p>Merhaba, ben Selçuk. Bu yazıda ilk mobil oyunum <strong>Yıldızsavar: Space Shooter</strong>'ı Google Play'e nasıl taşıdığımı anlatıyorum. Oyun ücretsiz, <code>com.yildizsavar.game</code> paketiyle yayında.</p>
<h2>Oyun ne?</h2>
<p>Klasik uzay shooter temeli üzerine kurulu ama asıl farkı ekonomi sisteminde: düşman gemileri galaksada dolaşırken <strong>açık artırmaya</strong> çıkıyorsunuz. Filo kuruyor, güçlendirmeler alıyor, klanlar kurup pasif gelir kazanıyorsunuz. Yani sadece nişan almak değil, strateji de var.</p>
<h2>Teknik taraf</h2>
<p>Oyun mobil öncelikli bir web tabanlı motorla geliştirildi, Android için paketlendi. Google Play'in güncel gereksinimlerini (hedef SDK, veri güvenliği formu, içerik derecelendirmesi) tamamlamak yayın sürecinin en zaman alan kısmı oldu — özellikle veri güvenliği anketi ilk seferde biraz düşündürdü.</p>
<h2>Yayın süreci</h2>
<p>Play Console'da geliştirici hesabı açıp mağaza sayfasını hazırladım: ikon, ekran görüntüleri, kısa ve uzun açıklama, PEGI derecelendirmesi. İlk inceleme birkaç gün sürdü; sonrasında güncellemeler çok daha hızlı onaylanıyor.</p>
<h2>Dersler</h2>
<p>En büyük ders: mağaza görselleri oyunun kendisi kadar önemli. 8 ekran görüntüsünü özenle seçip koyunca indirme oranı belirgin arttı. Oyun sayfasına göz atmak isterseniz: <a href="https://play.google.com/store/apps/details?id=com.yildizsavar.game">Google Play</a>.</p>
`
  },
  {
    slug: "english-word-rally",
    title: "English Word Rally: Oyunlaştırılmış İngilizce Öğrenme",
    date: "2026-11",
    category: "Eğitim Teknolojisi",
    readingTime: 4,
    excerpt: "Duolingo tarzı oyunlaştırma ile İngilizce öğreten web uygulamamı Firebase üzerinde nasıl geliştirdiğimi anlatıyorum: dersler, XP, ligler ve sesli pratik.",
    content: `
<p>Ben Selçuk. Bu yazıda <a href="https://english-word-rally.web.app">English Word Rally</a> projemi anlatıyorum — tarayıcıda çalışan, oyunlaştırılmış İngilizce öğrenme uygulaması.</p>
<h2>Fikir</h2>
<p>Dil öğrenmek sıkıcı olabiliyor. Çözüm olarak Duolingo'nun kanıtladığı modeli uyguladım: kısa dersler, XP ödülleri, günlük hedefler, seri (streak) takibi ve lig tablosunda rekabet. Ama her şey tarayıcıda, kurulum gerektirmeden.</p>
<h2>Özellikler</h2>
<p>Uygulamada dil seçimi, seviye belirleme, günlük hedef ayarı var. Ana ekranda dersler, tekrar modülü, mağaza ve profil bulunuyor. Sesli pratik ve kelime eşleştirme egzersizleri içeriyor; ilerleme Firebase'de saklanıyor.</p>
<h2>Teknik</h2>
<p>Frontend tamamen vanilla JavaScript ile yazıldı — framework bağımlılığı yok, yükleme anında açılıyor. Backend olarak Firebase kullanıldı: Hosting ile yayın, kimlik doğrulama ve ilerleme verisi için bulut servisleri. Toplamda sıfır maliyetle yayınlandı.</p>
<h2>Neden önemli?</h2>
<p>Bu proje benim için "küçük ama tam" bir ürün: fikirden yayına kendi başıma, tasarımdan deploy'a kadar. Freelance işlerimde de müşterilere aynı hızda teslim edebildiğimi kanıtladı.</p>
`
  },
  {
    slug: "diggo-storefront",
    title: "Diggo Storefront: Modern E-Ticaret Deneyimi",
    date: "2026-12",
    category: "Web Geliştirme",
    readingTime: 3,
    excerpt: "Next.js tabanlı, 3D ürün görüntüleyici ve akıcı sepet deneyimi içeren e-ticaret storefront projesini nasıl inşa ettiğimi anlatıyorum.",
    content: `
<p>Merhaba, ben Selçuk. Bu yazıda e-ticaret tarafındaki çalışmamı anlatıyorum: <strong>Diggo Storefront</strong>.</p>
<h2>Hedef</h2>
<p>Modern bir e-ticaret sitesinin tüm akışını baştan yazmak: ürün listeleme, detay sayfası, sepet ve checkout. Tasarımda hız ve görsel kalite ön planda — ürünler hızlı yüklenmeli, arayüz gözü yormamalı.</p>
<h2>Öne çıkanlar</h2>
<p>Next.js ile sunucu tarafı render ve statik optimizasyonlar kullandım. Ürün detayında <strong>3D görüntüleyici</strong> denemesi yaptım — müşterinin ürünü döndürüp inceleyebilmesi için. Sepet deneyimi akıcı ve animasyonlu; mobil görünüm ayrı özenle tasarlandı.</p>
<h2>Süreç</h2>
<p>Proje iteratif geliştirildi: önce vitrin ve listeleme, sonra ürün detay ve sepet, en son checkout ve iletişim akışları. Her adımda responsive kontrol yapıldı.</p>
<p>Projenin ekran görüntülerini <a href="https://selcukcodestr.github.io/devselcukyigit/projeler.html">projeler sayfamda</a> inceleyebilirsiniz.</p>
`
  },
  {
    slug: "web-tabanli-uzay-rpg-mimari",
    title: "Web Tabanlı Uzay RPG'sinin Arkasındaki Mimari",
    date: "2026-06",
    category: "Oyun",
    readingTime: 5,
    excerpt: "Yıldızsavar'ın web tabanlı motoru nasıl çalışıyor? Canvas render, durum yönetimi, Firebase senkronizasyonu ve mobil paketleme sürecini anlatıyorum.",
    content: `
<p>Merhaba, ben Selçuk. Bu yazıda <strong>Yıldızsavar: Space Shooter</strong>'ın teknik tarafına bakıyoruz — oyun hem web'de oynanıyor hem de aynı kod tabanından Android'e paketleniyor.</p>
<h2>Neden web tabanlı motor?</h2>
<p>Oyun motoru (Unity/Godot) yerine web teknolojileri seçtim çünkü: tek kod tabanı web + mobil, hızlı iterasyon, ve JavaScript bilgimi doğrudan kullanabilme. Oyun Canvas API üzerine kurulu; render döngüsü <code>requestAnimationFrame</code> ile, varlıklar basit state nesneleriyle yönetiliyor.</p>
<h2>Durum yönetimi</h2>
<p>Oyunun tüm durumu (filo, kaynaklar, açık artırma turları, klan verisi) tek bir store nesnesinde tutuluyor. UI katmanı bu store'a subscribe oluyor — React'siz, vanilla JS ile küçük bir pub/sub yazdım. Bu sayede render mantığı oyun mantığından tamamen ayrıldı.</p>
<h2>Çevrimiçi senkronizasyon</h2>
<p>Açık artırma ve klan sıralaması gerçek zamanlı veri istiyor. Firebase Firestore ile snapshot listener'ları kullanıyorum: sunucu tarafında yazılan her değişiklik tüm oyunculara anında yansıyor. Kimlik doğrulama Firebase Auth ile.</p>
<h2>Mobil paketleme</h2>
<p>Aynı web build'i Capacitor/TWA ile Android'e sarıldı; dokunmatik kontroller ve tam ekran desteği eklendi. Play Store'a tek paketle çıktık.</p>
<h2>Ders</h2>
<p>Web tabanlı oyun motoru indie projeler için şaşırtıcı derecede yeterli — hem de dağıtım maliyeti sıfır. Denemek isteyenlere öneririm.</p>
`
  },
  {
    slug: "ucretsiz-yapay-zeka-gelistirme",
    title: "Ücretsiz Yapay Zekâ ile Geliştirme: Maliyet Sıfır Rehberi",
    date: "2026-05",
    category: "Yapay Zeka",
    readingTime: 4,
    excerpt: "ChatGPT, Claude ve Gemini'nin ücretsiz katmanlarıyla neler yapılabilir? API'siz başlayıp ücretsiz katmanlara geçişin gerçekçi yol haritası.",
    content: `
<p>Selçuk burada. Son aylarda sık sorulan soruyu yanıtlayayım: <strong>"Yapay zekâ ile geliştirme para ister mi?"</strong> Kısa cevap: hayır, başlamak için para gerekmez.</p>
<h2>Üç büyük ücretsiz katman</h2>
<p>ChatGPT, Claude ve Gemini'nin hepsinin ücretsiz sohbet arayüzleri var ve günlük limitlerle oldukça cömert. Kod yazma, hata ayıklama, mimari danışmanlık için bunlar fazlasıyla yeterli.</p>
<h2>API tarafı</h2>
<p>Uygulamanıza AI eklemek isterseniz durum farklı: API kullanımı ücretli. Ama Google Gemini'nin ücretsiz API katmanı var (günlük istek limitli) — chatbot ve küçük otomasyonlar için ideal. Benim bu sitedeki asistan da o ücretsiz katmanla çalışacak şekilde tasarlandı.</p>
<h2>Yerel alternatif</h2>
<p>Daha da ötesi: JarvisCore projemde olduğu gibi llama.cpp tabanlı modelleri kendi bilgisayarınızda çalıştırabilirsiniz — sınırsız, tamamen ücretsiz, verileriniz cihazınızdan çıkmaz. Donanımınız yeterliyse en güçlü seçenek bu.</p>
<h2>Pratik öneri</h2>
<p>Öğrenme yolculuğunuzda önce ücretsiz sohbet arayüzlerini kullanın, projeye dönüştüğünüzde Gemini ücretsiz API'sine geçin, ciddi kullanımda yerel modellere bakın. Bu sırayla maliyet sıfırdan başlayıp istediğiniz noktada durabilirsiniz.</p>
`
  },
  {
    slug: "html-css-animasyon-tasarimi",
    title: "HTML & CSS Animasyon Tasarımı: Sıfır Kütüphane",
    date: "2026-04",
    category: "Web Geliştirme",
    readingTime: 3,
    excerpt: "GSAP'siz, kütüphanesiz animasyon: CSS transition, keyframes ve IntersectionObserver ile modern scroll animasyonları nasıl yapılır?",
    content: `
<p>Ben Selçuk. Bu yazıda kütüphane kullanmadan animasyon yapmayı anlatıyorum — bu sitenin kendisi de bu tekniklerle çalışıyor.</p>
<h2>Temel araçlar</h2>
<p>Üç şey yeterli: <strong>CSS transitions</strong> (hover ve state değişimleri), <strong>CSS keyframes</strong> (sürekli animasyonlar) ve <strong>IntersectionObserver</strong> (scroll ile tetiklenen giriş animasyonları).</p>
<h2>Pattern: scroll reveal</h2>
<p>Elementlere başlangıçta <code>opacity:0</code> ve hafif bir <code>transform</code> verilir. IntersectionObserver element görünür alana girince <code>.visible</code> sınıfı eklenir, transition animasyonu oynatır. Performans dostu çünkü sadece görünür elementler animasyona girer.</p>
<h2>Dikkat edilecekler</h2>
<p>Animasyonları abartmayın — 40-60px kayma ve 0.4-0.6s süre modern sitelerde ideal. <code>translateX</code> ile yan girişler yatay scrollbar riski taşır; <code>overflow-x: clip</code> ile koruyun. Ve mutlaka <code>prefers-reduced-motion</code> medya sorgusunu ekleyin; hareket hassasiyeti olan kullanıcılar için animasyonları kapatın.</p>
<h2>Sonuç</h2>
<p>Basit animasyonlar için kütüphane gereksiz — CSS + birkaç satır JS ile akıcı, hafif ve bakımı kolay sonuç alınır. Bu sitenin kaynak kodunu inceleyerek örnekleri görebilirsiniz.</p>
`
  }
];
