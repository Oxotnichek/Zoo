# ЗооДомик

Интернет-магазин кормов и аксессуаров для питомцев. Статический фронтенд на Vite — готов к выкладке на Netlify, Vercel или любой хостинг со статикой.

## Быстрый старт

```bash
npm install
npm run dev
```

Сайт: [http://localhost:5173](http://localhost:5173)

## Сборка для продакшена

```bash
npm run build
npm run preview
```

Папка `dist/` — готовый сайт для загрузки. Сборка идёт через `node scripts/build.mjs` и **не требует** установки Vite (работает даже без `npm install`).

Опционально, если сеть есть: `npm install` и `npm run build:vite` — бандл через Vite.

## Деплой

### Netlify
1. Залейте репозиторий на GitHub.
2. New site → Import → build command `npm run build`, publish `dist`.
3. Или: `npx netlify deploy --prod --dir=dist`

### Vercel
1. Import project → Framework Vite → Output `dist`.
2. Или: `npx vercel --prod`

### Обычный хостинг (Timeweb, Beget, GitHub Pages)
Загрузите содержимое `dist/` в корень сайта. Для SPA-роутинга по hash (`#product/...`) отдельный rewrite не обязателен.

## Заявки и заказы

Формы (звонок, контакты, заказ) сохраняют заявки локально и, если задан webhook, отправляют JSON на сервер.

1. Либо впишите URL в `site.config.js` → `STATIC_LEADS_WEBHOOK`
2. Либо (если используете Vite): `.env` с `VITE_LEADS_WEBHOOK=https://formspree.io/f/ВАШ_ID`
3. Пересоберите: `npm run build`

Без webhook сайт работает: заказ сохраняется в `localStorage` браузера (демо). Для реальных продаж webhook обязателен.

## Структура

| Путь | Назначение |
|------|------------|
| `index.html` | Витрина, каталог, карточка товара |
| `app.js` | UI, корзина, роутинг |
| `products.js` | Каталог |
| `site.config.js` | Телефон, почта, URL |
| `leads.js` | Отправка заявок |
| `public/` | favicon, robots, sitemap, фото категорий |
| `privacy.html` | Политика конфиденциальности |
| `404.html` | Страница 404 |

## Оплата

В чекауте есть:
- курьер / самовывоз (доставка 200 ₽, бесплатно от 3 000 ₽)
- карта онлайн, СБП, наличные / карта при получении
- демо-оплата онлайн (без банка) или реальный редирект, если задан `SITE.payment.createUrl`

Для ЮKassa / Т‑Банка поднимите backend endpoint, который создаёт платёж и возвращает `{ "confirmationUrl": "..." }`, и пропишите его в `site.config.js` → `payment.createUrl`.

## Перед публикацией

Сайт публикуется на GitHub Pages: https://oxotnichek.github.io/Zoo/

1. Если появится свой домен — поправьте `site.config.js` и meta-теги.
2. Webhook заявок + `payment.createUrl` для боевой оплаты.
3. Проверьте телефон и почту в контактах.
4. При желании замените фото товаров на свои файлы в `public/`.
