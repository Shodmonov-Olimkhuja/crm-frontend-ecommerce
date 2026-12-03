# IT School CRM (frontend)

CRM для школы программирования: студенты, менторы, группы, курсы и магазин наград.
Роли: **admin** (полный доступ), **student** (профиль, курс, группа, магазин). Кабинет **mentor** — в разработке.

## Стек

React 19, Vite, Redux Toolkit, React Router 7, Tailwind CSS 4, MUI (Snackbar), ApexCharts, Axios.
Вместо настоящего backend используется `json-server` (`server/db.json`).

## Запуск

```bash
npm install
cp .env.example .env     # адрес API (по умолчанию http://localhost:3001)
npm run server           # json-server на :3001
npm run dev              # frontend на :5173
```

Тестовые аккаунты лежат в `server/db.json` (коллекция `users`).

> ⚠️ Авторизация учебная: пароль проверяется на клиенте, пароли хранятся открытым текстом.
> Перед реальным использованием нужен backend с хэшированием паролей и токенами.

## Скрипты

| Команда | Что делает |
|---|---|
| `npm run dev` | dev-сервер |
| `npm run build` | production-сборка |
| `npm run lint` | проверка ESLint |
| `npm run server` | json-server |

## Структура (Feature-Sliced Design)

`app` → `pages` → `widgets` → `features` → `entities` → `shared`
