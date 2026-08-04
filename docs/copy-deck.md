# Copy deck — portfolio (draft)

**Дата:** 04.08.2026  
**SSOT code:** `src/content/ui.ts`, `src/content/site.ts`, case stories  

## Tone

- Прямой, продуктовый, без маркетинговых клише («без воды» и аналоги — запрещены workspace-rule).
- RU primary; EN parity через `Localized` / `ui.en`.

## Primary CTAs

| Context | RU | EN |
|---|---|---|
| Contact | Написать / Telegram | Write / Telegram |
| Cases | Смотреть кейс | View case study |
| CV | Скачать CV ↓ | (ui) Save CV / download |
| Home from about | ← На главную | To home |

## Glossary (partial)

| Term RU | Term EN | Meaning |
|---|---|---|
| Кейс | Case study | Разбор проекта |
| Роль | Role | Роль в проекте |
| Клиент | Client | Заказчик |
| Стек | Stack | Инструменты |
| Развилка | Fork | Ключевое продуктовое решение |

## States

| State | Copy |
|---|---|
| Loading / empty / error (forms) | NA — нет lead-форм |
| Locale missing key | Avoid — all chrome via `ui[locale]` |

## A/B hypotheses (backlog)

- CTA home: «Открыт к предложениям» vs более конкретная роль в одной строке (уже one-line sizing).
- Case «Смотреть кейс» vs «Разбор →».

## Gaps

Полный deck (errors, onboarding, email subjects) — после UX Writer PDF pass.
