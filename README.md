# portfolio

Персональный сайт-портфолио Сергея Бураковского (Product Designer · Senior).

**Prod:** [https://siarheiburakouski.eskviz.com](https://siarheiburakouski.eskviz.com) (Vercel; DNS в зоне `eskviz.com` на Vercel — Hostfly не трогаем). Деплой: `docs/deploy-vercel.md`.

## Локальный запуск

```bash
npm install
npm run dev
```

[http://localhost:3002](http://localhost:3002) — закладка: **Portfolio — local**.

## Структура

- `/` — горизонтальный скролл (desktop): Intro → Cases → Process → Achievements → Social → CTA
- `/cases/[slug]` — кейсы (Eldorado, Floks, OnticoGPT, My Lawyer, …)
- `/about` · `/experience` · `/education` · `/stack` · `/skills`

Контент: `src/content/`. Стиль: ink / cream / `#FF4D00`, Unbounded + Manrope.

## Материалы

- CV: `public/cv/`
- Плейсхолдеры: `public/media/placeholders/`

## Источники копирайта

- https://siarheiburakouski.figma.site/
- https://siarheiburakouski.super.site/
- CV RU/EN + Avito PDF + LinkedIn Experience
