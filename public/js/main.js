{
  const $ = id => document.getElementById(id);
  const PHONE = '+998 97 164 55 77', WA = 'https://wa.me/998971645577?text=';

  // Mobil menyu
  const nav = $('nav'), burger = $('burger');
  const menu = on => { nav.classList.toggle('on', on); burger.setAttribute('aria-expanded', on); };
  burger.addEventListener('click', () => menu(!nav.classList.contains('on')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });

  // Paket tugmasi arizadagi yo‘nalishni o‘zi tanlab qo‘yadi
  document.querySelectorAll('[data-pack]').forEach(a =>
    a.addEventListener('click', () => { $('topic').value = a.dataset.pack; }));

  // Video faqat bosilganda yuklanadi
  $('play').addEventListener('click', () => {
    const v = $('video');
    v.controls = true;
    $('play').hidden = true; $('play').style.display = 'none';
    v.play().catch(() => {});
  });

  // Xarita faqat so‘ralganda yuklanadi
  $('showmap').addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = 'https://www.google.com/maps?q=41.3259647,69.2295181&z=17&output=embed';
    f.title = 'Ihlos Travel Toshkent ofisi xaritada';
    f.allowFullscreen = true;
    $('map').replaceChildren(f);
    $('showmap').remove();
  });

  // Ariza: Netlify function orqali Telegramga
  const form = $('lead'), note = $('note'), send = $('send');
  const say = (text, bad) => { note.textContent = text; note.classList.toggle('bad', !!bad); };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const name = $('name').value.trim(), phone = $('phone').value.trim();
    const nameBad = !name, phoneBad = phone.replace(/\D/g, '').length < 9;
    $('name').setAttribute('aria-invalid', nameBad);
    $('phone').setAttribute('aria-invalid', phoneBad);
    if (nameBad || phoneBad) {
      say(nameBad ? 'Ismingizni yozing.' : 'Telefon raqamini to‘liq yozing, masalan: 90 123 45 67.', true);
      $(nameBad ? 'name' : 'phone').focus();
      return;
    }
    const message = [$('topic').value, $('extra').value.trim()].filter(Boolean).join('. ');
    send.disabled = true; say('Yuborilmoqda…');
    try {
      const r = await fetch('/.netlify/functions/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, message, company: $('company').value })
      });
      const res = await r.json();
      if (!r.ok || !res.ok) throw 0;
      form.reset();
      say(`Rahmat, ${name}! Arizangiz yuborildi, tez orada bog‘lanamiz.`);
    } catch {
      say(`Ariza yuborilmadi. Qo‘ng‘iroq qiling: ${PHONE} yoki `, true);
      const a = document.createElement('a');
      a.href = WA + encodeURIComponent(`Assalomu alaykum! Ismim ${name}, telefon: ${phone}. ${message}`);
      a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'WhatsApp orqali yuboring';
      note.append(a, '.');
    } finally { send.disabled = false; }
  });

  $('year').textContent = new Date().getFullYear();
}
