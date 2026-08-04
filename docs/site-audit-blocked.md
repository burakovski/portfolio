# Site-audit blocked / pending domain

**Canonical URL in repo:** `https://siarheiburakouski.eskviz.com`  
**Previous attempt:** `siarheiburakouski.com` — not registered / no DNS (abandoned).

## Status

Deploy + DNS for the Eskviz subdomain must be completed in **Vercel** (see `docs/deploy-vercel.md`). Hostfly DNS editor stays unused (NS on Vercel).

When live:

```bash
curl -sI https://siarheiburakouski.eskviz.com/ | head -5
```

Then: `Нужен аудит сайта https://siarheiburakouski.eskviz.com`  
→ `workspace/eskviz-landing/audits/siarheiburakouski.eskviz.com/<YYYY-MM-DD>/`
