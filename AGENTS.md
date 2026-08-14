<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Portfolio (Siarhei Burakouski)

- UI blocks via **Magic UI MCP** ([docs](https://magicui.design/docs/mcp)).
- Cursor: `.cursor/rules/magic-ui-landings.mdc` applies under `src/`.
- `cn()` — `src/lib/utils.ts`.
- Job search: `.cursor/rules/candidate-profile.mdc`, `vacancy-search.mdc`, **`aggregator-search.mdc`** (Mechanic 1), `vacancy-analysis.mdc`, `cover-letter.mdc` / `european-cover-letter.mdc` (**язык письма = язык JD**), `job-search-context.md`.
- Morning digest → Telegram **New Job**: `.agents/skills/daily-job-digest/SKILL.md` · `job-search-daily/` · `scripts/telegram-job-digest.mjs` (chat/topic из env, не хардкод).
- HireHi/Hirify: оригинал + hh id **до** `да/да*`; fingerprint по hh/ATS id.
