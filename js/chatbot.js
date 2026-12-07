/* AI Chatbot widget'ı.
   - SITE.chatbot.enabled false ise hiç çalışmaz.
   - /api/chat endpoint'i yoksa (server.js çalışmıyorsa)
     kibar bir "formu doldurun" mesajı gösterir. */
(function () {
  "use strict";

  if (!SITE.chatbot || !SITE.chatbot.enabled) return;

  const floatBtn = document.getElementById("chat-float");
  const win = document.getElementById("chat-window");
  const body = document.getElementById("chat-body");
  const input = document.getElementById("chat-text");
  const sendBtn = document.getElementById("chat-send");
  const closeBtn = document.getElementById("chat-close");
  const title = document.getElementById("chat-title");

  if (!floatBtn || !win) return;
  title.textContent = SITE.chatbot.name;

  let greeted = false;
  let busy = false;

  function addMsg(text, who) {
    const div = document.createElement("div");
    div.className = "msg " + who;
    div.textContent = text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
  }

  function open() {
    win.classList.add("open");
    if (!greeted) {
      greeted = true;
      addMsg(SITE.chatbot.welcome, "bot");
    }
    input.focus();
  }
  function close() { win.classList.remove("open"); }

  floatBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  sendBtn.addEventListener("click", send);
  input.addEventListener("keydown", e => { if (e.key === "Enter") send(); });

  async function send() {
    const text = input.value.trim();
    if (!text || busy) return;
    input.value = "";
    addMsg(text, "user");
    busy = true;
    addMsg("...", "bot");
    const thinking = body.lastChild;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: getHistory()
        })
      });
      const data = await res.json();
      thinking.textContent = data.reply || "Üzgünüm, bir sorun oluştu.";
      window.trackEvent && window.trackEvent("chatbot_message");
    } catch (_) {
      thinking.remove();
      // Sunucu yoksa: basit yerel bilgi eşleştirmesiyle cevap dene.
      const reply = offlineAnswer(text);
      if (reply) addMsg(reply, "bot");
      else addMsg(
        (SITE.chatbot && SITE.chatbot.offlineMsg) ||
        "Şu an yapay zeka asistanı aktif değil. " +
        "Teklif için lütfen iletişim formunu doldurun veya WhatsApp'tan yazın.",
        "bot"
      );
    }
    busy = false;
    body.scrollTop = body.scrollHeight;
  }

  function getHistory() {
    return [...body.querySelectorAll(".msg")].slice(-10).map(m => ({
      role: m.classList.contains("user") ? "user" : "model",
      text: m.textContent
    }));
  }

  // Sunucu kapalıyken: anahtar kelimeyle yerel cevap.
  function offlineAnswer(text) {
    const t = text.toLocaleLowerCase("tr");
    const cb = SITE.chatbot || {};
    if (/(fiyat|ücret|kaç ?tl|kaçpara|ne ?kadar|price|cost|bütçe|butce)/.test(t) && cb.priceInfo) {
      return cb.priceInfo + " Detaylı teklif için iletişim formundan WhatsApp'a yazabilirsiniz.";
    }
    if (/(hizmet|neler|paket|servic)/.test(t) && Array.isArray(SITE.services) && SITE.services.length) {
      const list = SITE.services.map(s => `• ${s.title}${s.price ? " — " + s.price : ""}`).join("\n");
      return "Hizmet paketlerimiz:\n" + list + "\nDetay için WhatsApp'tan yazabilirsiniz.";
    }
    if (/(selam|merhaba|hi|hello)/.test(t)) {
      return cb.welcome || "Merhaba! Nasıl yardımcı olabilirim?";
    }
    return null;
  }
})();
