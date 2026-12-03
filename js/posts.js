/* Blog yazıları — her yazı bir nesne.
   content: HTML olarak yazılır (paragraf için <p>, başlık için <h2> vb.)
   Yeni yazı eklemek için listeye yeni bir nesne ekleyin. */

const POSTS = [
  {
    slug: "jarviscore-yerel-ai-ajan",
    title: "JarvisCore: Kendi Bilgisayarımda Çalışan Yapay Zekâ Ajanı",
    date: "2025-11",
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
    date: "2025-09",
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
    date: "2025-08",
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
    date: "2025-07",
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
  }
];
