// POST /api/quote → teklif formu → e-posta (Resend)
// Gerekli env: RESEND_API_KEY, MAIL_TO

const RESEND_KEY = process.env.RESEND_API_KEY || "";
const MAIL_TO = process.env.MAIL_TO || "";

function json(code, obj) {
  return new Response(JSON.stringify(obj), {
    status: code,
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}

export default async (req) => {
  if (req.method !== "POST") return json(405, { error: "Method not allowed" });

  let q;
  try { q = await req.json(); } catch { return json(400, { ok: false }); }
  const { name, contact, service, budget, note } = q || {};
  if (!name || !contact || !service || !note) return json(400, { ok: false, error: "Eksik alan" });

  if (RESEND_KEY && MAIL_TO) {
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${RESEND_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: "Teklif Formu <onboarding@resend.dev>",
          to: [MAIL_TO],
          reply_to: contact.includes("@") ? contact : undefined,
          subject: `Yeni Teklif Talebi — ${name} (${service})`,
          text:
            `Ad Soyad: ${name}\nİletişim: ${contact}\nHizmet: ${service}\n` +
            `Bütçe: ${budget || "Belirtilmedi"}\n\nNot:\n${note}`
        })
      });
      if (!r.ok) console.error("Resend hatası:", await r.text());
    } catch (e) {
      console.error("E-posta gönderilemedi:", e.message);
    }
  }

  return json(200, { ok: true });
};
