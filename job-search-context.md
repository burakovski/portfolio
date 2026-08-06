# Job Search Context

## Agent rules (Cursor)

- `.cursor/rules/candidate-profile.mdc` — профиль (CV + портфолио + apply prefs)
- `.cursor/rules/cv-versions.mdc` — ATS / Visual / Master и адаптация под вакансию
- `.cursor/rules/eu-application-fields.mdc` — salary / date / LinkedIn / referral / CV для EU
- `.cursor/rules/vacancy-analysis.mdc` — Match + режимы ответа
- `.cursor/rules/vacancy-search.mdc` — white/black list при самостоятельном поиске
- `.cursor/rules/cover-letter.mdc` — письма: HR на hh, интерес → опыт → польза

### CV (EN)

| Версия | Файл | Куда |
|--------|------|------|
| ATS | `public/cv/Siarhei_Burakouski_ATS_CV.pdf` | LinkedIn, Ashby, Greenhouse, Lever, сайты |
| Visual | `public/cv/Siarhei_Burakouski_Visual_CV.pdf` | Прямо рекрутеру / HM |
| Master | `public/cv/Siarhei_Burakouski_Master_Resume.pdf` | Только Cursor / внутренняя база — **не слать** |

Дамп Master: `job-search-master-resume-en.txt`.  
RU: `public/cv/cv-ru-designer-burakouski.pdf`.

### Ответ на ссылки hh (default)

Только таблица: компания/роль · ссылка · Match · отклик · комментарий → ниже письма для «да»/«да*».  
Подробный разбор — только если пользователь пишет «подробнее».

### Scoring lessons (2026-08)
- Fit на вакансию ≠ сила профиля.
- Domain ≠ платформа (mobile ≠ social; FinTech ≠ BNPL; CRM ≠ PropTech).
- AI/Lead не в JD → 45–60%, не 90%+.
- DS не 100% без знания их kit.
- Org risks (декрет, Framer must-have) режут ⭐ отдельно от skill %.
- В письме: один главный крючок (KIT / PayDala / Carbon+Eldorado / DS).

## Apply preferences

- ЗП: вилку пока не фильтруем
- Формат: только remote или hybrid (есть удалёнка); office-only → нет
- Оформление: ТК РБ / ТК РФ / ГПХ; декрет → да*
- Blacklist: полный список в `.cursor/rules/vacancy-search.mdc` (iGaming, gamedev, marketing/comm design, motion-as-main, agency production, crypto, adult, MLM, outstaff)
- Письма: ≤800 символов
- Поиск: white list ⭐⭐⭐⭐⭐ → ⭐⭐⭐⭐ → ⭐⭐⭐ только при высоком Match

## Лог откликов

| Дата | Вакансия | Ссылка | Match | Статус |
|------|----------|--------|-------|--------|
| | | | | |

## Positioning

Senior Product Designer · E2E · CRM/ERP, FinTech, B2B SaaS, AI/RAG, Manufacturing, LegalTech, Retail ops.

## Proof points

- 30+ проектов
- OnticoGPT: MVP 6 мес, 500+ users, 1500+ запросов, retention 10,6%
- Floks: 0→1, 2 завода, +5%; Team Lead
- Эльдорадо: −15% подбор/выдача
- CRM KIT: +30–40% throughput
- Dubai Expo 2022 — 1 место

## Gaps

Нет SQL / Amplitude / Mixpanel / GA · нет явного A/B · English B2 · Hiring не заявлен · Framer нет

## Priority targets

Product / Senior Product Designer · Lead только при зрелой команде · B2B SaaS, FinTech, AI, CRM/ERP

## Contact

Telegram https://t.me/siarheiburakouski · LinkedIn · siarheiburakouski@eskviz.com
