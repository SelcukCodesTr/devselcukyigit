# Kişisel Web Sitesi

Kendi portfolyo / iş tanıtım siteniz. Düz HTML/CSS/JS — kurulum gerektirmez.

## Çalıştırma

```
node server.js
```

Tarayıcıda açın: http://localhost:3000

> `server.js` olmadan da site çalışır; sadece AI chatbot ve e-posta pasif olur.
> Statik önizleme için: `python -m http.server 8000` veya VS Code "Live Server".

## İçerik Güncelleme

**Her şeyi `js/config.js` dosyasından yönetin:**

| Alan | Ne için |
|---|---|
| `SITE.name`, `tagline` | İsim ve slogan |
| `SITE.email`, `phone`, `whatsapp`, `address` | İletişim bilgileri |
| `SITE.socials` | Sosyal medya linkleri (boş bırakılan görünmez) |
| `SITE.youtube` | `channelId` girerseniz son videolar otomatik gelir; yoksa `videoIds` listesi |
| `SITE.stats` | Ana sayfadaki sayaçlar |
| `SITE.services` | Hizmet kartları + teklif formundaki seçenekler |
| `SITE.projects` | Projeler (`featured: true` → ana sayfada da görünür) |
| `SITE.analytics.gaId` | Google Analytics 4 ID'niz (G-...) |

Metinleri doğrudan HTML dosyalarında da düzenleyebilirsiniz (örn. `hakkimda.html`).

**Blog yazıları** `js/posts.js` içindedir — yeni yazı için listeye
`{ slug, title, date, excerpt, content }` nesnesi ekleyin; `blog.html` ve
`post.html?p=slug` otomatik listeler.

## AI Chatbot Kurulumu (ücretsiz)

1. https://aistudio.google.com → Google hesabınızla girin → **"Get API key"** → anahtar oluşturun (ücretsiz).
2. `.env.example` dosyasını `.env` olarak kopyalayın, `GEMINI_API_KEY` alanına yapıştırın.
3. `server.js` içindeki `KNOWLEDGE` metnini kendi hizmet/fiyat bilgilerinize göre güncelleyin.
4. `node server.js` yeniden başlatın → chatbot aktif.

Günlük ücretsiz limit aşılırsa site hata vermez; mesaj limiti (IP başına 30/saat) devreye girer.

## E-posta Bildirimi (ücretsiz)

1. https://resend.com → ücretsiz hesap → **API Keys** → anahtar oluşturun.
2. `.env` içine `RESEND_API_KEY` ve `MAIL_TO` (tekliflerin düşeceği adres) ekleyin.
3. Sunucuyu yeniden başlatın.

Ayar yoksa form yine çalışır: ziyaretçi WhatsApp üzerinden size ulaşır,
teklif konsola yazılır.

## WhatsApp

`js/config.js` → `SITE.whatsapp`: ülke kodu + numara, `+` ve boşluk olmadan
(örn. `905321234567`). Köşedeki yeşil buton ve iletişim formu bunu kullanır.

## Analitik Takip (GA4)

1. https://analytics.google.com → ücretsiz GA4 mülkü oluşturun → Ölçüm ID'si (`G-XXXX`).
2. `js/config.js` → `SITE.analytics.gaId` alanına yazın.

Takip edilen olaylar: sayfa görüntüleme, `whatsapp_click`, `chatbot_message`.
Form gönderimini de GA4 panelinden "generate_lead" olarak ekleyebilirsiniz.
