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

- CV EN: `public/cv/Siarhei_Burakouski_ATS_CV.pdf` · `…_Visual_CV.pdf` (+ `.docx`). Master — только локально, не в git.
- CV RU: `public/cv/cv-ru-designer-burakouski.pdf`
- Legacy EN: `public/cv/cv-en-designer-burakouski.pdf`
- HR-доступ RU/CIS: [https://siarheiburakouski.eskviz.com/hr](https://siarheiburakouski.eskviz.com/hr) (`utm_campaign=hr`)
- HR-доступ EU/EN: [https://siarheiburakouski.eskviz.com/hr/en](https://siarheiburakouski.eskviz.com/hr/en) — English UI + полный доступ + `utm_campaign=hr_eu` / `utm_source=hr_link_eu`
- Плейсхолдеры: `public/media/placeholders/`

## Поиск работы (Cursor rules)

Правила в `.cursor/rules/` — агент читает их в этом репо. Контекст и лог: `job-search-context.md`. Master-дамп: `job-search-master-resume-en.txt`.

| Файл | Зачем |
|------|--------|
| `candidate-profile.mdc` | Профиль + prefs (remote, ТК/ГПХ, blacklist) |
| `cv-versions.mdc` | ATS / Visual / Master — что слать и как адаптировать |
| `eu-application-fields.mdc` | EU-формы: salary, date available, LinkedIn, referral, CV |
| `vacancy-analysis.mdc` | Match Score, фильтры, форматы ответа |
| `vacancy-search.mdc` | White/black list при поиске вакансий |
| `cover-letter.mdc` | Письма для HR: интерес → опыт → польза; Copy-fence |

### CV: какую версию слать

| Версия | Куда |
|--------|------|
| **ATS** | LinkedIn, Ashby, Greenhouse, Lever, формы на сайтах |
| **Visual** | Прямое письмо/Telegram рекрутеру или HM |
| **Master** | Не слать. База для Cursor: «собери CV под вакансию» |

### Как пользоваться в чате

1. **Разобрать ссылки** — URL hh / JD → таблица + письма (Copy-fence) для «да»/«да*»; к EN/EU — ATS CV + Application fields.
2. **Подробнее** — критерии Match, HR-риски.
3. **Найти вакансии** — white/black list + Match.
4. **Собери CV под вакансию** — только из Master, без выдумок; ATS+Visual согласовать.
5. **Лог** — строка в `job-search-context.md`.

Жёсткие фильтры: remote/hybrid; ТК РБ / ТК РФ / ГПХ; ЗП пока не фильтруем; blacklist — `vacancy-search.mdc`.

### Утренний pipeline (скрипты)

```bash
npm run jobs:daily          # BY + KZ + Tier A + hh.kz + merge
npm run jobs:merge          # только merge raw JSON
```

Skill: `.agents/skills/daily-job-digest/SKILL.md` · артефакты: `job-search-daily/`

## Источники копирайта

- https://siarheiburakouski.figma.site/
- https://siarheiburakouski.super.site/
- CV RU/EN + Avito PDF + LinkedIn Experience
