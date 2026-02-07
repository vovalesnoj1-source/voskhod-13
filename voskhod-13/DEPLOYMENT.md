# 🚀 Быстрый деплой Восход-13 V2

## Вариант 1: Vercel + Railway (Рекомендуется)

### 1. Frontend на Vercel

```bash
# Установите Vercel CLI
npm i -g vercel

# Перейдите в папку frontend
cd frontend

# Деплой
vercel --prod
```

При деплое укажите переменные окружения:
- `NEXT_PUBLIC_BACKEND` = URL вашего backend (из Railway)

### 2. Backend + БД на Railway

1. Зайдите на https://railway.app
2. Создайте новый проект "New Project"
3. Выберите "Deploy from GitHub repo"
4. Добавьте сервисы:
   - PostgreSQL (автоматически)
   - Redis (из маркетплейса)
   - Ваш репозиторий (backend)

5. В настройках backend добавьте переменные:
```
DATABASE_URL=${{Postgres.DATABASE_URL}}
REDIS_URL=${{Redis.REDIS_URL}}
OPENAI_API_KEY=sk-...
JWT_SECRET=your_secret_here
SENDGRID_API_KEY=SG....
EMAIL_FROM=noreply@yourdomain.com
PORT=4000
```

6. После деплоя выполните миграции:
```bash
railway run npx prisma migrate deploy
```

### 3. Получите ссылки

- Frontend: `https://your-app.vercel.app`
- Backend: `https://your-app.up.railway.app`

---

## Вариант 2: Render (Все в одном)

### 1. Frontend

1. Зайдите на https://render.com
2. New → Static Site
3. Подключите GitHub репозиторий
4. Build Command: `cd frontend && npm install && npm run build`
5. Publish Directory: `frontend/.next`

### 2. Backend

1. New → Web Service
2. Подключите репозиторий
3. Build Command: `cd backend && npm install`
4. Start Command: `cd backend && npm start`
5. Добавьте Environment Variables (как в Railway)

### 3. База данных

1. New → PostgreSQL
2. Скопируйте Internal Database URL
3. Добавьте в backend как `DATABASE_URL`

---

## Вариант 3: Docker Compose (VPS)

Если у вас свой сервер:

```bash
# Клонируйте репозиторий
git clone your-repo
cd voskhod-13

# Создайте .env
cp .env.example .env
# Отредактируйте .env

# Запустите
docker-compose up -d

# Примените миграции
docker-compose exec backend npx prisma migrate deploy
```

Откройте в браузере: `http://your-server-ip:3000`

---

## Вариант 4: Netlify + Supabase

### 1. Frontend на Netlify

```bash
cd frontend
netlify deploy --prod
```

### 2. Backend на Fly.io

```bash
cd backend
flyctl launch
flyctl deploy
```

### 3. БД на Supabase

1. https://supabase.com
2. Создайте проект
3. Скопируйте Connection String
4. Добавьте как `DATABASE_URL`

---

## Проверка деплоя

После деплоя проверьте:

1. ✅ Открывается главная страница
2. ✅ Работает авторизация
3. ✅ API отвечает на `/api/health`
4. ✅ Можно создать чат с AI

---

## Получение ссылки

После успешного деплоя вы получите ссылку вида:

- **Vercel**: `https://voskhod-13.vercel.app`
- **Railway**: `https://voskhod-13.up.railway.app`
- **Render**: `https://voskhod-13.onrender.com`
- **Netlify**: `https://voskhod-13.netlify.app`

Эту ссылку можно открывать в любом браузере! 🎉

---

## Поддержка

Если возникли проблемы:

1. Проверьте логи: `railway logs` или в панели Vercel
2. Убедитесь что все env переменные установлены
3. Проверьте что БД доступна
4. OpenAI API ключ валиден

---

## Стоимость

- **Vercel**: Free tier (достаточно для старта)
- **Railway**: $5/месяц (включает БД и Redis)
- **Supabase**: Free tier (2 проекта)

**Итого**: ~$5-10/месяц для полноценного проекта
