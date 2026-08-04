# Deploy — Vercel + subdomain

**Prod URL:** https://siarheiburakouski.eskviz.com  
**Repo:** https://gitlab.com/burakovskiserje/portfolio  
**Canonical in code:** `site.url` in `src/content/site.ts`

## Architecture (same as Eskviz)

| Piece | Where |
|-------|--------|
| Registrar | Hostfly (do **not** edit DNS there) |
| DNS zone for `eskviz.com` | **Vercel** Domains → eskviz.com → DNS Records |
| Studio site | hoster.by |
| Portfolio app | **this** Vercel project |

## Manual steps (owner)

### A. Create / link Vercel project
1. [vercel.com](https://vercel.com) → **Add New Project**
2. Import GitLab `burakovskiserje/portfolio`
3. Framework: Next.js · Root: `.` · Build: default (`next build`)
4. Deploy once (gets `*.vercel.app`)

### B. DNS (Vercel zone of `eskviz.com`)
1. Open the **existing** Vercel project that owns `eskviz.com` DNS (Eskviz bots / domain)
2. **Domains → eskviz.com → DNS Records**
3. Add:

| Name | Type | Value |
|------|------|--------|
| `siarheiburakouski` | CNAME | `cname.vercel-dns.com` |

4. Do **not** change `@`, `www`, MX, SPF, DKIM

### C. Attach domain to portfolio project
1. Portfolio Vercel project → **Settings → Domains**
2. Add `siarheiburakouski.eskviz.com`
3. Wait until **Valid** + SSL issued

### D. Verify
```bash
dig +short siarheiburakouski.eskviz.com CNAME
curl -sI https://siarheiburakouski.eskviz.com/ | head -8
```

Hostfly: ignore red “DNS error” if NS are on Vercel — expected.

## After live
- GSC / Metrika / GA4 property for this host (separate from eskviz.com)
- Optional: `Нужен аудит сайта https://siarheiburakouski.eskviz.com`
