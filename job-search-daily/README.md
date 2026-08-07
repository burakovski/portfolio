# New Job daily digests

Артефакты утреннего поиска вакансий (Europe/Minsk).

- Skill: `.agents/skills/daily-job-digest/SKILL.md`
- Пост в Telegram: топик **New Job** (`message_thread_id=265`)
- Скрипт: `node --env-file=../eskviz-landing/.env.local scripts/telegram-job-digest.mjs --file job-search-daily/YYYY-MM-DD.md`
- Pass 1 широкий (несколько запросов/источников, цель добить до 10); **Pass 2 если count < 5**

Имена файлов: `YYYY-MM-DD.md` (дата прогона).
