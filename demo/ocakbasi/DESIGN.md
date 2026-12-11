---
name: Ocakbaşı — Restaurant Tanıtım Sayfası
description: Sıcak ocak estetiğinde tek sayfalık restaurant tanıtım sayfası — koyu kahve zemin, krem porselen, alev aksan, menü tahtası rayları.
colors:
  ocak: "#2A1A12"
  ocak-koyu: "#1E120C"
  krem: "#F5EFE3"
  kagit: "#FBF7EE"
  kil: "#E8DFCC"
  alev: "#D96C2C"
  alev-koyu: "#B8531B"
  alev-hover: "#A64A15"
  fesligen: "#6B8E4E"
  fesligen-aci: "#8FB06E"
  alev-acik: "#E8A33D"
  krem-dusuk: "#D8CDB8"
  toprak: "#4A3C30"
  toprak-yumusak: "#6B5D4C"
  ocak-siyah: "rgba(20,12,8,.75)"
  golge: "rgba(0,0,0,.38)"
  parlama: "rgba(255,255,255,.5)"
typography:
  display:
    fontFamily: "Lora, Georgia, serif"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  baslik:
    fontFamily: "Lora, Georgia, serif"
    fontWeight: 600
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Lora, Georgia, serif"
    fontWeight: 600
  body:
    fontFamily: "Archivo, -apple-system, Segoe UI, Roboto, sans-serif"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo, -apple-system, Segoe UI, Roboto, sans-serif"
    fontWeight: 500
rounded:
  cizgi: "2px"
  buhar: "3px"
  odak: "4px"
  kaydirma: "6px"
  satir-havuz: "8px"
  btn: "12px"
  deger: "14px"
  kart: "16px"
  pano: "18px"
  hap: "999px"
---

# Design System: Ocakbaşı — Restaurant Tanıtım Sayfası

## Overview

**Creative North Star: "Sıcak Ocak"**

Sayfa bir vitrin değil, yanan bir ocağın kendisi. Koyu kavrulmuş kahve zeminler ocak odası, krem porselen kâğıt, alev turuncusu tek sıcak aksan; fesleğen yeşili ikinci (vejetaryen/yeşil) ton. Menü, kart grid'i değil **menü tahtası raylı satırları**: ad + noktalı ray + fiyat aralığı, günlük değişen seçkiyle. Kalıcı imza hamlesi hero'daki **ocak halkası amblemi** (dairesel, alev dilimli, buhar çizgili) + hakkindaki büyük ocak halkası; sayfanın tamamındaki dairesel/çizgi dili bu formdan türer.

Yoğunluk orta-düşük: dikey nefes geniş, metin blokları 52–62 karakter. Estetik felsefe: **sayfa davetkâr ve semasiz** — süs yerine tipografi, noktalı raylar ve dairesel amblem dili. Onaylanmış tek görsel ret: eşit-kart grid ve soğuk fast-food estetiği.

**Key Characteristics:**
- Tek sıcak aksan disipline: alev yalnızca vurgu, CTA, ray fiyatı ve amplitde; dekore edilmez.
- Flat yüzeyler + tonal katmanlama: derinlik gölgeyle değil sınır, noktalı ray ve radial ısı parıltısıyla kurulur.
- Yer tutucu dürüstlüğü: boş alanlar (galeri, yorumlar, iletişim) "YER TUTUCU" rozetiyle işaretli; uydurma içerik asla girilmez.
- Hareket yalnızca hover'da; `prefers-reduced-motion` her animasyonda karşılık bulur.

## Colors

Palet karakteri: sıcak, kavrulmuş, ocak ışığı — soğuk gri/lacivert AI paletinden bilinçli uzaklık. Tek sıcak nokta alev; yeşil ikinci ton.

### Primary
- **ocak** (#2A1A12): Ana zemin — hero, menü dışı bölümler, iletişim bandı üstü. Ocak odası duvarı.
- **ocak-koyu** (#1E120C): Menü bölümü zemini, derin katman, scrollbar oluğu; ocak içi.
- **alev** (#D96C2C): TEK ana aksan. Dolu CTA zemini, amblem, başlık vurgu altı çizgisi, odak halkası (3px), menü fiyatı, hover'da ikon. Asla zemin dekorationı olarak yayılmaz.
- **alev-koyu** (#B8531B): Alev'in gölge tonu (radial parıltı, çerçeve saydam tonları).
- **alev-hover** (#A64A15): Dolu CTA hover zemini (krem metinle 5.08:1).

### Accent
- **fesligen** (#6B8E4E): İkinci aksan — yeşil/vejetaryen etiket zemini, nokta.
- **fesligen-aci** (#8FB06E): Yeşil etiket metni (koyu zeminle 6.04:1).

### Neutral
- **krem** (#F5EFE3): Koyu zeminler üzerindeki birincil metin; galeri bölümü zemini.
- **kagit** (#FBF7EE): İletisim kartı ve galeri kutu zemini.
- **kil** (#E8DFCC):nötr ayraç tonu.
- **alev-acik** (#E8A33D): Koyu zemin üstünde yüksek kontrastlı alev metni (6.23:1) — rozetler, numaralar.

### Text
- **krem-dusuk** (#D8CDB8): Koyu zeminler üzerindeki ikincil metin.
- **#4A3C30 / #6B5D4C** (sabit): Açık zeminler üzerindeki ikincil metin.

## Typography

İki font, net görev ayrımı: Lora yalnızca başlık ve marka sesi (yumuşak, el yazısı hissi veren serif); Archivo tüm gövde ve etiketler. Her ikisi latin-ext (Türkçe karakter garantisi, `text=` testiyle doğrulandı), Google Fonts `display=swap`.

| Rol | Font | Ağırlık | Boyut | Not |
|---|---|---|---|---|
| display (h1) | Lora | 600 | `clamp(2.3rem, 4.6vw, 3.9rem)` | line-height 1.05, letter-spacing -.02em, `text-wrap: balance` |
| baslik (h2) | Lora | 600 | `clamp(1.7rem, 3vw, 2.4rem)` | bölüm başlıkları |
| title | Lora | 600 | 1.02–1.3rem | menü grup başlıkları, girdi/adim başlıkları |
| body | Archivo | 400 | .86–.98rem | line-height 1.6 |
| label | Archivo | 500–700 | .7–.88rem | etiketler, rozetler, fiyatlar |

Kural: display font asla gövde paragrafında kullanılmaz; gövde fontu başlıkta kullanılmaz. Fiyat aralıkları (₺₺₺) Archivo 600 + alev rengi.

## Layout

- Sarıcı: `.saripsayfa` — `max-width: 1120px`, `padding: 0 24px`, ortalanmış.
- Hero ızgarası: `minmax(0,7fr) minmax(0,5fr)` — metin 7 kolon, amblem 5 kolon; `gap: 40px`.
- Bölüm ritmi: `.bolum` 84px dikey nefes; `.menu` kendi koyu bandıyla ayrışır.
- Kırılımlar: `900px` (hero ızgarası alt alta, amblem üste `order:-1`) ve `600px` (mobil: CTA'lar tam genişlik, galeri tek kolon).
- Mobil öncelikli okuma: hero → menü → hakkında → galeri → yorumlar → iletişim; hiçbir bilgi hover'a bağlı değil.

## Elevation & Depth

Sayfa **flat'tir**; derinlik üç yolla kurulur:
1. **Sınır dili:** 1px nötr, 1.5px ghost CTA, 2.5px alev amblem çerçevesi, 2px dashed yer tutucu çerçeveleri.
2. **Noktalı ray:** menü satırlarını birleştiren `2px dotted` ray — native border, repeating-gradient DEĞİL.
3. **Radial ısı parıltısı:** hero ve iletişimdeki `radial-gradient` alev parıltısı (82%/15% konum) — ocak ışığı illüzyonu, tek ve düşük opaklıkta.

Tek istisna — yüzen plaka/iletişim kartı: `box-shadow: 0 10px 28px rgba(0,0,0,.38)`. Nötr, yapısal. **Renkli glow gölgeleri yasaktır**; tüm gölgeler nötr siyahtır.

## Shapes

- Yarıçap ölçeği: 2px (alt çizgi işareti) → 4px (odak) → 6px (scrollbar) → 12px (buton, ikon çipi) → 14px (değer kartı, galeri iç foto) → 16px (galeri kutusu, iletişim kartı, ocak kutusu) → 18px (günlük pano kartı) → 999px (hap rozetler, amblem, nokta, yukarı çık butonu).
- **Ocak halkası imzası:** `border-radius: 50%` + iç kesik çizgili halka + buhar çizgileri. Hero amblemi (250px) ve hakkında kutusu (200px) bu dili paylaşır; yeni dairesel form bu formdan türer.
- İkonlar: 1.75px stroke SVG, dairesel çip içinde (40px değerler, 44px amblem). Emoji ikon yasaktır.
- Hap (pill) dili: rozetler, etiketler, nokta — `border-radius: 999px`.

## Components

- **btn-dolu** (birincil CTA): alev zemin, ocak-koyu metin, 12px radius, `padding: 15px 26px`, Archivo 600. Hover: `#A64A15` + krem metin (5.08:1) + `translateY(-2px)`.
- **btn-hat** (ikincil CTA): şeffaf, 1.5px krem-saydam çerçeve. Hover: çerçeve ve metin alev'e döner + aynı 2px kalkma.
- **ocak-amblem**: 44px alev daire, ocak-koyu ikon; marka kilidi.
- **ocak-halka**: 250px dairesel çerçeve + iç kesik çizgili halka + buhar çizgileri + alt plaka kartı ("Günlük değişen menü").
- **menu-satir**: ad (Lora 600) + noktalı ray + fiyat aralığı (alev, Archivo 600); altta açıklama satırı. Eşit-kart grid DEĞİL — dikey tahta akışı.
- **deger**: 40px alev çerçeveli ikon çipi + Lora başlık + gövde açıklama; yarı saydam krem zemin.
- **galeri-kutu**: 2px dashed çerçeve, "YER TUTUCU" rozeti, ikon + etiket. Foto dolu hâli (`dolu`): 1.5px nötr çerçeve, altta gradyan bant + krem başlık, DEMO rozeti ocak-siyah saydam zemin.
- **iletisim-kart**: kagit zemin, 16px radius, tek nötr gölge; numaralı adımlar (ocak-koyu zemin + alev-acik metin).
- **Odak erişilebilirliği**: `:focus-visible` → 3px alev outline, 3px ofset, 4px radius — tüm etkileşimli öğelerde görünür.

## Motion (hareket katmanı — demo 2026-12-09)

Hareket disipline bağlıdır; dekoratif "canlılık yanılsaması" (nabız atan durum noktaları,
kor parçacıkları) detector tarafından slop olarak işaretlenir ve YASAKTIR.

- **Kural (ölüm dersi 2026-12-09):** hero'ya giden her giriş animasyonunda `opacity` asla 0'a
  düşürülmez; yalnızca `transform` (translateY/scale) kullanılır (`yukari-kay` / `kayarak-gel` /
  `halka-otur`). Nedeni: first-viewport kapısı ve capture, giriş animasyonunun ortasında ölçüm
  yapabilir; opacity-0 penceresi CTA'yı "görünmez" saytır (`checkVisibility=false` → FAIL) ve
  capture'da soluk metin üretir. Opacity animasyonu yalnızca sayfa-sonu bölümlerinde güvenlidir
  (`.reveal`, IntersectionObserver) — oralar ilk viewport'ta değildir.
- **Yükleniş:** hero kademeli transform-only fade-up (0.05s / 0.2s / 0.35s gecikmeli), halkalar
  `halka-otur` scale-in.
- **Sabit atmosfer:** alev ikonlarında `alev-titrem` (drop-shadow nabzı), hero/iletişim ısı parıltısında `nefes` (opacity), buhar çizgilerinde `buhar-yuksel` (döngüsel yükseliş).
- **Scroll:** IntersectionObserver `.reveal` → `.goster` (fade-up, threshold .15); menü satırları ve değer kartları grup içinde kademeli.
- **Hover:** menü satırı zemin ısısı + fiyat kalkması; galeri kutusu 4px kalkma + nötr gölge; btn-dolu'da parlaklık kayması (`::after` sheen).
- **İskelet dürüstlüğü:** galeri yer tutucularında `shimmer` — boş alanın beklemede olduğunu anlatır, veri uydurmaz (dolu kutularda kapalı: `:not(.dolu)`).
- **İlerleme çubuğu:** üstte 3px alev→alev-acik gradyan, scroll oranıyla.
- **Yukarı çık butonu:** 480px scroll eşiğinde sağ altta alev daire; opacity+scale geçişli belirme, hover'da alev-hover zemine döner + 3px kalkma.
- **Günlük pano (secim-kart):** hero'nun hemen altındaki seçki kartı; tabak halkası `halka-don` (26s yavaş dönüş), puan kutusu `puan-nefes` (4s), hero başlığı kelime kademeli `kelime-acilir`.
- **Erişilebilirlik:** `prefers-reduced-motion: reduce` altında tüm animasyon/transition kapanır, içerik anında görünür.

## Do's and Don'ts

**Yap:**
- Alev'i aksan olarak kullan; yeni bölüm açarken önce koyu bant mı krem zemin mi olduğunu belirle.
- Yeni derinlik gerekçesi için önce sınır dili + noktalı ray + radial parıltı dene; gölge son çaredir ve nötr olmalı.
- Boş alanı "YER TUTUCU" rozetiyle işaretle; kullanıcı verisi gelmeden asla doldurma.
- Hareket eklerken `prefers-reduced-motion` karşılığını aynı değişiklikte yaz.
- Fiyatları aralık (₺₺₺) olarak göster; gerçek fiyat listesi gelince tek tek değiştir.

**Yapma:**
- Eşit ağırlıklı kart grid'i açma — menü tahtası ray formu kalıcıdır.
- Soğuk gri/lacivert/mavi palet, renkli glow gölgesi, repeating-gradient şerit deseni kullanma.
- Sahte misafir yorumu, sahte referans, sahte istatistik, uydurma adres/telefon ekleme.
- Display fontu gövdede, Archivo'yu başlıkta kullanma.
- "Aşırı kullanılan" font listesindeki yüzleri (Fraunces, Inter, Roboto, Plus Jakarta Sans, Space Grotesk) display olarak seçme.
- Düşük kontrastlı alev-üzerinde-krem metin (2.99:1) kullanma; koyu zeminde alev metni `#E8A33D` (6.23:1) kuralına sadık kal.