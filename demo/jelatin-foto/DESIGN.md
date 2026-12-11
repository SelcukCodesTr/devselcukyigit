# DESIGN.md — Jelatin · Analog Fotoğraf Mağazası & Laboratuvar

> Bu sitenin tasarım sistemi özeti. Kaynak: `Qwen4-Workplace/studio-notlar/DESIGN_BIBLE-4-nis-demo.md` →
> "Demo 1 — Jelatin · Analog Fotoğraf Mağazası & Laboratuvar" bölümünün genişletilmiş hâli.
> Mimari referans (aynı dosya düzeni/desenler): `projeler/web/restaurant-sayfasi/`.

---

## 1. Kimlik

- **Niş:** internet satışta — film fotoğrafçılığı malzemeleri + geliştirme/tarama hizmeti.
- **Creative North Star: "Karanlık Oda"** — sayfa bir mağaza değil, karanlık odanın kendisi:
  kırmızı emniyet ışığı, film makarası dili, monospace spec etiketleri (ISO, DX kodu).
- **Marka:** "Jelatin" (jenerik demo adı — gerçek film markası YOK; ürünler "Jelatin S&B 400",
  "Jelatin Color 200" gibi jenerik isimlerle örneklenir).
- **Demo dürüstlüğü:** üstte "DEMO · ürünler ve fiyatlar örnek" rozeti; tüm fiyatlar aralık +
  "örnek" notu; sahte yorum/puan/istatistik YOK — yorum alanı "YER TUTUCU" rozetli boş kutu.

## 2. Renk paleti (tokenlar — `css/temel.css` `:root`)

| Token | HEX / değer | Kullanım |
|---|---|---|
| `--zemin` | `#0E0C0F` | kadife siyah — sayfa zemini |
| `--derin` | `#16121A` | derin katman — laboratuvar/galeri bandı, scrollbar |
| `--kart` | `#1E1822` | kart yüzeyi — ürün seçkisi, lab tablosu, iletişim kartı |
| `--sinir` | `rgba(255,255,255,.09)` | tüm sınır/çizgiler |
| `--metin` | `#EDE8E0` | birincil metin |
| `--metin-2` | `#A79E93` | ikincil metin |
| `--kirmizi` | `#E23E3E` | **emniyet kırmızısı** — safelight, CTA, vurgu, odak |
| `--kirmizi-metin` | `#FF6B5E` | koyu zeminde kırmızı metin tonu (AA kontrast) |
| `--amber` | `#E8A33D` | ikinci aksan — film ışığı: fiyat, rozet, cip noktası |

**Yasaklar:** soğuk mavi-gri palet, renkli glow gölge (kırmızı safelight ışığı hariç),
gerçek film markası adı.

## 3. Tipografi

| Rol | Aile | Ağırlık | Kullanım |
|---|---|---|---|
| Display | `Bricolage Grotesque` | 600–800 | h1/h2/h3, ürün adları, buton dışı vurgu |
| Gövde | `Archivo` | 400–700 | paragraf, liste, UI metni |
| Spec/etiket | `Spline Sans Mono` | 400–600 | ISO/DX çipleri, fiyat, süre, DEMO rozeti, tablo spec sütunları |

Google Fonts, `display=swap`, latin-ext (unicode-range otomatik). Fallback: Georgia / system / ui-monospace.

## 4. İmza öğeler

1. **Film şeridi ayıracı** (`.film-serit`): saf CSS `repeating-linear-gradient` ile üst/alt
   perfolage delikleri — prosedürel tasarım öğesi, sahte fotoğraf değil.
2. **Asılı film şeridi** (hero, `.asili-serit`): üstü tel asılı, kenarlarında perfolage,
   içinde 4 kare + kare numarası (01A, 02, …); hafif salınım animasyonu (transform-only).
3. **Makara halkası** (`.makara`, `.atolye-muhur`): 35 mm makara SVG'si, yavaş sürekli dönüş;
   kırmızı drop-shadow ile safelight ışığında.
4. **"ISO 400" monospace çipleri** (`.cip`): tüm teknik etiketler bu dille — ISO, DX kodu,
   format, sıcaklık (37.8°C), süre.
5. **Kırmızı safelight radial parıltısı**: hero `::after` + `.safelight` küresi; nefes animasyonlu.

## 5. Bölüm yapısı (`index.html` sırası)

1. **Hero** — üst şerit (amblem + kimlik + DEMO rozeti), spec çipleri, başlık
   ("Filmi hâlâ *jelatin* üzerinde yaşıyor."), CTA çifti (Sipariş ver / Film kataloğu),
   sağda karanlık oda sahnesi (safelight + asılı şerit + makara + bilgi kutusu).
2. **Film kataloğu** (`#katalog`) — 3 ürün grubu (S&B negatif / renkli negatif / anlık film),
   7 ürün satırı: ad + noktalı ray + monospace fiyat aralığı + açıklama + spec çipleri;
   vitrin seçkisi kartı (jel-02 görseli) + "örnek fiyat" notu.
3. **Laboratuvar** (`#laboratuvar`) — geliştirme/tarama fiyat tablosu (6 işlem satırı:
   C-41, B&W, E-6, standart tarama, yüksek çözünürlük tarama, baskı) + 3 adım kartı
   (film gelir → karanlık odada işlenir → taranır/teslim) + kimya çipleri.
4. **Atölye hikâyesi** (`#atolye`) — 2 paragraf anlatı + 3 değer kartı (elle geliştirme,
   sabit sıcaklık, arşiv taraması) + jel-01 görseli ve dönen makara mührü.
5. **Kare galerisi** (`#galeri`) — 3 fotoğraf (jel-03 sokak S&B, jel-02 makara içi,
   jel-01 tezgâh), her birinde DEMO rozeti + gradyan bantlı başlık.
6. **Yorumlar** — dürüst yer tutucu: "YER TUTUCU" rozeti, uydurma yorum yok.
7. **İletişim/sipariş** (`#iletisim`) — demo sahibi bilgileri (Selçuk Yiğit, telefon, e-posta,
   portfolyo) + sipariş notu rehberi + adres/yar alanı için yer tutucu.
8. **Footer** — "© 2026 devselcukyigit · jelatin-foto demo" + Openverse lisans atıfı
   (`gorseller/KAYNAK.md` linki; jel-03 CC-BY 2.0 atfı kaydosu içindedir).

## 6. Dosya düzeni (≤600 satır/dosya kuralı)

```
jelatin-foto/
├── index.html
├── css/temel.css       tokenlar, reset, tipografi, .cip, .film-serit
├── css/hero.css        üst şerit, başlık, CTA, oda sahnesi
├── css/bolumler.css    katalog, laboratuvar, atölye, galeri, yorumlar, iletişim, footer
├── css/bilesenler.css  ilerleme çubuğu, yukarı çık, .reveal
├── css/hareket.css     @keyframes + bağlamalar (hero: transform-only)
├── css/duyarli.css     responsive kırılımlar + prefers-reduced-motion
├── js/kaydirma.js      ilerleme çubuğu + yukarı çık (klasik script)
├── js/gorunurluk.js    IntersectionObserver scroll-reveal
└── gorseller/          jel-01/02/03.webp + KAYNAK.md (CC0/CC-BY, Openverse)
```

CSS yükleme sırası HTML'de yorumla belirtilmiş: temel → hero → bolumler → bilesenler →
hareket → duyarli. JS klasik `<script>`, body sonunda, file:// uyumlu, bağımlılık yok
(tek harici kaynak: Google Fonts).

## 7. Hareket ve erişilebilirlik

- **Hero girişi SADECE transform** (`translateY`, `scale`) — opacity asla 0'a düşürülmez;
  opacity-0 yalnız sayfa-sonu `.reveal` bölümlerinde ve `gorunurluk.js` webdriver/reduced-motion
  koşullarında hepsini anında görünür yapar.
- Animasyonlar: safelight nefes, şerit salınımı, makara dönüşü, amblem ışık titremesi,
  kelime açılımı, hover kalkmaları, CTA parlaklık kayması.
- `prefers-reduced-motion: reduce` → tüm animasyon/geçişler kapanır, içerik görünür kalır
  (`duyarli.css`).
- `:focus-visible` → 3px `#FF6B5E` outline, 3px offset.
- Kontrast: `#EDE8E0`/`#0E0C0F` ≥ 15:1; `#A79E93`/`#0E0C0F` ≈ 7:1; `#FF6B5E`/`#0E0C0F` ≈ 6:1 (AA).

## 8. Görseller

| Dosya | İçerik | Kullanım | Lisans |
|---|---|---|---|
| `jel-01.webp` | Vintage film kamera + makara | atölye bölümü + galeri | CC0 (Markus Spiske) |
| `jel-02.webp` | Kamera içi, makaraya sarılmış film | vitrin seçkisi + galeri | CC0 (Billjones94) |
| `jel-03.webp` | S&B sokak fotoğrafı | galeri | CC-BY 2.0 (Cambridge HC) |

Tümü `loading="lazy"`, anlamlı Türkçe `alt` ile. Kaynak/atıf: `gorseller/KAYNAK.md`.