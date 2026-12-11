# Product

<!-- impeccable:product-schema 1 -->

> Durum: DEMO yayında. Marka adı taslak: "Ocakbaşı" (kullanıcının gerçek markası:
> devselcukyigit; logo henüz yok). İletişim bilgileri kullanıcı tarafından verildi
> (2026-12-09): Selçuk Yiğit, 0546 473 86 28, selcuk.dev.tr@gmail.com,
> https://selcukcodestr.github.io/devselcukyigit/ — bunlar DEMO sahibi bilgisi.
> Fiyatlar: örnek ortalamalar (₺ aralıklı), gerçek menü listesinden değiştirilecek.
> Görseller: Flickr/Wikimedia CC-BY, yerel `gorseller/` klasörü, footer'da atıf var.

## Platform

web

## Stack

delegated: statik HTML/CSS/JS tek dosya (bağımlılıksız, herhangi bir hosting ile açılabilir). Gerekçe: kullanıcı makinesinde build aracı zinciri yok; sayfa tek başına çalışmalı. (Aynı desen bionluk-sayfasi'nda kanıtlandı.)

## Users

Birincil kullanıcı: restorana uğramak/telefonla masa ayırtmak isteyen yerel müşteri. Durum: akşam planlaması yapıyor, birkaç restoran arasında karşılaştırıyor; telefondan bakıyor.

## Product Purpose

Bir restoran/yemek işletmesi için tanıtım + menü + iletişim sayfası. Amaç: ziyaretçi 10 saniye içinde (1) buranın ne tür yemek yaptığı, (2) menü/fiyat aralığı, (3) nasıl ulaşacağı/anlasın ve masasını ayırsın ya da sipariş versin.

## Positioning

Sıcak, davetkâr, "ev yemeği" samimiyeti: mevsimlik yerel malzeme, günlük değişen menü tahtası, akşam yemeği + kahvaltı + pastane üçlüsü. Rakip genelde soğuk fast-food estetiği ya da şık-french klişesi sunar; bu sayfa "sıcak ocak" kimliğine oynar.

## Operating Context

Sayfa statik açılır (file:// veya basit hosting). Türkçe tek dil. Mobil öncelikli okuma (ziyaretçinin çoğu telefondan).

## Capabilities and Constraints

- İş modeli (diskte işletme kanıtı YOK — işletme sahibi kullanıcı, model kararını kullanıcıya sunan taslak olarak kuruldu): restoranda + paket servis, günlük değişen menü, kahvaltı, pastane. Fiyatlar "₺X" aralığı olarak işaretli — gerçek fiyatlar işletmeden alınacak.
- KISIT: Uydurulmuş veri yasak — sahte müşteri yorumu, sahte referans, sahte "X yıl deneyim" istatistiği, sahte adres/telefon YOK.
- KISIT: İletişim bilgileri (adres, telefon, çalışma saatleri, Bionluk/profile URL) kullanıcıda — sayfa bu alanları "BURAYA GELECEK" yer tutucu rozetiyle işaretler, asla uydurmaz.
- KISIT: Marka adı kullanıcıda — şu anlık "Ocakbaşı" adı TASLAK (kullanıcı doğrulaması bekliyor).
- KISIT: Gerçek yemek fotoğrafı yok (kota kapalı) — fotoğrafsız tasarım: tipografi + çizgi + ikon diliyle kurulur; raster gelince tek satırla değişir.

## Evidence on Hand

- Stüdyo kanıtı: impeccable hattı bionluk-sayfasi'nda kanıtlandı (detector 0, first-viewport 4/4, ship).
- YOK (uydurulmamalı): müşteri yorumları, adres, telefon, çalışma saatleri, gerçek fiyat listesi, marka adı, yemek fotoğrafları.

## Product Principles

1. Kanıtsız iddia yok: her iddia genel/işletme-modeli düzeyinde; özel veri (yorum, sayı) yok.
2. Tek aksiyon netliği: her bölüm "masa ayır / sipariş ver / yol tarifi" hedefine hizmet eder.
3. Mobil önce: telefon ekranında baştan sona okunur, menü telefon için tasarlanır.
4. Türkçe doğru: tüm metinler gerçek Türkçe, karakterler (ğ ş İ ı ö ç ü) tutarlı.