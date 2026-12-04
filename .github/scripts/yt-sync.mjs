/* YouTube kanal RSS'inden son video ID'lerini çekip
   js/config.js içindeki youtube.videoIds dizisini günceller.
   GitHub Action tarafından çalıştırılır. */

const CHANNEL_ID = "UC1osc34xfn25nQWS-GTEjig";
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
const MAX_VIDEOS = 8;
const CONFIG_PATH = "js/config.js";

const res = await fetch(FEED_URL);
if (!res.ok) throw new Error(`RSS alınamadı: HTTP ${res.status}`);
const xml = await res.text();

const ids = [...xml.matchAll(/<yt:videoId>([^<]+)<\/yt:videoId>/g)]
  .map(m => m[1])
  .filter((v, i, a) => a.indexOf(v) === i)
  .slice(0, MAX_VIDEOS);

if (!ids.length) throw new Error("RSS'te video bulunamadı");

const fs = await import("fs");
let cfg = fs.readFileSync(CONFIG_PATH, "utf8");

const block = ids.map((id, i) =>
  `      "${id}"${i < ids.length - 1 ? "," : ""}`
).join("\n");

const next = cfg.replace(
  /(videoIds:\s*\[)[\s\S]*?(\n\s*\])/,
  `$1\n${block}$2`
);

if (next === cfg) {
  console.log("Değişiklik yok — video listesi zaten güncel.");
  process.exit(0);
}

fs.writeFileSync(CONFIG_PATH, next);
console.log(`Güncellendi: ${ids.join(", ")}`);
