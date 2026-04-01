# Можно кофе — MVP Monorepo

Проект разложен по частям в соответствии с продуктовым ТЗ:

- `apps/miniapp-web` — Telegram Mini App (frontend).
- `apps/api` — NestJS API (backend).
- `apps/internal-admin` — внутренняя панель операторов.
- `packages/domain` — общие сущности, статусы заказов и API-контракты.
- `infra` — инфраструктурные заготовки (docker/observability).
- `docs` — продуктовые и архитектурные документы.

## Структура MVP модулей

### miniapp-web
- discovery (карта + список)
- shops (карточка кофейни)
- menu (меню + модификаторы)
- cart
- payments
- orders (статус)
- history
- support

### api
- auth
- shops
- menu
- cart
- orders
- payments
- notifications
- integrations

### internal-admin
- shops
- menu
- orders
- support

## Быстрый smoke-check структуры

```bash
find apps -maxdepth 3 -type d | sort
find packages/domain/src -maxdepth 2 -type f | sort
```

## Технологии по ТЗ

- Frontend: Next.js + React + TypeScript + Tailwind CSS (слой `apps/miniapp-web`)
- Backend: NestJS + TypeScript (слой `apps/api`)
- DB: PostgreSQL
- Infra: Redis, Docker, Sentry, PostHog
- Integrations: Telegram Bot API, Telegram Mini App SDK, Payment adapter, iiko adapter (optional)
