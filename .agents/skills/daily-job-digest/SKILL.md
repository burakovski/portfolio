---
name: daily-job-digest
description: >-
  Morning Product Designer job digest for Siarhei: search fresh vacancies
  (yesterday/today), post numbered list to Telegram topic New Job, save artifact
  under job-search-daily/. Use when running the 09:00 GMT+3 digest, «утренний
  поиск вакансий», or when user says «покажи найденные вакансии».
---

# Daily Job Digest (New Job)

Кандидат и фильтры: `.cursor/rules/candidate-profile.mdc`, `vacancy-search.mdc`, `vacancy-analysis.mdc`, `job-search-context.md`.

## Triggers

1. **Утренний дайджест** (расписание 09:00 GMT+3 / Cursor Automation / «запусти утренний поиск») → поиск → Telegram → артефакт.
2. **«покажи найденные вакансии»** → таблица Match + письма для да/да* из **сегодняшнего** (или последнего) файла в `job-search-daily/`. **Не** искать заново, пока пользователь не попросит.

## Hard limits

- **≤ 10** вакансий за день.
- **Свежесть:** дата публикации = **вчера или сегодня** (календарный день Europe/Minsk). Старше → не включать (даже при высоком Match).
- Соответствие white/black list + **только remote** из РБ (hybrid → skip) + вне СНГ только CIS-core.
- ATS preferred location без Remote(any) → не включать.
- Дедуп: не включать URL из `job-search-context.md` → «Уже показывали», кроме случая обновлённой даты публикации → можно как «да, повтор» только на этапе «покажи найденные», не дублировать в утреннем списке без пометки.
- **HireHi / hirehi.ru / hirihi:** искать можно; в списке и письмах — **только оригинал** (hh / careers / LinkedIn). HireHi-URL запрещены (`vacancy-search.mdc`).

## Search order (обязательно)

Цель Pass 1+2: набрать **как можно больше** валидных (remote, фильтры, свежие) до потолка **10**. Не останавливаться на 2–3 матчах, пока не пройдены источники и запросы ниже.

### Pass 1 (широкий)

Пройти **все** блоки ниже; внутри блока — несколько запросов, не один.

1. **СНГ / RU:** hh.ru → rabota.by → HireHi (только как индекс) → Habr Career  
2. **International:** hirify.me → LinkedIn → Wellfound → Otta → Remote OK → We Work Remotely → Dribbble Jobs → Behance Jobs  
3. **EU/startup boards:** The Hub → Jobbsafari → Glassdoor → Get on Board  

**Запросы (минимум, по очереди):**  
Product Designer · Senior Product Designer · Product UX · UX/UI Designer (product / SaaS) · UI Designer product · Lead Product Designer (только если не office/hybrid).  

Фильтры на площадках где есть: remote / удалённо; дата = yesterday/today.  
Не брать marketing / graphic / motion / brand-only.  

Перед концом Pass 1: сверить, что по hh (и аналогам) реально просмотрены результаты за **вчера и сегодня**, не только первая страница одного запроса.

### Pass 2 (если после Pass 1 **count < 5**)

Запускать не только при пустом списке, а если после Pass 1 **меньше 5** вакансий в дайджесте.

Более глубокий проход: смежные формулировки (Product UX, UI/UX Designer product company, B2B SaaS designer, FinTech designer), Dou.ua / Djinni (не iGaming), careers CIS-founded EU (PandaDoc, Flo, JetBrains, Capital.com, TradingView, BetterMe, Muse…), повторный hirify/hh с другими фильтрами и сортировкой по дате. Всё ещё только yesterday/today. Добивать до ≤10.

Если после Pass 2 всё ещё **0** → в Telegram: одна строка `Новых вакансий за вчера–сегодня не найдено (Pass 1+2).` + сохранить артефакт с `count: 0`.  
Если Pass 2 не нужен (Pass 1 уже ≥5) → в артефакте `pass: 1`. Если Pass 2 запускался → `pass: 2` (даже если итого меньше 5).

## Morning output → Telegram topic **New Job**

Topic: `https://t.me/c/4366676583/265/266` → `message_thread_id=265`, chat `-1004366676583`.

Формат **каждого** пункта (verbatim structure):

```text
1. Product Designer
в Яндекс
https://…
Москва
06.08.2026
```

Правила строк:

1. Роль (как в вакансии)  
2. `в {Компания}`  
3. Ссылка (оригинал)  
4. Город / Remote / Hybrid + город  
5. Дата вакансии `DD.MM.YYYY`

Между пунктами — пустая строка. Заголовок сообщения:

```text
New Job · DD.MM.YYYY
≤10 · только вчера/сегодня · Minsk
```

Пост в Telegram:

```bash
cd /Users/siarhei/Documents/Projects/workspace/portfolio
node --env-file=../eskviz-landing/.env.local scripts/telegram-job-digest.mjs --file job-search-daily/YYYY-MM-DD.md
```

Или pipe текста: `node …/telegram-job-digest.mjs --stdin`

## Artifact (обязательно)

Файл: `job-search-daily/YYYY-MM-DD.md` (дата прогона, Minsk).

```markdown
# New Job · YYYY-MM-DD

- timezone: Europe/Minsk
- generated_at: ISO
- count: N
- pass: 1 | 2

## List (Telegram)

(тот же текст, что ушёл в топик)

## Items

| # | role | company | url | location | published | notes |
|---|------|---------|-----|----------|-----------|-------|
| 1 | … | … | … | … | YYYY-MM-DD | CIS / source |

## Dedup log

Добавить URL в `job-search-context.md` → «Уже показывали / рекомендовали» после поста.
```

## «покажи найденные вакансии»

1. Прочитать `job-search-daily/` за сегодня; если нет — последний файл.  
2. Для каждого item: полный JD (если ещё нет) → Match / Отклик по `vacancy-analysis.mdc`.  
3. Выдать по `vacancy-analysis.mdc` default: **таблица** (роль + **дата**; сортировка Отклик → дата desc) → **один Quick copy** → письма для да/да* по дате desc (`cover-letter.mdc`) со ссылкой под заголовком.  
4. Не пересылать заново в Telegram, если пользователь не просит.

## Anti-patterns

- Не постить >10.
- Не постить «почти свежие» (2+ дня).
- Не HireHi-ссылки.
- Не Western core вне СНГ без CIS-team.
- Не iGaming / gamedev / marketing-design / outstaff-only.
