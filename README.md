# CoffeeToGo

Репозиторий разделён по направлениям:

- `frontend/` — клиентское приложение (первый этап декомпозиции монолита UI).
- `backend/` — зарезервировано для API и бизнес-логики (следующий этап).

## Что нужно, чтобы **запустить фронт**

Минимальные требования:

- Node.js `>=18` (рекомендую LTS 20).
- npm `>=9`.
- Доступ к npm registry (в текущем окружении это было заблокировано `403 Forbidden`).

Проверка окружения:

```bash
node -v
npm -v
npm config list
```

Запуск:

```bash
cd frontend
npm install
npm run dev
```

После старта Vite приложение будет доступно на `http://localhost:4173`.

## Что нужно для **теста фронта**

Быстрый минимальный чек:

1. Установились зависимости без ошибок (`npm install`).
2. Стартует dev-сервер (`npm run dev`).
3. Открывается главная страница (`http://localhost:4173`).
4. Работает базовый сценарий:
   - поиск кофейни,
   - переход в карточку кофейни,
   - выбор напитка,
   - добавление в корзину,
   - открытие блока поддержки.

Команды для smoke-check:

```bash
cd frontend
npm install
npm run build
npm run preview
```

## Если снова `403 Forbidden` при `npm install`

Проверьте ограничения сети/прокси и корпоративные политики:

```bash
npm config get registry
npm config get proxy
npm config get https-proxy
```

Типовой публичный registry:

```bash
npm config set registry https://registry.npmjs.org/
```

Если есть корпоративный прокси — нужно выставить корректные `proxy/https-proxy` и доступ к npm-пакетам.

## Структура frontend

- `src/features/coffee-app/types` — типы домена.
- `src/features/coffee-app/data` — моковые данные.
- `src/features/coffee-app/utils` — форматтеры и служебная логика.
- `src/features/coffee-app/components` — переиспользуемые UI-группы выбора.
- `src/features/coffee-app/CoffeeMiniApp.tsx` — контейнер и маршрутизация экранов.
