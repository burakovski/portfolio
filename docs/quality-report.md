# Quality Report — portfolio

**Номер проверки:** 2  
**Дата и время проверки:** 04.08.2026 16:56 +03 (UTC+0300)

**Scope:** `workspace/portfolio` — local `http://localhost:3002` (dev, `next dev`); canonical в контенте: `https://siarheiburakouski.com`  
**HEAD (коммит):** `966dabd` — **крупный незакоммиченный diff** (WebP-миграция, sitemap/robots, lint-fixes, OG, h1)  
**Published URL (probe):** `https://siarheiburakouski.com` — **не резолвится** (DNS A пустой, `curl` → `http_code=000`)  
**Ops stack:** не в scope → **O1–O12 = NA**

---

## Итоговый вердикт

❌ **FAIL** — блокируют: **I1** (45 PNG в git index), **T5** (нет Playwright smoke), **T7/T8** (PDF-гайды не применены), **WCAG** (непроверенные AA-критерии + accent на paper), **I10** (OG без кадра 1200×630). **I9** — **принято отложенным** (сжатие/лоадер по решению пользователя, не блокирует).

---

## Сводка по стадиям

| Стадия | Статус | Δ vs проверка #1 |
|---|---|---|
| Technical pipeline T1–T12 | ❌ FAIL | T1/T6/T9/T10 исправлены; T5/T7/T8 — по-прежнему |
| Landing L1–L6 | ⚠️ mixed | Без полного visual pass |
| Images I1–I10 | ❌ FAIL | I10 частично; I9 → deferred PASS |
| WCAG 2.2 AA | ❌ FAIL | h1/`lang` улучшены; контраст/focus/keyboard — gaps |
| UX Writer | ❌ FAIL | compliance/deck — черновики |
| Ops O1–O12 | ✅ NA | — |
| Published PS1–PS6 | ✅ NA | Prod URL с прогона недоступен |

---

## Critical gaps (blocking)

1. **`git ls-files`** — **45** tracked `public/**/*.png` (удалены в working tree, **не закоммичены**) → **I1 FAIL**.
2. Нет **`npm run test:smoke`** / `scripts/qa-smoke.mjs` → **T5 FAIL**.
3. **`docs/ux-writer-compliance.md`** / **`docs/copy-deck.md`** — черновики; PDF guide-1/2 **not verified** → **T7/T8 FAIL**.
4. **OG** (`/ava/ava-2.webp`): **2772×4714**, не 1200×630 → **I10 FAIL** (временный asset из цикла #1).
5. **WCAG:** accent `#FF4D00` на paper `#F4F1EA` ≈ **2.95:1**; **2.4.7 / 2.1.1 / 2.4.3** — not verified → **FAIL** по политике «not verified = FAIL».
6. **Prod:** домен в `site.url` **не отвечает** с машины прогона (DNS) — деплой/gate **PS*** не выполнен.

---

## Minor gaps (info / P1–P2)

- **I9 (info):** `13-eldorado.webp` **678 KB**; WebP **>200 KB:** ava-2, eldorado 04/08/09, my-lawyer 04/06, floks 03, ontico 04; video ontico **17.0 MB**, my-lawyer **4.8 MB** — *пользователь отложил сжатие + лоадер*.
- **I3:** 14× bare `<img>` (логотипы кейсов, nav mark) vs 7× `next/image`.
- **I1 exceptions (working tree):** `public/apple-touch-icon.png`, `src/app/icon.png`, `src/app/apple-icon.png`, `public/favicon.ico` — OK после коммита миграции.
- Untracked debug: `logo-area.png`, `logo-zoom.png` в корне репо (~22–25 KB).
- **`html lang`:** SSR `lang="ru"`; клиент `LocaleProvider` выставляет `document.documentElement.lang` после гидрации — для EN первый HTML всё ещё `ru`.
- Redirects `/case-template`, `/ru-onticogpt` — 200 после follow; в sitemap **нет** (alias-only) — ок.
- JSON-LD на сайте **не найден** (O4 NA, но SEO gap для будущего).

---

## Technical pipeline (T1–T12)

| # | Status | Evidence | Delta task |
|---|---|---|---|
| T1 | ✅ PASS | `npm run lint` → exit **0**, 0 errors | — |
| T2 | ✅ PASS | `npm run build` → OK, 19 routes (incl. `/sitemap.xml`, `/robots.txt`) | — |
| T3 | ✅ PASS | `npx tsc --noEmit` → exit 0 | — |
| T4 | ✅ PASS | `curl` `:3002` → **200:** `/`, `/about`, `/experience`, `/education`, `/stack`, `/skills`, `/cases/{eldorado,floks,onticogpt,my-lawyer}`, `/case-template`, `/ru-onticogpt`, `/sitemap.xml`, `/robots.txt`, `/favicon.ico` | privacy/legal — NA |
| T5 | ❌ FAIL | Нет `test:smoke` / Playwright в `package.json`; только `scripts/convert-public-images-to-webp.mjs` | Добавить `scripts/qa-smoke.mjs` + `npm run test:smoke` (landmarks, h1, 0 console error) |
| T6 | ✅ PASS | `/sitemap.xml` **200**, **10** `<loc>` (/, about, experience, education, stack, skills, 4 cases); `/robots.txt` Allow `/` + Sitemap URL | При деплое — сверить с prod |
| T7 | ❌ FAIL | `docs/ux-writer-compliance.md` — статус FAIL; guide-1/2 PDF **not verified this run** | Полный pass по PDF → обновить compliance |
| T8 | ❌ FAIL | `docs/copy-deck.md` — черновик SSOT, 44 строки | Дополнить CTA/glossary/states после T7 |
| T9 | ✅ PASS | Lint clean; нет известных hook violations в текущем коде; **T5 не подтвердил** runtime console | После T5 — подтвердить 0 console error |
| T10 | ✅ PASS | Изменённые в цикле файлы проходят ESLint (см. T1) | — |
| T11 | ✅ PASS | Внешних raster URL в `src/content` нет (только ссылки на org/edu) | — |
| T12 | ⚠️ gap | Smoke только **dev** (`next dev -p 3002`); prod DNS **не резолвится** | После деплоя: T4/T5/PS на `https://siarheiburakouski.com` |

---

## Landing / Site (L1–L6)

| # | Status | Evidence | Delta task |
|---|---|---|---|
| L1 | ✅ PASS | About/case: eyebrow → title → body, tighter internal gaps (pattern в page views) | Spot-check mobile |
| L2 | ⚠️ NA | Полный spacing audit не делался | — |
| L3 | ✅ PASS | Body `text-base` / readable hero-copy | — |
| L4 | ✅ PASS | `max-w-xl` / `max-w-2xl` / `max-w-3xl` на long-form | — |
| L5 | ✅ PASS | `SiteNav` + mobile menu | — |
| L6 | ⚠️ NA | Card rhythm не измерялся | — |

---

## Images (I1–I10)

| # | Status | Evidence | Delta task |
|---|---|---|---|
| I1 | ❌ FAIL | `git ls-files 'public/**/*.png'` → **45** файлов в index; WT: PNG сняты, webp untracked; WT PNG: `public/apple-touch-icon.png` only (+ app icons) | **Коммит** удаления PNG + добавление webp; исключения — favicon/apple/icon rows |
| I2 | ✅ PASS | Логотипы кейсов — SVG | — |
| I3 | ⚠️ FAIL | Case covers — `next/image`; 14× bare `<img>` (nav, case logos, store badges) | Зафиксировать SVG/logo exception **или** унифицировать |
| I4 | ✅ PASS | `CaseShot`: dimensions / fill + aspect | — |
| I5 | ⚠️ NA | `priority` на case hero; home LCP — не замерен | Lighthouse после PS |
| I6 | ✅ PASS | Below-fold без priority | — |
| I7 | ✅ PASS | `sizes` на fill shots | — |
| I8 | ✅ PASS | Meaningful alts; decorative `alt=""` на chrome | — |
| I9 | ✅ PASS* | *Deferred:* веса >200 KB и >500 KB задокументированы; блокировка снята — **«пользователь отложил сжатие + лоадер»** | P2: сжать когда пользователь разрешит |
| I10 | ❌ FAIL | `metadata.openGraph.images` → `/ava/ava-2.webp`; файл **2772×4714**, ~254 KB; meta в HTML есть | Экспорт **1200×630** OG (webp/jpeg), обновить metadata |

**I1 inventory (mandatory):** 45 tracked PNG until commit; empty `git ls-files` после коммита — цель PASS.

**I1 exceptions (заявленные):** `favicon.ico`, `apple-touch-icon.png`, `src/app/icon.png`, `src/app/apple-icon.png`.

---

## WCAG 2.2 AA

| Criterion | Status | Evidence | Delta task |
|---|---|---|---|
| 1.3.1 Info and Relationships | ✅ PASS | `/` — **1×** `<h1 class="sr-only">`; case/about pages — h1 | — |
| 1.4.3 Contrast (Minimum) | ❌ FAIL | Accent на ink ≈ **6.1:1** ✅; snow на ink ✅; accent на paper ≈ **2.95:1** ❌ | Не использовать accent для мелкого текста на cream/paper |
| 1.4.4 Resize text | ⚠️ not verified | — | Quick check 200% zoom |
| 1.4.10 Reflow | ⚠️ not verified | — | 320px reflow pass |
| 1.4.11 Non-text Contrast | ⚠️ not verified | Focus rings / UI chrome | Tab-pass + measure |
| 2.1.1 Keyboard | ⚠️ not verified | — | Full keyboard nav header/CTA |
| 2.4.3 Focus Order | ⚠️ not verified | — | С keyboard pass |
| 2.4.6 Headings | ✅ PASS | Single h1 home (sr-only + visual mega) | — |
| 2.4.7 Focus Visible | ⚠️ not verified | — | Tab-pass links/buttons |
| 2.5.8 Target Size | ⚠️ NA | Nav targets визуально ≥44px — не измерено | Spot-check mobile nav |
| 3.3.1 / 3.3.2 Forms | ✅ NA | Нет форм | — |
| 4.1.2 Name, Role, Value | ⚠️ not verified | Locale switcher, mobile menu | axe/ manual |
| `html[lang]` | ⚠️ mixed | SSR `lang="ru"`; client sync EN → `document.documentElement.lang` | SSR `lang` из cookie/header **или** accept mismatch в compliance |
| Dark + light theme matrix | ✅ NA | Ink-first UI, отдельного light `data-theme` нет | — |
| Dark theme tables | ✅ NA | Нет data tables | — |
| «Всё что нужно клиенту…» tags | ✅ NA | Секции нет | — |

---

## Ops (O1–O12)

| # | Status | Evidence | Delta task |
|---|---|---|---|
| O1–O12 | ✅ NA | Нет contact API / Telegram bots / hoster PHP | — |

---

## Published URL (PS1–PS6)

| # | Status | Evidence | Delta task |
|---|---|---|---|
| PS1 | ✅ NA | Prod probe: `curl -sI https://siarheiburakouski.com/` — **Could not resolve host**; `http_code=000`; `dig A` — пусто | После публикации — Lighthouse mobile |
| PS2 | ✅ NA | Нет живого origin для проверки canonical/og:url vs host | Сверить после DNS |
| PS3 | ✅ NA | — | — |
| PS4 | ✅ NA | — | — |
| PS5 | ✅ NA | — | — |
| PS6 | ✅ NA | Lighthouse не запускался | — |

**Prod live:** **нет** (с точки зрения прогона: DNS/HTTP недоступны). Контент уже указывает `https://siarheiburakouski.com` в sitemap/robots/metadata.

---

## Delta-only (осталось после проверки #1)

1. **P0** — Закоммитить WebP-миграцию и снять 45 PNG из index (**I1**).
2. **P0** — OG **1200×630** вместо portrait `ava-2.webp` (**I10**).
3. **P0** — `test:smoke` Playwright (**T5**); затем подтвердить **T9** console.
4. **P1** — UX Writer PDF pass + `copy-deck.md` (**T7/T8**).
5. **P1** — WCAG keyboard/focus/reflow pass; accent на paper (**1.4.3**).
6. **P1** — SSR `lang` vs locale (**html[lang]**).
7. **P2** — I9 веса/video (отложено пользователем); удалить `logo-*.png` из корня.
8. **P2** — Деплой + DNS → **PS1–PS6**, **T12** prod parity.

**Закрыто с #1:** ESLint (**T1/T9/T10**), sitemap/robots (**T6**), home **h1**, OG metadata (частично), debug `_*.png` в my-lawyer, unused media в WT.

---

## Команды прогона (#2)

```bash
cd workspace/portfolio
npm run lint          # PASS
npm run build         # PASS
npx tsc --noEmit      # PASS
# next dev -p 3002 — T4 PASS (all routes 200)
# git ls-files 'public/**/*.png' — 45 (I1 FAIL)
curl -sI --max-redirs 0 -A 'Mozilla/5.0' https://siarheiburakouski.com/  # resolve fail
curl -s -o /dev/null -w "%{http_code}" https://siarheiburakouski.com/    # 000
date '+%d.%m.%Y %H:%M %Z (UTC%z)'  # 04.08.2026 16:56 +03 (UTC+0300)
```

