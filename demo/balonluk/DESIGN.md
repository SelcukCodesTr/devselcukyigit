# DESIGN.md — "Balonluk" Tasarım Sistemi

> Niş demosu · Sokak balon sanatı & etkinlik eğlencesi
> Creative North Star: **"Bayram Halkası"** — krem zemin üzerine kurilmiş dört canlı renk,
> yuvarlak formlar, zıplayan hareket. Neşeli ama tasarımcı disipline bağlı:
> sınırlı palet, rastgele confetti YOK, rainbow kaosu YOK.

## Palet (sınırlı dörtlü + zeminler)

| Rol | Ad | HEX |
|---|---|---|
| Zemin | krem | `#FFF9EF` |
| Bant zemin | şeftabi bant | `#FDEEDC` |
| Metin | kakao | `#33261A` |
| İkincil metin | sütlü kakao | `#7A6A58` |
| Aksan 1 | mercan | `#FF6B5C` (koyu: `#E14E3F`) |
| Aksan 2 | deniz | `#21B9AA` (koyu: `#189A8E`) |
| Aksan 3 | ayçiçeği | `#FFC53D` |
| Aksan 4 | üzüm | `#8B5FC7` |

Kural: her bölümde en fazla iki aksan renk birlikte; dörtlü yalnızca ilerleme
çubuğunda ve balon kümesinde birlikte görünür.

## Tipografi

- Display: **Baloo 2** 600–700 (yuvarlak, neşeli, başlıklar)
- Gövde: **Nunito** 400/600/700 (sıcak, okunaklı)
- Kaynak: Google Fonts, `display=swap`, `subset=latin-ext`
- Başlık ölçeği: `clamp(2.3rem, 4.6vw, 3.9rem)` (hero) / `clamp(1.7rem, 3vw, 2.4rem)` (bölüm)

## İmza öğeler

1. **SVG balon kümesi** — hero'da 6 süzülen balon (mercana/deniz/ayçiçeği/üzüm
   döngüsü). Animasyon transform-only (`suzul-a/b/c`, `transform-box:fill-box`),
   reduced-motion'da tamamen durur. `js/balonlar.js` yalnızca imleç paralaksı
   ekler (`--egim-x/--egim-y`), webdriver/reduced-motion'da devre dışı.
2. **Yuvarlak kartlar** — 24px radius (`hizmet-kart`, `paket-kart`, `adim`,
   `is-kutu`, `yorum-kutu`, `iletisim-kart`).
3. **Hap butonlar** — `border-radius:999px`, dolgu/hat/hap-ice üç varyant.
4. **Dalga ayraçlar** — SVG `viewBox="0 0 1440 64"`, hero→hizmetler (bant dalgası)
   ve yorumlar→iletişim (krem dalgası, kakao zeminin üstünde).
5. **Bayram halkası ilerleme çubuğu** — dört renk yatay gradyan, 6s akış.
6. **İletişim finali** — kakao gece zemin + mercan/üzüm radyal haleler; sayfanın
   tek koyu bloğu, festival akşamı hissi.

## Bölüm akışı

hero (balon kümesi) → hizmetler (3 paket kartı, örnek TL) → nasıl çalışır
(3 adım + ok ayraçları) → işler galerisi (6 fotoğraf, DEMO rozetli) → paket
fiyatları (3 kart, "En çok istenen" vurgulu) → yorumlar (YER TUTUCU) → iletişim
+ WhatsApp CTA → footer.

## Hareket ve erişilebilirlik

- Hero girişi: **transform-only** (`yukari-kay`, `kelime-acilir`, `kayarak-gel`);
  opacity asla 0'a düşürülmez. Opacity animasyonu yalnızca `.reveal`
  (sayfa-sonu bölümleri) için.
- Tüm animasyonların reduced-motion karşılığı: `css/hareket.css` içinde
  `@media (prefers-reduced-motion:reduce)` — animasyon/transition kapanır,
  `.reveal` içeriği görünür kalır, balon kümesi sabitlenir.
- `:focus-visible` → 3px mercan (`#FF6B5C`) outline, 3px offset.
- Scroll-reveal: IntersectionObserver; webdriver/reduced-motion'da her şey
  anında görünür (`js/gorunurluk.js`).

## Dürüstlük kuralları (demo)

- Her fiyat bloğunda **"DEMO · fiyatlar örnek"** etiketi; üst şeritte demo rozeti.
- Sahte yorum, sahte müşteri, sahte istatistik YOK — yorumlar bölümü yer tutucu.
- Galeri karelerinde `DEMO` rozeti + anlamlı Türkçe `alt` + `loading="lazy"`.
- İletişim bilgileri gerçek ve herkese açık portfolyo bilgisi (demo sahibi):
  Selçuk Yiğit · 0546 473 86 28 · selcuk.dev.tr@gmail.com ·
  https://selcukcodestr.github.io/devselcukyigit/ · WhatsApp: wa.me/905464738628

## Teknik

- Bağımlılık yok: sadece Google Fonts. Klasik `<script>` (file:// uyumlu), body sonunda.
- CSS katman sırası: `temel → hero → bolumler → bilesenler → hareket → duyarli`.
- Her dosya ≤600 satır. Görseller: `gorseller/` (CC0/PDM — `gorseller/KAYNAK.md`).
- Responsive: 900px (tek kolon, adım okları 90°, paket sırası) ve 600px
  (tam dar, dalga kısalma) kırılımları — `css/duyarli.css`.