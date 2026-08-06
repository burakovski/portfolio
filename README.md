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

- CV: `public/cv/` (`cv-ru-designer-burakouski.pdf`, `cv-en-designer-burakouski.pdf`)
- HR-доступ к сайту: [https://siarheiburakouski.eskviz.com/hr](https://siarheiburakouski.eskviz.com/hr)
- Плейсхолдеры: `public/media/placeholders/`

## Поиск работы (Cursor rules)

Правила в `.cursor/rules/` — агент читает их в этом репо. Контекст и лог откликов: `job-search-context.md`.

| Файл | Зачем |
|------|--------|
| `candidate-profile.mdc` | Профиль только из CV/сайта + prefs (remote, ТК/ГПХ, blacklist) |
| `vacancy-analysis.mdc` | Match Score, фильтры отклика, форматы ответа |
| `vacancy-search.mdc` | White/black list отраслей при самостоятельном поиске |
| `cover-letter.mdc` | Сопроводительные: решение задач компании, 1 главный кейс, ≤800 зн., Copy-fence |

### Как пользоваться в чате

1. **Разобрать ссылки** — вставь URL hh (или текст JD). Ответ по умолчанию: таблица (Match · отклик · комментарий) + письма для «да» / «да*» каждое в отдельном code block (Copy → hh).
2. **Подробный разбор** — напиши «подробнее» (по одной или всем из батча): критерии, HR-риски, почему Match.
3. **Найти вакансии** — «найди вакансии …» (домен, город, Senior и т.д.). Агент идёт по white list, режет black list, считает Match, сортирует, отдаёт ту же таблицу.
4. **Лог** — после отклика можно попросить дописать строку в `job-search-context.md`.

Жёсткие фильтры отклика: нужна удалёнка (remote/hybrid); ок ТК РБ / ТК РФ / ГПХ; вилку ЗП пока не смотрим; skip — казино/ставки, gamedev, comm/marketing design и остальной black list из `vacancy-search.mdc`.

## Источники копирайта

- https://siarheiburakouski.figma.site/
- https://siarheiburakouski.super.site/
- CV RU/EN + Avito PDF + LinkedIn Experience
