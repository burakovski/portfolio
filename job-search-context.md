# Job Search Context

## Agent rules (Cursor)

- `.cursor/rules/candidate-profile.mdc` — профиль (CV + портфолио + apply prefs)
- `.cursor/rules/cv-versions.mdc` — ATS / Visual / Master и адаптация под вакансию
- `.cursor/rules/eu-application-fields.mdc` — salary / date / LinkedIn / referral / CV для EU
- `.cursor/rules/vacancy-analysis.mdc` — Match + режимы ответа
- `.cursor/rules/vacancy-search.mdc` — white/black list при самостоятельном поиске
- `.cursor/rules/cover-letter.mdc` — письма: HR на hh, интерес → опыт → польза
- `.agents/skills/daily-job-digest/SKILL.md` — утренний дайджест → Telegram New Job + `job-search-daily/`
- `.cursor/rules/aggregator-search.mdc` — Mechanic 1: raw-сбор 8 источников → dedupe → history → Match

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
- В письме: один главный крючок (KIT / PayDala / Carbon+Eldorado / **FTR.Dealing** / DS).
- Дедуп: см. `vacancy-analysis.mdc` § Дедуп; не повторять ссылки в поиске; у пользователя — «Повтор» / «да, повтор».
- **Вне СНГ:** костяк команды из СНГ обязателен; иначе Отклик = нет / не включать в поиск.
- **Remote/hybrid (2026-08-09):** «удалённо или гибрид» (выбор) → ок; обязательный hybrid / офис иногда → нет; «удалённо по РФ / внутри страны» без РБ → нет. В письмах не писать «open to hybrid/reloc». ATS без Remote(any) → нет.
- Вне hh.ru — письмо без ссылок на portfolio/ATS CV.

## Apply preferences

- ЗП: вилку пока не фильтруем
- Формат: remote из РБ; «удалённо или гибрид» ок; обязательный hybrid / «удалённо по РФ» → нет; в письмах только remote
- **Без reloc:** ATS location без Remote(any) → нет
- Вне hh.ru: в сопроводительном **без** portfolio/ATS URL (они в Quick copy / полях формы)
- Оформление: ТК РБ / ТК РФ / ГПХ; декрет → да*
- Blacklist: `vacancy-search.mdc`
- Вне СНГ: только CIS-core team
- Письма: ≤800 символов; не пересказывать имя компании/продукта
- Дедуп + лог: секция ниже

### Уже показывали / рекомендовали (дедуп)

Не предлагать снова в агентском поиске, пока не обновилась дата публикации.

| Когда | Компания / роль | URL |
|-------|-----------------|-----|
| 2026-08-06 | Remote — Senior Product Designer · **Повтор** (письмо) | https://job-boards.greenhouse.io/remotecom/jobs/7762220003 |
| 2026-08 | Hostaway — Staff PD Design Systems EMEA | https://careers.hostaway.com/o/staff-product-designer-design-systems-100-remote-emea |
| 2026-08 | Synthesia — PD AI-Native Senior/Staff | https://jobs.ashbyhq.com/synthesia/4721d2c3-3d94-45d3-b9f7-ea5e1f549ce2 |
| 2026-08 | n8n — Senior/Staff Product Designer | https://jobs.ashbyhq.com/n8n/fe05c209-8069-4a88-aeba-8da23488cd30 |
| 2026-08 | Finom — Senior Product Designer | https://jobs.eu.lever.co/pnlfin/10e200aa-7d70-48a3-8c7f-8d129b2c51db |
| 2026-08 | Secoda — Senior Product Designer | https://jobs.ashbyhq.com/secoda/3fd72701-24db-48a3-a3df-9c889d26b86b |
| 2026-08 | Nortal — Senior UX/UI LATAM | https://job-boards.greenhouse.io/nortal/jobs/5162001007 |
| 2026-08 | Sonatype — Staff PD Colombia | https://jobs.lever.co/sonatype/c67941ea-231b-48d0-9ef3-4e0fe07f21dd |
| 2026-08 | Pavago — PD UX/UI & DS LATAM | https://apply.workable.com/pavago/j/3B03240AF7/ |
| 2026-08 | Intercom — Senior PD Dublin/London | https://job-boards.greenhouse.io/intercom/jobs/7862050 |
| 2026-08 | SkillStaff — PD терминал (инвестиции) | https://hh.ru/vacancy/135978526 · https://hh.ru/vacancy/135978527 |
| 2026-08 | Tilda — Старший PD | https://hh.ru/vacancy/135995861 |
| 2026-08 | Островок — PD B2C | https://hh.ru/vacancy/135852008 |
| 2026-08 | Capital.com — Senior Product Designer | https://jobs.lever.co/capital/cb52b0e8-2ab9-41b3-be8b-0a1b543e87b8 |
| 2026-08 | TradingView — Senior Product Designer | https://tradingview.teamtailor.com/jobs/8125314-senior-product-designer |
| 2026-08 | BetterMe — Product Designer | https://betterme.breezy.hr/p/f0af8f3023a2-product-designer |
| 2026-08 | JetBrains — Senior PD (AIR) | https://job-boards.eu.greenhouse.io/jetbrains/jobs/4806218101 |
| 2026-08 | JetBrains — Lead PD (YouTrack) | https://job-boards.eu.greenhouse.io/jetbrains/jobs/4907838101 |
| 2026-08 | JetBrains — Lead PD (FlySto) | https://job-boards.eu.greenhouse.io/jetbrains/jobs/4790552101 |
| 2026-08 | Flo — Senior Product Designer (London) | https://job-boards.greenhouse.io/flohealth/jobs/7758437003 |
| 2026-08 | Flo — Senior PD Virtual Clinics | https://job-boards.greenhouse.io/flohealth/jobs/7592507003 |
| 2026-08 | PandaDoc — Senior Design Engineer, Growth (Europe) | https://job-boards.greenhouse.io/pandadoc/jobs/8016025 |
| 2026-08 | Flamingo — Product Designer | https://djinni.co/jobs/841037-product-designer/ |
| 2026-08 | iFellow — PD веб fintech | https://hh.ru/vacancy/135925122 |
| 2026-08 | OpenUrban — Веб-дизайнер | https://hh.ru/vacancy/135931793 |
| 2026-08 | 5Reasons — Web UI/UX | https://hh.ru/vacancy/135440100 |
| 2026-08 | ПЭБ — Дизайнер лендингов | https://hh.ru/vacancy/135969866 |
| 2026-08 | БКС — UI/UX веб-сайт | https://hh.ru/vacancy/135966715 |
| 2026-08 | Novo BI — BI/UX дизайнер | https://hh.ru/vacancy/135484552 |
| 2026-08 | Humi — Product mobile | https://hh.ru/vacancy/135857513 |
| 2026-08 | Clickise — Digital-designer | https://hh.ru/vacancy/135994966 |
| 2026-08 | Paralect — AI Product Maker | https://rabota.by/vacancy/134056092 |
| 2026-08 | Up pashkevich — UI/UX FinTech+AI | https://hh.ru/vacancy/135841740 |
| 2026-08 | Даниленко — UX/UI | https://hh.ru/vacancy/135953894 |
| 2026-08 | Vigbo — UX/UI | https://hh.ru/vacancy/135968229 |
| 2026-08 | DigitalLine — Senior PD | https://hh.ru/vacancy/135467167 |
| 2026-08 | Кефир — AI Video Gamedev | https://hh.ru/vacancy/135974920 |
| 2026-08 | iGaming Senior PD | https://hh.ru/vacancy/135289077 |
| 2026-08 | S+S — дизайнер интерьеров | https://hh.ru/vacancy/131026636 |
| 2026-08 | Сканпорт — Lead UX/UI | https://hh.ru/vacancy/135160364 |
| 2026-08 | Постеры/кей-арт — Дизайнер | https://hh.ru/vacancy/135995858 |
| 2026-08 | SocialJet — SocialLead Middle UI/UX | https://hh.ru/vacancy/135997095 |
| 2026-08 | Сакура HRM — PD SaaS/B2B | https://hh.ru/vacancy/135679589 |
| 2026-08 | Sunmait — Senior UX/UI Mobile | https://rabota.by/vacancy/134986024 |
| 2026-08 | Keydev — Lead Brand Designer | https://rabota.by/vacancy/135921467 |
| 2026-08 | Стэклэвэл — Моушн/AI-креатор | https://rabota.by/vacancy/135945064 |
| 2026-08 | Bell Integrator — UX/UI сайт | https://rabota.by/vacancy/135624115 |
| 2026-08 | Agency UI Designer | https://hh.ru/vacancy/135876286 |
| 2026-08 | IT Solutions — UX/UI charity | https://hh.ru/vacancy/134351376 |
| 2026-08 | Kids360 — Product Designer | https://hh.ru/vacancy/135540723 |
| 2026-08 | ArtWorkout — PD UI/Visual | https://hh.ru/vacancy/135702829 |
| 2026-08 | Quadcode — Product Designer | https://www.linkedin.com/jobs/view/4440230296/ · https://jobs.eu.lever.co/quadcode/27c3a2b9-02f9-4de8-a58a-3dac53952739 |
| 2026-08 | Revolut — Product Designer (Poland) | https://www.linkedin.com/jobs/view/3775459083/ |
| 2026-08 | F6S — Product Designer | https://www.linkedin.com/jobs/view/4434112614/ |
| 2026-08 | Provectus — Product Designer | https://www.linkedin.com/jobs/view/4449466762/ |
| 2026-08 | Oliver Wyman — Product Strategy Designer | https://www.linkedin.com/jobs/view/4448627867/ |
| 2026-08 | Vivid Games — Senior UI/UX Artist | https://www.linkedin.com/jobs/view/4448229311/ |
| 2026-08 | Jobgether — Senior UI/UX | https://www.linkedin.com/jobs/view/4448999045/ |
| 2026-08-07 | LinkedIn PL/CY dump (все нет): intive, DCG, tonik, Creatio Lead Web, HYPERHUG×2, defdone, Bending Spoons, Szallas, SimCorp, apreel, Camunda×2, Akamai, NATEK WCAG, Axmed, Star/DOU HMI, ELEKS CX, Pekao DS, Renesas/Altium×2, Pocosys/Opera, STGU×2, PandaDoc DE Growth, DOU Researcher, Revolut Intern/Grad 2027, Wärtsilä Brand | LinkedIn job ids в чате 07.08 |
| 2026-08-07 | Hirify dump (все нет): AI PD Chile, PD UX Mexico, DS Switzerland, Яндекс Крауд web, Lagom B2C, escrow SaaS PD, US fintech/research×N, Mercury, Cloudflare-like AI PD | hirify.me/jobs/* в чате 07.08 |
| 2026-08-07 | Hirify batch 2 (нет/Повтор): Крауд web 816371, Recruity BDM, SocialJet 814084, ВсеИнструменты marketing, Сервизория/Софтвайс/Cian research, NAVY art dir, СГУ web+FE | hirify.me/jobs/* в чате 07.08 pm |
| 2026-08-07 | СГУ — Веб-дизайнер (Frontend) · пересчёт да* (vibe-code rule) | https://hirify.me/jobs/807205-web-designer-frontend · sochi.hh.ru web-дизайнер |
| 2026-08-07 | HireHi dump (все нет): Fireart FinTech PD, Timeleft PD, Bending Spoons UX/UI, Доктор Маркетинг agency, NDA Tilda banners | hirehi.ru/design/* в чате 07.08 |
| 2026-08-07 | HireHi dump 2: Домовёнок да · Overgear да* · остальное нет/Повтор (Cipher iGaming, Infinni adult, Provectus BY не в geo, HYPERHUG gamedev, Tilda/crypto/agency…) | hirehi.ru/design/* в чате 07.08 pm |
| 2026-08-07 | Домовёнок — Продуктовый UX/UI | https://hh.ru/vacancy/135839718 · hirehi 71239 |
| 2026-08-07 | Overgear — Lead Product Designer | https://hh.ru/vacancy/135801733 · hirehi 70798 |
| 2026-08-07 | designer.ru PD remote лента (все нет/архив): designhunt РФ-only outstaff, Vondo/Pragmatica студии, OneTwoTrip Hotels hybrid, + десятки архивных iGaming/crypto/agency | https://designer.ru/u/product-designer-na-udalenky/ |
| 2026-08-07 | designer.ru batch: Rail Monsters / Thesis / Vide Infra / F Date&Eat / designhunt / Vondo / OneTwoTrip — все нет | designer.ru/u/* в чате 07.08 |
| 2026-08-07 | Blacklist soften: crypto/adult/MLM/outstaff не блочить; agency только >50%; dating ок; РФ/ЗП не стоп · пересчёт F Date&Eat+designhunt+Vondo да* | rules + чат 07.08 |
| 2026-08-07 | Re-score today links → да/да*: Домовёнок, Overgear, Mini App gifts NDA, designhunt, Vondo, F Date&Eat, ProductHow | чат 07.08 evening |
| 2026-08-07 | hh batch evening: ОТП Банк да · Онкологика да* · ИдаПроджект да* · Савельев×2 gamedev · übernatural Framer/comm · iGaming Повтор · Кристальный мир iGaming · Corestaff motion lead · Яндекс Практикум performance | hh/rabota ids в чате 07.08 evening |
| 2026-08-07 | ОТП Банк — UX/UI Premium & Private | https://hh.ru/vacancy/135850003 |
| 2026-08-07 | Онкологика — UX/UI | https://hh.ru/vacancy/136036193 |
| 2026-08-07 | ИдаПроджект — UI/UX PropTech | https://hh.ru/vacancy/134807413 |
| 2026-08-07 | Савельев — PD (игровой, дубль Мск/СПб) | https://hh.ru/vacancy/135853185 · https://hh.ru/vacancy/135853184 |
| 2026-08-07 | übernatural — Middle/Senior UX/UI Web | https://hh.ru/vacancy/135877693 |
| 2026-08-07 | Кристальный мир трейд — UI/UX iGaming | https://rabota.by/vacancy/136030815 |
| 2026-08-07 | Corestaff — Руководитель отдела дизайна | https://hh.ru/vacancy/135902165 |
| 2026-08-07 | Яндекс Практикум — Перфоманс-дизайнер | https://hh.ru/vacancy/136038497 |
| 2026-08-07 | HireHi batch: Доктор Маркетинг/NDA Tilda/Spinbetter нет · Revolut Platform нет (CIS) · Hire Feed да* | hirehi 73533·73615·73737·73741·73766 |
| 2026-08-07 | Revolut — PD Platform / internal | https://www.revolut.com/careers/position/product-designer-platform-1182efdd-0355-4b8e-8d09-975f04aef43b/ · hirehi 73737 |
| 2026-08-07 | Hire Feed — UX/UI AI products (contract) | https://hirehi.ru/design/ux-ui-designer-for-ai-products-73741 · оригинал не найден |
| 2026-08-07 | Доктор Маркетинг — веб медклиники | https://hirehi.ru/design/veb-dizainer-dlia-meditsinskikh-klinik-73533 · https://www.job.uprock.ru/vacancies/doktor-marketing |
| 2026-08-07 | Spinbetter — UX/UI iGaming | https://hirehi.ru/design/ux-ui-designer-v-igaming-73766 |
| 2026-08-09 | IT_One — Product designer (PropTech SuperApp) | https://career.habr.com/vacancies/1000168126 |
| 2026-08-09 | СберЗдоровье — Продуктовый дизайнер | https://career.habr.com/vacancies/1000166704 |
| 2026-08-09 | МТС Финтех — Продуктовый дизайнер 3D | https://career.habr.com/vacancies/1000167270 |
| 2026-08-09 | ВТБ — Коммуникационный арт-директор (оффлайн) | https://career.habr.com/vacancies/1000165297 |
| 2026-08-09 | designer.ru batch: Pragmatica Senior да* · F Date/designhunt/Vondo Повтор · Mark Weber/Tilda/Rail/Thesis/Vide/OTT/Paradox/CISS нет | designer.ru links в чате 09.08 |
| 2026-08-09 | Pragmatica — Senior PD | https://designer.ru/u/pragmatica-ishchet-senior-produktovogo-dizaynera/ |
| 2026-08-09 | hh/rabota batch: Paralect да*,повтор · Kushnarev iOS да* · DigitalLine hybrid нет · Glushkova FE нет | 135467167 · 134056092 · 136046416 · 136046373 |
| 2026-08-09 | DigitalLine — Senior PD · пересчёт да* («удалённо или гибрид» = remote ок) | https://hh.ru/vacancy/135467167 |
| 2026-08-09 | HireHi batch: MYTENNIS+Web3+Quik Hire да* · Complexity RF-only/YouTrip CIS/Bending Spoons office/Spinbetter/Roblox/wedding нет · Kushnarev Повтор | hirehi 73872…74283 |
| 2026-08-09 | Hirify batch: Introvert+Трумен Ева+T-Bank Biotech да* · RF-only/sales/marketing/IT_One·Scanport Повтор | hirify 733643…819691 |
| 2026-08-10 | Mechanic 1 pass: Genesis Yesim · DigitalLine · IT_One · Roblox · Pragmatica · T-Bank · Introvert · Trumen | job-search-daily/2026-08-10.md |
| 2026-08-10 | Genesis Group AG — Product Designer (Yesim) | https://hh.ru/vacancy/135264850 |
| 2026-08-10 | DigitalLine — Senior PD (repost 09.08) | https://hh.ru/vacancy/135467167 |
| 2026-08-10 | Двор Studio — UI/UX Roblox | https://hh.ru/vacancy/136048779 |
| 2026-08-10 | Профи.ру — Старший PD | https://hh.ru/vacancy/135844985 |
| 2026-08-10 | Sunmait — UX/UI Mobile (repost vs 134986024) | https://rabota.by/vacancy/136076999 |
| 2026-08-10 | Фадеева — UX/UI (нет; = HireHi 74428) | https://hh.ru/vacancy/136063312 |
| 2026-08-10 | Matcha: Bolt Staff PD · Circle Lead PD · HyperHug (все нет) | greenhouse stackblitz 4354791009 · circleso 5153629008 · HyperHug gamedev |
| 2026-08-10 | Batch: СберЗдоровье нет · ArtWorkout нет · Физикл да,повтор · Genesis Yesim да · MYTENNIS да*,повтор | 1000166704 · 135702829 · 135364540 · 135264850 · 136049756 |
| 2026-08-10 | Юджин/Про Хелс UX/UI · ОТП Digital UX/UI | https://rabota.by/vacancy/136080710 · https://hh.ru/vacancy/136086539 |
| 2026-08-10 | PeopleDo — Senior PD / Design Engineer | https://getmatch.ru/vacancies/35700-senior-product-designer-design-engineer |
| 2026-08-10 | Batch 13: T1·InfoTeCS·Domclick·Rostelecom TL·GOFOX·Optimacros · нет Watt/2GIS/ArtWorkout/iGaming/Viva · Повтор Yudgin/OTP | hh/rabota ids в чате |
| 2026-08-10 | Tilda Senior PD · T-Bank PD · СберЗдоровье нет · OTP/InfoTeCS Повтор | getmatch 33602 · tbank career · habr 1000166704 · hirehi 74650·74687·74688 |
| 2026-08-10 | Perfect.Live — Designer (нет: SMM/презентации/WP) | https://career.habr.com/vacancies/1000168141 |
| 2026-08-10 | Hauswell — Senior/Арт-директор e-com (нет: карточки/баннеры) | https://hh.ru/vacancy/136098106 |
| 2026-08-10 | Parabellum — дизайнер упаковки/брендинга AI (нет) | https://designer.ru/m/parabellum-ishchet-dizaynera-dlya-upakovki-produkta-menyayushchego-industriyu-ai/ |
| 2026-08-11 | Batch hh: EvoAI да · Goulash/Altenar/Градиент/СберЗдоровье/iGaming/Hauswell нет|Повтор | 135745531 · 136117061 · 136120274 · 136124189 · 136128310 · 135289077 · 136098106 |
| 2026-08-11 | EvoAI — Middle UX/UI (B2B SaaS AI agents) | https://hh.ru/vacancy/136120274 |
| 2026-08-11 | Goulash.Tech — Digital & Product Designer AI-native | https://hh.ru/vacancy/135745531 |
| 2026-08-11 | Altenar — Senior UI/UX продуктовых коммуникаций | https://hh.ru/vacancy/136117061 |
| 2026-08-11 | Градиент — Дизайнер в PR | https://hh.ru/vacancy/136124189 |
| 2026-08-11 | СберЗдоровье — PD Senior (AI preventive, РФ-only) | https://hh.ru/vacancy/136128310 |
| 2026-08-11 | ВсеИнструменты.ру — Senior Product Designer | https://hh.ru/vacancy/136132169 |
| 2026-08-11 | mirTurbaz / Здоровый Отдых — UI/UX part-time | https://hh.ru/vacancy/136131447 |
| 2026-08-11 | HireHi batch: T-Bank **Повтор** (=74688/cc123a1e) · OTP/EvoAI Повтор · Revolut CIS нет · agency нет | 74650 · 74849 · 74990 · 75038 · 75077 |
| 2026-08-11 | Т-Банк — PD банковских продуктов · Повтор (= HireHi 74688, письмо 10.08) | https://hirehi.ru/design/produktovyi-dizainer-bankovskikh-produktov-74990 · https://www.tbank.ru/career/it/vacancy/moscow/product-designer/cc123a1e-92e7-4480-9f3d-00f66c350d06/ |
| 2026-08-11 | Kids360 — Superstar PD · Повтор (письмо ~05.08, дата 11.08 но &lt;7д) | https://hh.ru/vacancy/135540723 |
| 2026-08-11 | Playerok — UX/UI / PD · нет (game UX must-have; не GameDev-студия) | https://hh.ru/vacancy/135720676 |
| 2026-08-11 | Revolut — PD FinTech (Cyprus HireHi) | https://hirehi.ru/design/product-designer-in-fintech-74849 · https://www.revolut.com/careers/position/product-designer-3c464d62-846f-49eb-81a3-67747a9b8cfd/ |

## Vacancy history (fingerprint)

Для Aggregator pipeline (`aggregator-search.mdc`): dedupe и REPOSTED не только по URL.

```ts
{
  company: string
  title: string
  vacancy_url: string        // original apply URL
  vacancy_fingerprint: string
  first_seen: string         // YYYY-MM-DD
  last_seen: string
  publication_date: string
  cover_letter_created: boolean
  cover_letter_created_at?: string
  analyzed: boolean
  match?: number
}
```

**REPOSTED:** новая `publication_date` + письмо >7 дней назад → да, повтор + новое письмо.

**Повтор** = тот же fingerprint + `cover_letter_created: true` → письмо не писать (не ждём подтверждения submit).

| company | title | vacancy_url | cover_letter_created_at | match |
|---------|-------|-------------|-------------------------|-------|
| Remote | Senior Product Designer | https://job-boards.greenhouse.io/remotecom/jobs/7762220003 | 2026-08-06 | 80 |
| Pliant | Senior PD, Design Systems | https://jobs.ashbyhq.com/pliant/427cfe54-a0fd-442e-8d2b-b5e205c07c77 | 2026-08-06 | 85 |
| Hostaway | Staff PD, Design Systems EMEA | https://careers.hostaway.com/o/staff-product-designer-design-systems-100-remote-emea | 2026-08-06 | 72 |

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
