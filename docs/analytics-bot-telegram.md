# Analytics bot → топик «Аналитика Portfolio»

Отчёты шлёт **@EskvizAnalyticsBot** (проект `eskviz-landing` на Vercel), не portfolio app.

## Ссылка на топик

`https://t.me/c/4366676583/254/255` →

| | |
|--|--|
| Chat | `TELEGRAM_CHAT_ID=-1004366676583` (если ещё не тот же) |
| Topic | `TELEGRAM_PORTFOLIO_ANALYTICS_TOPIC_ID=254` |

## Env на Vercel · project **eskviz-landing** (Production)

| Key | Value |
|-----|--------|
| `TELEGRAM_PORTFOLIO_ANALYTICS_TOPIC_ID` | `254` |
| `PORTFOLIO_GA4_PROPERTY_ID` | `548745307` (Siarhei Burakouski Portfolio) |
| `PORTFOLIO_METRIKA_COUNTER_ID` | `111330586` |
| `PORTFOLIO_GSC_SITE_URL` | `https://siarheiburakouski.eskviz.com/` |

Уже должны быть: `TELEGRAM_ANALYTICS_BOT_TOKEN`, `GOOGLE_SERVICE_ACCOUNT_JSON`, `METRIKA_OAUTH_TOKEN`.

## Один раз вручную

1. GSC портфолио → Users → добавить `client_email` из SA (Full/Restricted)
2. Вебмастер: тот же Yandex OAuth с доступом к хосту портфолио

## Команды

В топике Portfolio: `/report_week`  
Или из любого: `/report_week portfolio`

Cron (пн / 1-е) шлёт оба сайта автоматически после деплоя кода.
