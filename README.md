# MVP Quiz (Оффлайн)

Оффлайн школьная викторина на Next.js + Tauri + SQLite.

## Команды

```bash
npm install
npx prisma migrate dev
npx prisma db seed
npm run dev
```

Сборка EXE:

```bash
npm run tauri build
```

## Переменные окружения

Создайте `.env` и задайте пароль администратора:

```
ADMIN_PASSWORD=changeme
```
