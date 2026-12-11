/* YouTube kanalından video ID'lerini çekip js/config.js ve js/config-en.js
   içindeki youtube.videoIds dizisini günceller.

   Sıralama: önce EN ÇOK İZLENENLER (views desc), sonra en yeni videolar.
   Aynı başlığa sahip videolar (örn. tekrar yüklenen Shorts) TEKİLEŞTİRİLİR —
   en çok izlenen versiyon kalır.

   Kaynaklar (RSS tek başına yetmediği için iki yol):
   1) Kanal sekmesi: https://www.youtube.com/channel/<id>/videos
      → ytInitialData içindeki lockupViewModel'lardan TÜM video ID'leri
        (RSS sadece son ~15 videoyu verir).
   2) Watch sayfası: https://www.youtube.com/watch?v=<id>
      → "viewCount" alanı (her videoda güvenilir).
   RSS (feeds/videos.xml) yalnızca yedek kaynaktır.

   GitHub Action tarafından çalıştırılır (.github/workflows/youtube-sync.yml). */

import fs from "fs";

const CHANNEL_ID = "UC1osc34xfn25nQWS-GTEjig";
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
const MAX_VIDEOS = 9; // 3x3 grid
const CONFIG_FILES = ["js/config.js", "js/config-en.js"];

const videos = new Map(); // id -> { id, title, published, views }

function addVideo(id, title, published, views) {
  if (!id || videos.has(id)) return;
  videos.set(id, { id, title: title || "", published: published || "", views });
}

/* --- 1. Kanal videosu sekmesinden tüm ID'leri topla --- */
try {
  const r = await fetch(`https://www.youtube.com/channel/${CHANNEL_ID}/videos`, {
    headers: { "Accept-Language": "en" }
  });
  const html = await r.text();
  const m = html.match(/var ytInitialData = (\{.*?\});<\/script>/s);
  if (m) {
    const data = JSON.parse(m[1]);
    (function walk(o) {
      if (!o || typeof o !== "object") return;
      if (Array.isArray(o)) { o.forEach(walk); return; }
      if (o.lockupViewModel) {
        const s = o.lockupViewModel;
        let id = null;
        try { id = (s.contentImage.thumbnailViewModel.image.sources[0].url.match(/\/vi\/([^/]+)\//) || [])[1]; } catch {}
        let title = null;
        try { title = s.metadata.lockupMetadataViewModel.title.content; } catch {}
        addVideo(id, title, "", null);
      }
      for (const k in o) walk(o[k]);
    })(data);
  }
} catch (e) {
  console.warn("Kanal sekmesi okunamadı, RSS'e düşülüyor:", e.message);
}

/* --- 2. RSS: yayın tarihi + (varsa) view sayısı; yedek ID kaynağı --- */
try {
  const r = await fetch(FEED_URL);
  if (r.ok) {
    const xml = await r.text();
    for (const m of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
      const b = m[1];
      const id = (b.match(/<yt:videoId>([^<]+)<\/yt:videoId>/) || [])[1];
      if (!id) continue;
      const published = (b.match(/<published>([^<]+)<\/published>/) || [])[1] || "";
      const v = (b.match(/<media:statistics views="(\d+)"/) || [])[1];
      const title = (b.match(/<media:title>([^<]*)<\/media:title>/) || [])[1] || "";
      addVideo(id, title, published, v === undefined ? null : +v);
    }
  }
} catch (e) {
  console.warn("RSS okunamadı:", e.message);
}

if (!videos.size) throw new Error("Hiçbir kaynaktan video bulunamadı");

/* --- 3. Eksik view/tarih bilgisini watch sayfasından tamamla --- */
for (const v of videos.values()) {
  if (v.views !== null && v.published) continue;
  try {
    const r = await fetch(`https://www.youtube.com/watch?v=${v.id}`, {
      headers: { "Accept-Language": "en" }
    });
    const html = await r.text();
    if (v.views === null) {
      const m = html.match(/"viewCount":"(\d+)"/);
      if (m) v.views = +m[1];
    }
    if (!v.published) {
      const p = html.match(/"publishDate":"([^"]+)"/) || html.match(/"uploadDate":"([^"]+)"/);
      if (p) v.published = p[1];
    }
    if (!v.title) {
      const t = html.match(/<meta name="title" content="([^"]+)"/);
      if (t) v.title = t[1];
    }
  } catch {
    // Ağ hatası: kalan bilgileri boş bırak; en sona itilir.
  }
}

/* --- 4. Başlığa göre tekilleştir (aynı içeriğin tekrar yüklenmeleri).
   YouTube bazen başlığıDescription'a da yapıştırınca başlık "A A" olur;
   bu durumda başlığın yarısı alınıp karşılaştırılır. --- */
function normTitle(t) {
  let s = t.replace(/\s+/g, " ").trim().toLowerCase();
  if (s.length % 2 === 0) {
    const half = s.length / 2;
    const a = s.slice(0, half).trim(), b = s.slice(half).trim();
    if (a && a === b) s = a;
  }
  return s;
}
const byTitle = new Map();
for (const v of videos.values()) {
  const key = normTitle(v.title) || v.id;
  const prev = byTitle.get(key);
  if (!prev || (v.views ?? -1) > (prev.views ?? -1)) byTitle.set(key, v);
}

/* --- 5. Filtrele: ana bölüm profesyonel içerik gösterir.
   - Oyun/kişisel deneme videoları (başlıkta "oyun", "game", "matrix") ELENECEK —
     bunlar "Oyun Geliştirme" bölümünde (config: gameIds) gösterilir.
   - gameIds'teki videolar (dupe'lar dahil) ASLA videoIds'e giremez.
   - Başlığı not taslağı gibi görünenler (ör. "Hero altına yeni section.") ELENECEK —
     kanal içeriği değil, yayınlanmamış taslak. --- */
const GAME_PATTERNS = /\b(oyun|game|matrix|valorant|fps|rpg)\b/i;
const DRAFT_TITLE = /alt\.?na yeni section|k.?sa .?hakk.?mda/i;

/* Config'den mevcut gameIds'i oku (dupe koruması için) */
function readGameIds() {
  try {
    const cfg = fs.readFileSync("js/config.js", "utf8");
    const m = cfg.match(/gameIds:\s*\[([\s\S]*?)\]/);
    return m ? [...m[1].matchAll(/"([^"]+)"/g)].map(x => x[1]) : [];
  } catch { return []; }
}
const protectedIds = new Set(readGameIds());

const filtered = [...byTitle.values()].filter(v =>
  !protectedIds.has(v.id) && !GAME_PATTERNS.test(v.title) && !DRAFT_TITLE.test(v.title)
);

/* --- 6. Sırala: views bilinenler öne (azalan), bilinmeyenler en sonda --- */
const list = filtered.sort((a, b) => {
  const av = a.views ?? -1, bv = b.views ?? -1;
  if (av !== bv) return bv - av;
  return (b.published || "").localeCompare(a.published || "");
});
const ids = list.slice(0, MAX_VIDEOS).map(v => v.id);

/* --- 7. Config dosyalarını güncelle --- */
let changed = false;
for (const file of CONFIG_FILES) {
  const cfg = fs.readFileSync(file, "utf8");
  const block = ids.map((id, i) =>
    `      "${id}"${i < ids.length - 1 ? "," : ""}`
  ).join("\n");

  const next = cfg.replace(
    /(videoIds:\s*\[)[\s\S]*?(\n\s*\])/,
    `$1\n${block}$2`
  );

  if (next === cfg) {
    console.log(`${file}: değişiklik yok — video listesi zaten güncel.`);
    continue;
  }
  fs.writeFileSync(file, next);
  changed = true;
  console.log(`${file}: güncellendi (${ids.length} video).`);
}

if (!changed) console.log("İki config de güncel — commit gerekmiyor.");
else {
  console.log("Sıralama (en çok izlenen → yeni):");
  for (const v of list.slice(0, MAX_VIDEOS)) {
    console.log(`  ${v.id}  views=${v.views ?? "?"}  ${v.title.slice(0, 50)}`);
  }
}