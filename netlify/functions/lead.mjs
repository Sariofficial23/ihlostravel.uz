// Ariza → Telegram. Netlify sozlamalarida TELEGRAM_BOT_TOKEN va TELEGRAM_CHAT_ID kerak.
const json = (body, status = 200) => Response.json(body, { status });
const clean = (v, max) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

export default async req => {
  if (req.method !== 'POST') return json({ ok: false }, 405);

  let data;
  try { data = await req.json(); } catch { return json({ ok: false }, 400); }
  if (!data || typeof data !== 'object') return json({ ok: false }, 400);
  if (data.company) return json({ ok: true }); // spam-bot to‘ldirgan yashirin maydon

  const name = clean(data.name, 100), phone = clean(data.phone, 30), message = clean(data.message, 500);
  if (!name || phone.replace(/\D/g, '').length < 9) return json({ ok: false }, 400);

  const token = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) {
    console.error('TELEGRAM_BOT_TOKEN yoki TELEGRAM_CHAT_ID sozlanmagan');
    return json({ ok: false }, 500);
  }

  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text: `Saytdan yangi ariza\n\nIsm: ${name}\nTelefon: ${phone}\nYo‘nalish: ${message || 'ko‘rsatilmagan'}` })
    });
    if (r.ok) return json({ ok: true });
    console.error('Telegram javobi:', r.status);
  } catch { console.error('Telegramga ulanib bo‘lmadi'); }
  return json({ ok: false }, 502);
};
