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
  }
];
