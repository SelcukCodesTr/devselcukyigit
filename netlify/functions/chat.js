// POST /api/chat → Google Gemini (ücretsiz API anahtarı)
// Gerekli env: GEMINI_API_KEY (opsiyonel: GEMINI_MODEL)

const GEMINI_KEY = process.env.GEMINI_API_KEY || "";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.0-flash";
const SITE_NAME = "Selçuk Yiğit";

const KNOWLEDGE = `
Hizmetler: Web sitesi geliştirme, mobil uygulama, yapay zeka çözümleri, özel yazılım.
Projeler: Diggo e-ticaret storefront (Next.js), JarvisCore yerel AI ajan platformu (açık kaynak), Yıldızsavar Google Play uzay oyunu, English Word Rally eğitim uygulaması.
Genel fiyat aralıkları: tanıtım web sitesi 15.000-40.000 TL, kurumsal/e-ticaret sitesi 40.000-120.000 TL, özel yazılım ve oyun projeleri 100.000 TL ve üzeri. Kesin fiyat için teklif formu doldurulmalıdır.
Süre: basit siteler 1-2 hafta, büyük projeler birkaç ay. Revizyonlar kapsam dahilinde ücretsiz.
Uzaktan çalışılıyor; iletişim WhatsApp, e-posta veya online toplantı ile.
Teklif almak için iletişim sayfasındaki form doldurulabilir.
`;

function json(code, obj) {
  return new Response(JSON.stringify(obj), {
    status: code,
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}

export default async (req) => {
  if (req.method !== "POST") return json(405, { error: "Method not allowed" });
  if (!GEMINI_KEY) return json(503, { reply: null, error: "AI anahtarı tanımlı değil" });

  let body;
  try { body = await req.json(); } catch { return json(400, { reply: null }); }
  const message = body?.message;
  if (!message || typeof message !== "string") return json(400, { reply: null });

  const systemPrompt =
    `Sen ${SITE_NAME} adlı kişinin web sitesindeki yapay zeka asistanısın. ` +
    `Kendini tanıtma, sadece sorulara cevap ver. Türkçe konuş. ` +
    `Sadece aşağıdaki site bilgisine dayanarak cevapla; bilmiyorsan ` +
    `"Bunu netleştirmek için iletişim formunu doldurabilirsiniz" de. ` +
    `Fiyat sorularında kesin rakam verme, aralık veya "teklif formu" öner. ` +
    `Kısa ve nazik ol, en fazla 3-4 cümle.\n\nSite bilgisi:\n${KNOWLEDGE}`;

  const contents = (body.history || [])
    .filter(h => h && h.text)
    .slice(-10)
    .map(h => ({
      role: h.role === "user" ? "user" : "model",
      parts: [{ text: String(h.text).slice(0, 2000) }]
    }));
  contents.push({ role: "user", parts: [{ text: String(message).slice(0, 2000) }] });

  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_KEY}`;

  try {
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
    if (!r.ok) return json(502, { reply: "Asistan şu an yanıt veremiyor. Lütfen iletişim formunu kullanın." });
    const reply =
      data?.candidates?.[0]?.content?.parts?.map(p => p.text).join("")?.trim() ||
      "Üzgünüm, bir sorun oluştu.";
    return json(200, { reply });
  } catch {
    return json(502, { reply: "Asistan şu an yanıt veremiyor. Lütfen iletişim formunu kullanın." });
  }
};
