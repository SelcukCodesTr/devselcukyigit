/* ============================================================
   Yerel sunucu — iki iş yapar:
   1) Statik siteyi sunar (tarayıcıda açtığınız sayfalar)
   2) /api/chat  → Google Gemini (ücretsiz API anahtarı gerekir)
      /api/quote → E-posta gönderimi (Resend — ücretsiz katman)

   Kurulum:
     1) https://aistudio.google.com → ücretsiz "API Key" oluşturun
     2) https://resend.com → ücretsiz hesap + "API Key" oluşturun
     3) .env dosyası oluşturun (aşağıdaki .env.example'a bakın)
     4) `node server.js` → http://localhost:3000
   ============================================================ */

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

// .env dosyasını elle oku (bağımlılık yok)
try {
  fs.readFileSync(path.join(ROOT, ".env"), "utf8").split("\n").forEach(line => {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  });
} catch (_) { /* .env yoksa sorun değil */ }

const GEMINI_KEY = process.env.GEMINI_API_KEY || "";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.0-flash";
const RESEND_KEY = process.env.RESEND_API_KEY || "";
const MAIL_TO = process.env.MAIL_TO || "";   // tekliflerin düşeceği e-posta
const SITE_NAME = "Selçuk Yiğit";           // config.js ile aynı tutun

// Site bilgisi — chatbot'un "bilececeği" içerik.
// js/config.js içindeki chatbot.knowledge ile aynı şeyi buraya da yazın
// (ya da siteyi açıp config'i düzenledikten sonra burayı güncelleyin).
const KNOWLEDGE = `
Hizmetler: Web sitesi geliştirme, mobil uygulama, yapay zeka çözümleri, özel yazılım.
Hizmet paketleri: Landing Page 1.500 TL'den (1-2 günde teslim), AI Otomasyon & Bot 5.000 TL'den, E-Ticaret Başlangıç 8.000 TL'den, Web→Android Dönüşüm 10.000 TL'den (Play Store yayınlama dahil). Kesin fiyat için teklif formu doldurulmalıdır.
Projeler: Diggo e-ticaret storefront (Next.js), JarvisCore yerel AI ajan platformu (açık kaynak), Yıldızsavar Google Play uzay oyunu, English Word Rally eğitim uygulaması.
Genel fiyat aralıkları: tanıtım web sitesi 15.000-40.000 TL, kurumsal/e-ticaret sitesi 40.000-120.000 TL, özel yazılım ve oyun projeleri 100.000 TL ve üzeri. Kesin fiyat için teklif formu doldurulmalıdır.
Süre: basit siteler 1-2 hafta, büyük projeler birkaç ay. Revizyonlar kapsam dahilinde ücretsiz.
Uzaktan çalışılıyor; iletişim WhatsApp, e-posta veya online toplantı ile.
Teklif almak için iletişim sayfasındaki form doldurulabilir.
`

// Basit hız sınırı: IP başına saatte en fazla 30 mesaj
const chatHits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const arr = (chatHits.get(ip) || []).filter(t => now - t < 3600e3);
  if (arr.length === 0) chatHits.delete(ip);
  arr.push(now);
  chatHits.set(ip, arr);
  return arr.length > 30;
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml", ".ico": "image/x-icon", ".webp": "image/webp",
  ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8",
  ".mp4": "video/mp4", ".webm": "video/webm", ".xml": "application/xml; charset=utf-8"
};

function sendJson(res, code, obj) {
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(obj));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", c => { data += c; if (data.length > 1e5) req.destroy(); });
    req.on("end", () => { try { resolve(JSON.parse(data || "{}")); } catch (e) { reject(e); } });
    req.on("error", reject);
  });
}

/* ---------- /api/chat — Gemini ---------- */
async function handleChat(req, res, ip) {
  if (!GEMINI_KEY) {
    return sendJson(res, 503, { reply: null, error: "AI anahtarı tanımlı değil (.env → GEMINI_API_KEY)" });
  }
  if (rateLimited(ip)) {
    return sendJson(res, 429, { reply: "Çok fazla mesaj gönderdiniz. Lütfen biraz sonra tekrar deneyin veya iletişim formunu kullanın." });
  }

  const { message, history } = await readBody(req);
  if (!message || typeof message !== "string") return sendJson(res, 400, { reply: null });

  const systemPrompt =
    `Sen ${SITE_NAME} adlı kişinin web sitesindeki yapay zeka asistanısın. ` +
    `Kendini tanıtma, sadece sorulara cevap ver. Türkçe konuş. ` +
    `Sadece aşağıdaki site bilgisine dayanarak cevapla; bilmiyorsan ` +
    `"Bunu netleştirmek için iletişim formunu doldurabilirsiniz" de. ` +
    `Fiyat sorularında kesin rakam verme, aralık veya "teklif formu" öner. ` +
    `Kısa ve nazik ol, en fazla 3-4 cümle.\n\nSite bilgisi:\n${KNOWLEDGE}`;

  const contents = (history || [])
    .filter(h => h && h.text)
    .slice(-10)
    .map(h => ({
      role: h.role === "user" ? "user" : "model",
      parts: [{ text: String(h.text).slice(0, 2000) }]
    }));
  contents.push({ role: "user", parts: [{ text: String(message).slice(0, 2000) }] });

  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_KEY}`;

  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: { maxOutputTokens: 400, temperature: 0.7 }
    })
  });

  const data = await r.json();
  if (!r.ok) {
    console.error("Gemini hatası:", JSON.stringify(data).slice(0, 500));
    return sendJson(res, 502, { reply: "Asistan şu an yanıt veremiyor. Lütfen iletişim formunu kullanın." });
  }
  const reply =
    data?.candidates?.[0]?.content?.parts?.map(p => p.text).join("")?.trim() ||
    "Üzgünüm, bir sorun oluştu.";
  sendJson(res, 200, { reply });
}

/* ---------- /api/quote — teklif formu → e-posta ---------- */
async function handleQuote(req, res) {
  const q = await readBody(req);
  const { name, contact, service, budget, note } = q;
  if (!name || !contact || !service || !note) {
    return sendJson(res, 400, { ok: false, error: "Eksik alan" });
  }

  // WhatsApp yönlendirmesi her zaman çalışır; e-posta ek olarak dener.
  if (RESEND_KEY && MAIL_TO) {
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${RESEND_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: "Teklif Formu <onboarding@resend.dev>", // kendi domain'inizi alınca değiştirin
          to: [MAIL_TO],
          reply_to: contact.includes("@") ? contact : undefined,
          subject: `Yeni Teklif Talebi — ${name} (${service})`,
          text:
            `Ad Soyad: ${name}\nİletişim: ${contact}\nHizmet: ${service}\n` +
            `Bütçe: ${budget || "Belirtilmedi"}\n\nNot:\n${note}`
        })
      });
      if (!r.ok) console.error("Resend hatası:", await r.text());
    } catch (e) { console.error("E-posta gönderilemedi:", e.message); }
  } else {
    console.log("\n=== YENİ TEKLİF TALEBİ ===");
    console.log(`Ad: ${name}\nİletişim: ${contact}\nHizmet: ${service}\nBütçe: ${budget || "-"}\nNot: ${note}\n==========================\n`);
  }

  sendJson(res, 200, { ok: true });
}

/* ---------- Statik dosya sunumu ---------- */
function serveStatic(req, res) {
  let urlPath = decodeURIComponent(req.url.split("?")[0]);
  if (urlPath === "/") urlPath = "/index.html";
  const filePath = path.normalize(path.join(ROOT, urlPath));
  if (!filePath.startsWith(ROOT + path.sep) && filePath !== ROOT) { res.writeHead(403); return res.end("Forbidden"); }

  // Hassas dosya/dizinleri sunma (.env, .git, gizli dosyalar)
  const rel = path.relative(ROOT, filePath);
  const firstSeg = rel.split(path.sep)[0] || "";
  if (rel === "" || firstSeg.startsWith(".") || rel.includes(path.sep + ".")) {
    res.writeHead(403); return res.end("Forbidden");
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      // SPA benzeri: bulunamayan sayfayı index'e düşürme, 404 ver
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("404 — Sayfa bulunamadı");
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(filePath)] || "application/octet-stream" });
    res.end(data);
  });
}

http.createServer(async (req, res) => {
  const ip = req.socket.remoteAddress || "";
  try {
    if (req.method === "POST" && req.url === "/api/chat") return await handleChat(req, res, ip);
    if (req.method === "POST" && req.url === "/api/quote") return await handleQuote(req, res);
    if (req.method === "GET" && req.url === "/api/health") return sendJson(res, 200, { ok: true });
    if (req.method === "GET") return serveStatic(req, res);
    sendJson(res, 405, { error: "Method not allowed" });
  } catch (e) {
    console.error(e);
    sendJson(res, 500, { error: "Sunucu hatası" });
  }
}).listen(PORT, () => {
  console.log(`\n  Site hazır: http://localhost:${PORT}\n`);
  console.log(`  Chatbot: ${GEMINI_KEY ? "aktif (Gemini)" : "pasif — .env içine GEMINI_API_KEY ekleyin"}`);
  console.log(`  E-posta: ${RESEND_KEY && MAIL_TO ? `aktif → ${MAIL_TO}` : "pasif — .env içine RESEND_API_KEY ve MAIL_TO ekleyin (yoksa konsola yazar)"}\n`);
});
