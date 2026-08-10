---
name: daily-job-digest
description: >-
  Morning Product Designer job digest: Aggregator Search (Mechanic 1) per
  aggregator-search.mdc; Mechanic 2 TBD. Telegram New Job + job-search-daily/.
  Triggers: 09:00 GMT+3, «утренний поиск», «найди вакансии», «покажи найденные».
---

# Daily Job Digest (New Job)

Правила pipeline: **`.cursor/rules/aggregator-search.mdc`** (Mechanic 1).

Кандидат: `candidate-profile.mdc`, `vacancy-search.mdc`, `vacancy-analysis.mdc`, `job-search-context.md`.

## Triggers

| Фраза | Действие |
|-------|----------|
| 09:00 GMT+3 / «утренний поиск» | Полный Aggregator pipeline → Telegram → артефакт |
| «найди вакансии» / «проверь за сегодня» | **Новый** полный pipeline (не переиспользовать старый raw как замену) |
| «покажи найденные» | Таблица из `job-search-daily/` за сегодня (или последний файл) + Match/письма; без нового поиска |

История — только для dedupe, NEW/REPOSTED, проверки писем.

---

## Mechanic 1 — краткая карта

Полный текст: `aggregator-search.mdc`. Порядок **строго**:

```
collect ALL sources → merge → normalize → originals → dedupe
→ blacklist → history/fingerprint → REPOSTED → full JD → Match → output
```

**Не:** `search → analyze → stop`.

### Источники (все 8)

rabota.by · hh.ru · designer.ru · career.habr.com · getmatch.ru · geekjob.ru · hirehi.ru · hirify.me

### Raw без анализа

Минимум полей: `company`, `title`, `source`, `source_url`, `original_url?`, `publication_date`, `location`, `remote?`, `hirify_url?`, `hirehi_url?`.

Период Telegram/основной выдачи: **вчера + сегодня** (Minsk). Старше → `## Raw skipped (date)` в артефакте.

### Запросы

См. список в `aggregator-search.mdc` § Поисковые запросы — **несколько** на источник, не один.

### Повтор / REPOSTED

- **Повтор** = cover letter уже был (fingerprint совпал).
- **REPOSTED** = новая `publication_date` + письмо **>7 дней** назад → **да, повтор** + новое письмо.

### Выдача

| Канал | Что |
|-------|-----|
| **Telegram** | ≤10, stats + список, только original URL |
| **Чат** | **Полная** таблица (да/нет/Повтор), Quick copy, письма для да/да*/да, повтор |

---

## Pass 2

Если после Mechanic 1 в дайджесте **<5** строк с Отклик да/да*:

- Доп. запросы (Product UX, B2B SaaS designer, FinTech designer, Lead PD…)
- getmatch/geekjob — «за 3 дня» если сутки пустые
- hirify/hirehi — сортировка по дате, оригиналы обязательны

Всё ещё only yesterday/today для Telegram. Артефакт: `pass: 2`.

---

## Mechanic 2 — Web / Company Search

TBD. Отдельный raw → merge на шаге merge Mechanic 1. Не запускать без спецификации.

---

## Telegram

Topic: `message_thread_id=265`, chat `-1004366676583`.

**Шапка:**

```text
🔎 Vacancy Search — DD.MM.YYYY
Найдено: N · dedupe: M · Match≥75%: L · NEW: X · Reposted: Y
```

**Пункт (≤10):**

```text
1. Product Designer
в Компания
https://original-url
Remote
09.08.2026
```

```bash
cd /Users/siarhei/Documents/Projects/workspace/portfolio
node --env-file=../eskviz-landing/.env.local scripts/telegram-job-digest.mjs --file job-search-daily/YYYY-MM-DD.md
```

---

## Artifact `job-search-daily/YYYY-MM-DD.md`

```markdown
# New Job · YYYY-MM-DD

- timezone: Europe/Minsk
- generated_at: ISO
- mechanic: 1
- pass: 1 | 2

## Coverage Report
(rabota.by … hirify — checked/unavailable; raw/dedupe/match counts)

## List (Telegram)
…

## Items (all scored)
| # | role | company | url | location | published | match | apply | status |

status: NEW | REPOSTED | Повтор | RESERVE

## Reserve (65–74%)
…

## Raw skipped (date)
…

## Dedup merged
…
```

После поста → URL в `job-search-context.md` «Уже показывали»; при письме → «Лог откликов» + fingerprint в Vacancy history.

---

## Anti-patterns

- ≤10 в Telegram, но **не** ограничивать raw-сбор десяткой
- Не HireHi/Hirify как apply-URL
- Нe 2 письма в чат без полной таблицы
- hh API forbidden → web, не «0 вакансий»
- Нe расширять blacklist
