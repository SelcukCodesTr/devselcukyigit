# DESIGN.md — Hatıra Kutusu · Tasarım Sistemi

> Demo 4 — "Banttan Belleğe": VHS nostaljisi × modern dijital.
> Kaynak anayasa: `studio-notlar/DESIGN_BIBLE-4-nis-demo.md` (Demo 4 bölümü).

## Konsept
İnternetten para kazandıran niş anı/nostalji hizmeti: VHS/kamkorder bandı, fotoğraf
albümü ve kasetlerin dijitalleştirilmesi. Duygusal hikâye ("dedenin düğünü bantta")
+ net hizmet/fiyat. DEMO dürüstlüğü: fiyatlar örnek, sahte yorum/referans/istatistik yok.

## Renk (tokenlar — `css/temel.css`)
| Token | HEX | Kullanım |
|---|---|---|
| `--gece` | `#171430` | Sayfa zemini (gece indigo) |
| `--derin` | `#100E22` | Derin katman / alternatif bant zemini |
| `--kart` | `#221D42` | Kart yüzeyleri |
| `--metin` | `#EFECFA` | Birincil metin |
| `--ikincil` | `#A9A3C7` | İkincil metin |
| `--magenta` | `#FF3E8A` | Ana aksan — CTA, vurgu, REC, odak |
| `--cyan` | `#3EE8FF` | İkinci aksan — PLAY, etiketler, bağlantılar |

Kromatik ikili (magenta+cyan) başlıkta `.vurgu` üzerinde hafif offset text-shadow ile
"3D bant" illüzyonu yapar; gövde paragraflarında kullanılmaz.

## Tipografi
- Display: **Unbounded** 500–700 (retro-fütürist, geniş) — başlıklar, rozetler, fiyatlar.
- Gövde: **Archivo** 400–700 — paragraflar, UI metni.
- Google Fonts, `display=swap`, latin-ext.

## İmza öğeler
1. **VHS tarama çizgisi** — hero `::after` üzerinde `repeating-linear-gradient`,
   düşük opaklık (`.035`), 1.2s'lik zarif dikey kayma (abartılı glitch YOK).
2. **PLAY ▶ / REC rozetleri** — hero sahnesi; REC noktası nabız animasyonlu.
3. **Prosedürel kaset SVG** — gövde, iki makara (dönen), etiket alanı, vidalar.
4. **"Banttan piksele" adım çizgisi** — nasıl çalışır bölümünde cyan→magenta gradyan hat.
5. İlerleme çubuğu cyan→magenta gradyan.

## Bölüm iskeleti
`hero` → `hizmetler` (VHS→dijital / fotoğraf tarama / kaset→MP3) →
`nasil` (3 adım) → `onemli` (duygusal blok) → `fiyatlar` (ekonomik/standart/acil) →
`iletisim` → footer.

## Dosya düzeni ve katman sırası
```
index.html
css/temel.css      → tokenlar + reset (ilk)
css/hero.css       → hero + kaset sahnesi + tarama çizgisi
css/bolumler.css   → bölüm iskeletleri
css/bilesenler.css → ilerleme, yukarı-çık, .reveal
css/hareket.css    → keyframes + reduced-motion
css/duyarli.css    → responsive (son)
js/kaydirma.js     → ilerleme çubuğu + yukarı çık (klasik script)
js/gorunurluk.js   → IntersectionObserver reveal
```

## Kurallar (uygulandı)
- Hero girişi **yalnızca transform** (opacity 0'a düşürülmez).
- Tüm animasyonların `prefers-reduced-motion` karşılığı.
- `:focus-visible` → 3px magenta outline.
- Her dosya ≤600 satır; bağımlılık yok (yalnız Google Fonts); file:// uyumlu klasik script.
- Görseller: `gorseller/hat-01..08.webp` (CC0/PDM, Openverse) — Türkçe alt + `loading="lazy"`.
- İletişim: Selçuk Yiğit · 0546 473 86 28 · selcuk.dev.tr@gmail.com · portfolyo linki.