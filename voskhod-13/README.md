# Восход-13 V2

Мощная AI-платформа для генерации игрового контента Minecraft и не только.

## Возможности V2

- ✨ Создание модов, шейдеров, ресурспаков
- 🗺️ Генерация карт Minecraft с постройками
- 💻 Генерация кода для любых проектов
- 👤 Редактор скинов с AI
- 🎬 Создание и монтаж видео
- 🤖 **Мощная нейросеть без ограничений**
- 🔐 Админ-панель с управлением

## Быстрый старт

### 1. Установка зависимостей

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Настройка окружения

```bash
# Скопируйте .env.example в .env
cp .env.example .env

# Отредактируйте .env и добавьте свои ключи API
```

### 3. Запуск через Docker Compose

```bash
# Запустить все сервисы
docker-compose up -d

# Применить миграции БД
cd backend
npx prisma migrate dev

# Проверить статус
docker-compose ps
```

### 4. Доступ

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000
- **MinIO Console**: http://localhost:9000
- **Qdrant**: http://localhost:6333

## Разработка

### Backend

```bash
cd backend
npm run dev
```

### Frontend

```bash
cd frontend
npm run dev
```

## Деплой на хостинг

### Vercel (Frontend)

```bash
cd frontend
vercel --prod
```

### Railway/Render (Backend + БД)

1. Создайте новый проект
2. Подключите GitHub репозиторий
3. Настройте переменные окружения
4. Деплой произойдет автоматически

## Структура проекта

```
voskhod-13/
├── backend/          # Express API
├── frontend/         # Next.js UI
├── docker-compose.yml
└── .env.example
```

## Технологии

- **Backend**: Node.js, Express, Prisma, BullMQ
- **Frontend**: Next.js 14, Tailwind CSS, Framer Motion
- **БД**: PostgreSQL, Redis, Qdrant
- **Storage**: MinIO (S3-compatible)
- **AI**: OpenAI GPT-4o

## Лицензия

Proprietary - все права защищены
