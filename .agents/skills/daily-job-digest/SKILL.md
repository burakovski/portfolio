---
name: daily-job-digest
description: >-
  Morning Product Designer job digest: dual mechanics (Aggregator + Company),
  merge, Match in agent pass. Telegram New Job + job-search-daily/. Triggers:
  09:00 GMT+3, «утренний поиск», «найди вакансии», «покажи найденные».
---

# Daily Job Digest (New Job)

Правила pipeline: **`.cursor/rules/aggregator-search.mdc`**.

Кандидат: `candidate-profile.mdc`, `vacancy-search.mdc`, `vacancy-analysis.mdc`, `job-search-context.md`.

## Triggers

| Фраза | Действие |
|-------|----------|
| 09:00 GMT+3 / «утренний поиск» | Scripted fetch + merge → agent Mechanic 1 → Match → Telegram → артефакт |
| «найди вакансии» / «проверь за сегодня» | **Новый** полный pipeline (не переиспользовать старый raw) |
| «покажи найденные» | Таблица из `job-search-daily/` за сегодня + Match/письма; **без** нового поиска |

История — только для dedupe, NEW/REPOSTED, проверки писем. Source of truth: **`job-search-context.md`** (не отдельный vacancies-history.json).

---

## Daily pipeline (конвейер)

```
09:00 Minsk
│
├─ [SCRIPT] npm run jobs:daily
│   ├─ primary fetch (--days 2): hh.kz, BY, KZ, Tier A
│   ├─ backfill fetch (--days 7): same pools → *-backfill-raw.json
│   └─ merge (primary + backfill NEW only, history from context.md)
│
├─ [AGENT] Mechanic 1 — rabota, hh.ru, designer, habr, getmatch, geekjob, hirehi, hirify
│   → job-search-daily/YYYY-MM-DD-agent-raw.json (optional)
│   → npm run jobs:merge
│
├─ [AGENT] blacklist → history → full JD → prefs (BY/KZ eligibility + CIS-core EU/US)
│   → Match → Отклик (prefs > Match)
│
├─ job-search-daily/YYYY-MM-DD.md (полная таблица)
├─ telegram-job-digest.mjs (≤10 NEW, **без писем**)
└─ update job-search-context.md

Cover letters: только «покажи найденные» / явный запрос — **не в cron/TG**.
Internet discovery (site:greenhouse…): **weekly** или Pass 2, не daily.
Tier C (Big Tech): **weekly** (`jobs:company-search:all`), не daily.
```

### Команды

```bash
cd /Users/siarhei/Documents/Projects/workspace/portfolio

npm run jobs:daily              # fetch BY/KZ/A + hh.kz + merge + stub .md
npm run jobs:daily:fetch        # только scripted fetch
npm run jobs:daily:merge        # только merge (если raw уже есть)
npm run jobs:merge              # merge сегодня (Minsk date)
npm run jobs:merge -- --date 2026-08-10 --days-primary 2 --days-backfill 7
npm run jobs:daily -- --no-backfill   # skip 7d pass (faster)

# Отдельные каналы
npm run jobs:aggregator-hh-kz -- --days 2
npm run jobs:company-search:by -- --days 2
npm run jobs:company-search:kz -- --days 2
node scripts/company-careers-search.mjs --priority A --days 2 --out job-search-daily/YYYY-MM-DD-company-a-raw.json
```

---

## Два механизма (merge только перед dedupe)

**Mechanic 1 — Aggregator:** rabota.by · hh.ru · designer.ru · career.habr.com · getmatch · geekjob · hirehi · hirify · **hh.kz · almaty.hh.kz**

**Mechanic 2 — Company/ATS:** `company-careers-search.mjs` + `scripts/data/company-careers-watchlist.json`

| Расписание | Pool |
|------------|------|
| **Daily** | BY Tier A, KZ, Product Tier A, hh.kz |
| **2–3×/week** | `--priority EU` |
| **Weekly** | `--all` (Tier C Big Tech) |

Merge: `scripts/merge-job-raw.mjs` · lib: `scripts/lib/job-merge.mjs`

Авто-входы merge для даты `YYYY-MM-DD`:

- `YYYY-MM-DD-hh-kz-raw.json` (+ `-backfill-`)
- `YYYY-MM-DD-company-by-raw.json` (+ backfill)
- `YYYY-MM-DD-company-kz-raw.json` (+ backfill)
- `YYYY-MM-DD-company-a-raw.json` (+ backfill)
- `YYYY-MM-DD-agent-raw.json` (после agent Mechanic 1)

Выход: `YYYY-MM-DD-merged-raw.json` + `.md` (freshness, FAST APPLY hints, rolling 7d KPI)

---

## Market downturn (2026)

**Coverage + speed + relevance** — не «stop at Match 75%».

| Stage | Strict? |
|-------|---------|
| Discovery / raw | Широкий (adjacent titles, 7d backfill NEW) |
| Black List / must-have | Жёсткий |
| Prefs (geo, hybrid, CIS) | Жёсткий для **да**; **да*** для UNKNOWN |
| Match | Ранжирование; Reserve 65–74%; Opportunistic 60–64% только в `.md` |
| Telegram | ≤10: FAST APPLY → freshness → Match (не только ≥75%) |

Weekly discovery: `scripts/data/discovery-sources.json` (Wellfound, Remote Rocketship, site: ATS).

---

## Geo / eligibility (два слоя)

**Слой A — prefs (все вакансии):** remote из РБ; hybrid обязателен → нет; «удалённо по РФ» → нет; EU/US/Poland → CIS-core; Black List.

**Слой B — channel (KZ/BY компании):**

- KZ: `scripts/lib/kz-eligibility.mjs` — `REMOTE_BY` / `REMOTE_CIS` / `UNKNOWN` (да*) / `REMOTE_KZ_ONLY` / `HYBRID_KZ` → нет
- BY: `scripts/lib/by-eligibility.mjs` — per vacancy; «белорусское происхождение» ≠ «нанимает из BY»

ATS `remote: true` у KZ-компании **не** = remote из BY автоматом.

---

## Порядок после merge

```
normalize (в merge) → find originals (Hirify/HireHi!) → dedupe (в merge)
→ blacklist → history/fingerprint → REPOSTED → full JD → prefs + eligibility → Match → output
```

**Не:** `search → analyze → stop`.

Период **Telegram:** primary **вчера + сегодня**. Backfill 3–7d — только в `.md` (BACKFILL), не TG.

### Повтор / REPOSTED

- **Повтор** = cover letter уже был (fingerprint совпал) → не писать снова
- **REPOSTED** = новая `publication_date` + письмо **>7 дней** → **да, повтор** + новое письмо
- **APPLIED** — не в автоматике; только ручной «Лог откликов» в context.md

### Match vs Отклик

- **Match %** — fit по роли (скиллы, domain)
- **Отклик** — да/да*/нет/Повтор; **prefs важнее Match**
- Reserve 65–74% — секция в артефакте, не в TG

---

## Pass 2

Если после полного pipeline **<5** строк с Отклик да/да*:

- Доп. queries (Product UX, B2B SaaS, FinTech, Lead PD…)
- getmatch/geekjob — «за 3 дня»
- hirify/hirehi — по дате, оригиналы обязательны
- **Discovery** `site:greenhouse.io` — если ещё не делали на неделе

Артефакт: `pass: 2`.

---

## agent-raw.json (Mechanic 1 от агента)

```json
{
  "date": "YYYY-MM-DD",
  "mechanic": "1-agent",
  "items": [
    {
      "company": "…",
      "title": "…",
      "source": "hh.ru",
      "source_url": "…",
      "original_url": "…",
      "publication_date": "YYYY-MM-DD",
      "location": "…",
      "remote": true
    }
  ]
}
```

После записи: `npm run jobs:merge -- --date YYYY-MM-DD`

---

## Telegram

Topic: `message_thread_id=265`, chat `-1004366676583`.

```bash
node --env-file=../eskviz-landing/.env.local scripts/telegram-job-digest.mjs --file job-search-daily/YYYY-MM-DD.md
```

≤10 пунктов: **FAST APPLY** → freshness → Match. Stats + original URL. **Без cover letters.**

---

## Artifact `job-search-daily/YYYY-MM-DD.md`

Stub создаёт `daily-vacancy-pipeline.mjs`; agent дополняет после Match.

```markdown
# New Job · YYYY-MM-DD
## KPI (today + rolling 7d)
## Coverage Report
## List (Telegram)
## Items (all scored)
## Reserve (65–74%)
## Opportunistic (60–64%)
## Raw skipped (date)
## Dedup merged
```

После поста → URL в `job-search-context.md`; при письме → fingerprint + `cover_letter_created_at`.

---

## Anti-patterns

- ≤10 в Telegram, но **не** ограничивать raw-сбор десяткой
- Не HireHi/Hirify как apply-URL
- Не cover letters в cron/TG
- Не 2 письма в чат без полной таблицы
- hh API forbidden → web, не «0 вакансий»
- Не расширять blacklist
- Не daily Tier C + site: discovery
