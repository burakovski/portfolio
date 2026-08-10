# New Job daily digests

Артефакты утреннего поиска вакансий (Europe/Minsk).

- Skill: `.agents/skills/daily-job-digest/SKILL.md`
- Pipeline: `npm run jobs:daily` → agent Match → Telegram
- Пост: `node --env-file=../eskviz-landing/.env.local scripts/telegram-job-digest.mjs --file job-search-daily/YYYY-MM-DD.md`

## Файлы за дату `YYYY-MM-DD`

| Файл | Источник |
|------|----------|
| `YYYY-MM-DD-hh-kz-raw.json` | Mechanic 1 — hh.kz |
| `YYYY-MM-DD-company-by-raw.json` | Mechanic 2 — BY pool |
| `YYYY-MM-DD-company-kz-raw.json` | Mechanic 2 — KZ pool |
| `YYYY-MM-DD-company-a-raw.json` | Mechanic 2 — Tier A |
| `YYYY-MM-DD-agent-raw.json` | Mechanic 1 — агент (rabota, hh.ru, …) |
| `YYYY-MM-DD-merged-raw.json` | merge + dedupe + freshness |
| `scripts/data/discovery-sources.json` | weekly discovery list |
| `YYYY-MM-DD.md` | финальный дайджест (Match, TG list) |

История вакансий: `job-search-context.md` (не отдельный JSON).

Pass 2 если <5 да/да* · Discovery site: — weekly, не daily.
