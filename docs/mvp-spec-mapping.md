# MVP spec mapping

## Product layers

- Telegram Mini App UI: `apps/miniapp-web`
- Transaction API: `apps/api`
- Internal manual operations: `apps/internal-admin`
- Shared entities/status/contracts: `packages/domain`

## Screen mapping

- Home (map hero, search, filters): `apps/miniapp-web/src/features/discovery`
- Shop list and cards: `apps/miniapp-web/src/features/shops`
- Shop menu and modifiers: `apps/miniapp-web/src/features/menu`
- Cart and checkout: `apps/miniapp-web/src/features/cart`, `apps/miniapp-web/src/features/payments`
- Order tracking: `apps/miniapp-web/src/features/orders`
- Order history/repeat: `apps/miniapp-web/src/features/history`
- Support scenarios: `apps/miniapp-web/src/features/support`

## API module mapping

- Shops API: `apps/api/src/modules/shops`
- Menu API: `apps/api/src/modules/menu`
- Cart API: `apps/api/src/modules/cart`
- Orders API: `apps/api/src/modules/orders`
- Payments API: `apps/api/src/modules/payments`
- Notifications and integrations: `apps/api/src/modules/notifications`, `apps/api/src/modules/integrations`

## Domain entities

Defined in `packages/domain/src/entities/index.ts`:
- CoffeeShop
- MenuCategory
- MenuItem
- ModifierGroup
- ModifierOption
- CartItem
- Order
- OrderItem
- Payment
- OrderStatusHistory

## Order status graph

`packages/domain/src/order-status/transitions.ts` implements:
- payment_pending -> paid | payment_failed
- paid -> accepted | cancelled
- accepted -> preparing | cancelled
- preparing -> ready
- ready -> completed
- any dispute path -> refund_requested (handled at business/service layer)
