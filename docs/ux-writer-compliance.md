# UX Writer compliance — portfolio

**Дата:** 04.08.2026  
**Scope:** маркетинговый персональный сайт (RU/EN), не native iOS/Android  
**Platform:** Cross-platform (web)  
**Статус:** ❌ **FAIL** — полный проход по `ux-writer-guide-1/2.pdf` в этом цикле **не выполнялся**; файл фиксирует baseline и открытые gaps.

## Sources

| Source | Applied |
|---|---|
| `gents/knowledge/ux-writer-guide-1.pdf` | not verified this run |
| `gents/knowledge/ux-writer-guide-2.pdf` | not verified this run |
| Site copy SSOT | `src/content/**`, `src/content/ui.ts` |
| Tone rule (workspace) | no «без воды» / no-fluff brag — grep: clean |

## Rule blocks (smoke)

| Block | Status | Notes |
|---|---|---|
| CTA outcome verbs | ⚠️ | Telegram / «Написать» / «Смотреть кейс» — ок; полный glossary не собран |
| One term one meaning | ⚠️ | Case/Role/Client labels dual RU/EN via `ui.ts` |
| Error/empty/recovery | ✅ NA | Нет форм с error states |
| Compact RU time units | ✅ NA | Нет `2ч из 12ч` patterns |
| Material 3 / HIG system labels | ✅ NA | Web portfolio, не system settings copy |
| Forbidden clichés | ✅ PASS | Нет «без воды» / «no fluff» |

## Deviations

- EN/RU переключатель без смены `document.documentElement.lang` — copy ok, a11y gap (см. quality-report WCAG).

## Open ambiguities

- Нужен ли legal/privacy page copy?
- CV download microcopy: «Скачать CV» vs filename locale?

## Next

Перечитать оба PDF-гайда → обновить этот файл статусами PASS/FAIL по блокам + заполнить `docs/copy-deck.md`.
