# KEŞİF — Derin Uzay Programı (uzay temalı tanıtım sitesi)

**Canlı:** https://selcukcodestr.github.io/kesif-uzay-site/ (GitHub Pages)
**Depo:** https://github.com/SelcukCodesTr/kesif-uzay-site

2026-12-17 tarihinde, AGENTS.md "Global Otonom Üretim ve Kalite Protokolü" gereği
ticari kalite standardında üretildi. Tamamen prosedürel: hazır görsel/asset yok.

## Çalıştırma
```
python serve.py 8823        (veya BASLAT.bat — çift tık: sunucu + tarayıcı)
```
Aç: http://127.0.0.1:8823 — `file://` ES modüllerini engellediği için sunucu şart.
`serve.py`, `Cache-Control: no-store` gönderir: `python -m http.server`'ın sezgisel
önbellek tuzağı (değişen js/css'in bayat gelmesi) bilinçli olarak kapalı.

## Yapı
- `index.html` — tek sayfa: hero (WebGL) + ticker + 6 gezegen kartı + 4 sayaç +
  9 duraklı misyon zaman çizelgesi + 4 sistem kartı + CTA formu + footer
- `css/style.css` — tasarım sistemi: token'lar, glassmorphism, grain, duyarlılık
  (1024/720/480), `prefers-reduced-motion`, WebGL yoksa statik gökyüzü yedeği
- `js/scene.js` — Three.js 0.160.0: prosedürel gaz devi (fbm shader + fırtına lekesi),
  atmosfer halesi, prosedürel halkalar (Cassini bölmesi), 7000 yıldız (shader parıltı),
  nebula küresi, asteroit kuşağı (InstancedMesh), uydu, meteor, UnrealBloom post-FX,
  mouse paralaksı, hero görünürlüğüne göre render duraklatma
- `js/ui.js` — Lenis akıcı kaydırma + GSAP/ScrollTrigger: hero açılışı, reveal,
  sayaçlar (tr-TR format), timeline çizimi, kart tilt, nav/menü/form
- `js/main.js` — önyükleme + WebGL yoksa zarif düşüş
- `vendor/` — sabitlenmiş kütüphaneler (CDN bağımlılığı yok, çevrimdışı çalışır):
  three@0.160.0 (+postprocessing/shaders addon'ları), gsap@3.12.5, lenis@1.1.14

## Notlar
- Sayısal QA kancası: `window.__uzayQA.sample()` → piksel örneklemesi (parlak/
  sıcak/soyu soğuk oranlar, glError, webgl2, draw call) — sayisal-qa disiplini.
- Fontlar vendor\fonts\ altında gömülü (Space Grotesk + Inter; latin + latin-ext → Türkçe karakterler;
  Google Fonts CSS parse edilip yerelleştirildi) — harici bağımlılık SIFIR, çevrimdışı ve her tarayıcıda aynı.
- Veriler kamu kaynaklıdır (NASA/ESA/JPL); site örnek tanıtım niteliğindedir.