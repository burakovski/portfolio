# Internal notes — localhost only (not Client deliverable)

**Domain probed:** `siarheiburakouski.com` — **not live**  
**Local substitute:** `http://localhost:3002/` — portfolio dev server, 2026-08-04

## Production probes

```text
curl -sI --max-redirs 0 -A 'Mozilla/5.0' https://siarheiburakouski.com/
→ Could not resolve host

curl -s -o /dev/null -w "%{http_code} %{url_effective}\n" -L https://siarheiburakouski.com/
→ 000 https://siarheiburakouski.com/

dig +short siarheiburakouski.com A
→ (empty)

dig +short siarheiburakouski.com AAAA
→ (empty)
```

## Localhost snapshot (for post-deploy diff)

| Item | Value |
|------|-------|
| Status | 200 OK |
| Server | Next.js dev (`X-Powered-By: Next.js`) |
| Title | Siarhei Burakouski — Product Designer |
| H1 | sr-only: «Siarhei Burakouski — Product Designer» |
| og:url | https://siarheiburakouski.com (metadata only; domain not live) |
| Sections | hero, cases, process, achievements, social, contact |
| robots/sitemap | Generated routes exist in repo (`src/app/robots.ts`, `sitemap.ts`) — not fetchable on prod until deploy |

## After deploy

Delete or archive this file; run full Eskviz audit into:

`workspace/eskviz-landing/audits/siarheiburakouski.com/<YYYY-MM-DD>/`

Expected Client filenames:

- `report/Eskviz-аудит для siarheiburakouski.com от DD.MM.YYYY.html`
- `report/Eskviz-аудит для siarheiburakouski.com от DD.MM.YYYY.md`
