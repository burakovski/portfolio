# New Job daily digests

Артефакты утреннего поиска вакансий (Europe/Minsk).

- Skill: `.agents/skills/daily-job-digest/SKILL.md`
- Пост в Telegram: топик **New Job** (`message_thread_id=265`)
- Скрипт: `node --env-file=../eskviz-landing/.env.local scripts/telegram-job-digest.mjs --file job-search-daily/YYYY-MM-DD.md`

Имена файлов: `YYYY-MM-DD.md` (дата прогона).
