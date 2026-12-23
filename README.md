# Ihlos Travel

Сайт ihlostravel1.uz: статические страницы и одна функция Netlify.

- `public/`: сам сайт. Тексты и цены в `index.html`, оформление в `css/style.css`, фото в `img/`.
- `netlify/functions/lead.mjs`: отправляет заявку с формы в Telegram.

## Настройка в Netlify

Папку публикации и функции Netlify берёт из `netlify.toml`. Для заявок добавьте переменные окружения (Project configuration → Environment variables):

- `TELEGRAM_BOT_TOKEN`: токен бота от @BotFather
- `TELEGRAM_CHAT_ID`: ID чата, куда приходят заявки

Пока их нет, форма предлагает посетителю позвонить или написать в WhatsApp. Токен нельзя хранить в репозитории.
