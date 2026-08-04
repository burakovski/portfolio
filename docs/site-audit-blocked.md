# Site-audit blocked: siarheiburakouski.com

**Date:** 2026-08-04  
**Canonical URL in repo:** `src/content/site.ts` → `https://siarheiburakouski.com`  
**Eskviz site-audit skill:** `.agents/skills/site-audit/SKILL.md` → artifacts under `workspace/eskviz-landing/audits/<domain>/<YYYY-MM-DD>/`

## Verdict

**Public Eskviz Client site-audit cannot run yet.** The domain does not resolve; there is no live HTTPS site to audit.

| Check | Result |
|-------|--------|
| `dig +short siarheiburakouski.com A` | *(empty)* |
| `dig +short siarheiburakouski.com AAAA` | *(empty)* |
| `curl -sI https://siarheiburakouski.com/` | `Could not resolve host` |
| `curl -L https://siarheiburakouski.com/` | HTTP code `000` (no connection) |
| `http://localhost:3002/` | **200** — portfolio dev server (Next.js) |

DNS trace stops at `.com` TLD with NSEC3 — no NS delegation for `siarheiburakouski.com`. The name is either unregistered or has no published DNS zone.

## Why Client deliverable is blocked

Eskviz site-audit (`platform/agents/prompts/site-audit.md`) audits **public production URLs** only. It requires:

- HTTPS availability, redirects, headers, SSL, robots/sitemap
- Lighthouse, mobile checks, registry lookups against the live domain
- Client report with clickable domain link in `.meta`

Localhost (`http://localhost:3002`) serves the correct portfolio build but **must not** be substituted as a Client audit target — that would misrepresent production hosting, DNS, SSL, and crawlability.

## What exists locally

- Repo: `workspace/portfolio`
- Dev: `npm run dev` → [http://localhost:3002](http://localhost:3002)
- Title/meta confirm portfolio: *Siarhei Burakouski — Product Designer*
- Temporary copy sources (not prod): [figma.site](https://siarheiburakouski.figma.site/), [super.site](https://siarheiburakouski.super.site/) — see `README.md`

## Unblock checklist

1. **Register or renew** `siarheiburakouski.com` at a registrar (if not owned).
2. **Publish DNS:** at minimum `A`/`AAAA` or `CNAME` for `@` and `www` pointing to hosting (Vercel, hoster.by, etc.).
3. **Deploy** the Next.js portfolio (`npm run build` + host of choice); ensure HTTPS certificate is active.
4. **Verify:** `curl -sI https://siarheiburakouski.com/` returns `HTTP/2 200` (or 301→200 on canonical).
5. **Re-run audit:** `Нужен аудит сайта https://siarheiburakouski.com` → artifacts in `workspace/eskviz-landing/audits/siarheiburakouski.com/<date>/`.

## Suggested deploy paths (pick one)

- **Vercel** — connect `portfolio` repo, set apex + `www`, align `site.url` with final canonical.
- **Static export + hoster.by** — same pattern as `eskviz-landing` if BY hosting is preferred.

Until step 4 passes, only repo-level QA (`quality-check.md`) or localhost notes apply — not Eskviz Client site-audit.

## Probe log (2026-08-04)

See `docs/site-audit-local-notes.md` for raw localhost snapshot used as internal reference only.
