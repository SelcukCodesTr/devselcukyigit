# DESIGN.md — "Kare Çekim" · E-Ticaret Ürün Fotoğraf Stüdyosu

> Portfolyo demosu. Tasarım anayasası: `studio-notlar/DESIGN_BIBLE-4-nis-demo.md` → Demo 2.
> Creative North Star: **"Stüdyo Işığı"** — açık, teknik, editoryal. Sayfa bir ışık kutusunun
> kendisi gibi net: viewfinder köşe işaretleri, teknik grid, paket fiyat kartları.

## Renk Paleti (tokenlar — `css/temel.css`)

| Token | HEX | Kullanım |
|---|---|---|
| `--kagit` | `#FBFAF7` | Zemin (stüdyo kâğıdı) |
| `--bant` | `#F2F0EA` | Alternatif bölüm zemini (paketler, kareler) |
| `--murekkep` | `#17171B` | Başlık metni, koyu bölümler (randevu, footer) |
| `--ikincil` | `#5C5A54` | İkincil/gövde metni |
| `--govde-metin` | `#3B3A35` | Paragraf metni |
| `--sinir` | `#DDD9CF` | Teknik çizgi sınırı, grid çizgileri |
| `--amber` | `#E8930C` | Ana aksan: CTA, viewfinder köşeleri, vurgu |
| `--amber-koyu` | `#C77A08` | CTA hover, bağlantılar |

## Tipografi

- **Display:** `Chivo` 800 — sıkı tracking (`-.03em`), başlıklar ve fiyatlar.
- **Gövde:** `Instrument Sans` 400–700 — paragraf, listeler, UI.
- **Teknik etiketler:** sistem monospace (`ui-monospace`) — f/8 çipleri, adım numaraları, ölçü çizgisi.
- Google Fonts, `display=swap`, latin-ext.

## İmza Öğeler

1. **Viewfinder köşe işaretleri** — amber L-bracket'lar; hero başlığında (`h1.viewfinder`) ve
   galeri kartlarında (`figure.viewfinder`). CSS: `css/bilesenler.css`.
2. **Teknik grid** — hero zemininde 96px'lik ince çizgi ızgarası (`css/hero.css`).
3. **Ölçü/ölçek çizgisi** — sahnede `18 cm` ölçü işareti (bracket + monospace etiket).
4. **Işık kutusu gradyan sahnesi** — tamamen prosedürel CSS: softbox paneli + ışık konisi
   (border-triangle) + podyum + ürün kutusu. Hero'da fotoğraftan bağımsız.
5. **"Kare" ızgara dili** — paket listelerinde köşe-parantezi tik işaretleri, adım okları.

## Bölüm Sırası

1. **Hero** — viewfinder çerçeve başlık + ışık kutusu sahnesi + teknik çipler.
2. **Paketler** (`#paketler`) — Tek Ürün 450 ₺ / Set 2.400 ₺ (önerilen) / Katalog 6.900 ₺ — *örnek fiyat*.
3. **Süreç** (`#surec`) — 4 numaralı adım: ürün geldi → ışık → çekim → teslim (SVG ikonlar).
4. **Örnek kareler** (`#kareler`) — 6 viewfinder köşeli kart; görseller `gorseller/` (CC0/BY, `KAYNAK.md`).
5. **SSS** (`#sss`) — 6 soruluk erişilebilir akordiyon (button + aria-expanded + klavye).
6. **Randevu CTA + iletişim** (`#randevu`) — demo sahibi: Selçuk Yiğit.

## Erişilebilirlik ve Hareket

- Hero giriş animasyonları **yalnızca transform** (opacity asla 0'a düşürülmez).
- Sayfa-sonu bölümlerinde `.reveal` opacity geçişi (IntersectionObserver, `js/gorunurluk.js`);
  `prefers-reduced-motion` veya `navigator.webdriver` varsa içerik anında görünür.
- `prefers-reduced-motion: reduce` → tüm animasyon/transition kapanır (`css/hareket.css` sonu).
- `:focus-visible` → 3px amber outline (`css/temel.css`).
- Akordiyon: WAI-ARIA pattern — `aria-expanded`, `aria-controls`, `role="region"`,
  ↑/↓/Home/End gezinme (`js/akordiyon.js`).

## Dürüstlük Kuralları

- "DEMO · fiyatlar örnek" rozeti üst şeritte; galeri kartlarında DEMO rozeti.
- Sahte müşteri logosu/yorumu/istatistik YOK; adres ve referans alanı "yer tutucu".
- Footer: `© 2026 devselcukyigit · kare-cekim demo` + görsel atfı (`gorseller/KAYNAK.md`).

## Dosya Düzeni ve Kurallar

```
index.html            (tek sayfa; body sonunda klasik <script>)
css/temel.css         tokenlar + reset (İLK)
css/hero.css          hero + ışık kutusu sahnesi
css/bolumler.css      bölüm iskeletleri
css/bilesenler.css    viewfinder köşeleri, ilerleme çubuğu, reveal
css/hareket.css       keyframes + reduced-motion
css/duyarli.css       responsive (SON — her şeyi ezer)
js/kaydirma.js        ilerleme çubuğu + yukarı çık
js/gorunurluk.js      scroll-reveal
js/akordiyon.js       SSS akordiyonu
```

- Bağımlılık yok: yalnız Google Fonts. Klasik script → `file://` uyumlu.
- Her dosya ≤ 600 satır. CSS yükleme sırası yukarıdaki gibi sabittir.
- İçerik tamamen Türkçe, B2B profesyonel ton; lorem ipsum yok.