# ⚡ БЫСТРЫЙ СТАРТ - Восход-13 V2

## 📦 Что вы скачали

Полный исходный код платформы Восход-13 V2 с:
- ✅ Backend API (Node.js + Express)
- ✅ Frontend (Next.js 14)
- ✅ База данных (PostgreSQL)
- ✅ Очереди задач (Redis + BullMQ)
- ✅ Векторное хранилище (Qdrant)
- ✅ Файловое хранилище (MinIO)
- ✅ Docker Compose для запуска

---

## 🚀 Запуск за 3 минуты

### Шаг 1: Распаковка

```bash
tar -xzf voskhod-13-full.tar.gz
cd voskhod-13
```

### Шаг 2: Настройка

```bash
# Создайте .env файл
cp .env.example .env

# Откройте .env и добавьте ОБЯЗАТЕЛЬНЫЕ ключи:
# OPENAI_API_KEY=sk-...        (получить на platform.openai.com)
# SENDGRID_API_KEY=SG...       (получить на sendgrid.com для email)
# JWT_SECRET=any_random_string (придумайте любой пароль)
```

### Шаг 3: Запуск

```bash
# Если у вас установлен Docker:
docker-compose up -d

# Применить миграции БД:
docker-compose exec backend npx prisma migrate deploy

# Готово! Откройте:
# http://localhost:3000
```

---

## 🌐 Деплой в интернет (получить ссылку)

### Вариант А: Vercel (фронтенд) + Railway (бэкенд)

**Самый простой способ - 5 минут:**

1. **Frontend на Vercel:**
   ```bash
   cd frontend
   npm install
   npm install -g vercel
   vercel --prod
   ```
   ✅ Получите ссылку: `https://your-app.vercel.app`

2. **Backend на Railway:**
   - Зайдите на https://railway.app
   - "New Project" → "Deploy from GitHub repo"
   - Загрузите папку `backend`
   - Добавьте PostgreSQL и Redis из marketplace
   - Добавьте переменные окружения из `.env`
   - Railway автоматически даст ссылку: `https://your-backend.up.railway.app`

3. **Обновите frontend:**
   - В Vercel Settings → Environment Variables
   - Добавьте `NEXT_PUBLIC_BACKEND` = ссылка на Railway backend

**ГОТОВО!** Теперь ваш сайт доступен по ссылке Vercel!

---

### Вариант Б: Все на Render.com

1. Зайдите на https://render.com
2. Создайте PostgreSQL database
3. Создайте Web Service для backend
4. Создайте Static Site для frontend
5. Настройте переменные окружения

Получите ссылку: `https://voskhod-13.onrender.com`

---

### Вариант В: Свой сервер (VPS)

Если у вас свой сервер с Docker:

```bash
# Загрузите проект на сервер
scp voskhod-13-full.tar.gz user@your-server:~/

# На сервере:
tar -xzf voskhod-13-full.tar.gz
cd voskhod-13
cp .env.example .env
# Отредактируйте .env

docker-compose up -d
```

Откройте: `http://your-server-ip:3000`

---

## 🔑 Получение API ключей

### OpenAI (ОБЯЗАТЕЛЬНО для AI):
1. https://platform.openai.com
2. API keys → Create new key
3. Скопируйте `sk-...`
4. Пополните баланс ($5-10 для старта)

### SendGrid (для email авторизации):
1. https://sendgrid.com
2. Settings → API Keys → Create API Key
3. Скопируйте `SG...`
4. Verify sender email

---

## 📱 Доступ к сайту

После деплоя вы получите ссылку, например:
- `https://voskhod-13.vercel.app`
- `https://voskhod-13.onrender.com`
- `http://your-server-ip:3000`

Эту ссылку можно:
- ✅ Открывать в любом браузере
- ✅ Открывать на телефоне
- ✅ Делиться с друзьями
- ✅ Добавить на домашний экран

---

## 🎯 Первый запуск

1. Откройте сайт
2. Нажмите "Войти / Регистрация"
3. Выберите "Войти через Email"
4. Введите свою почту
5. Подтвердите что вы человек
6. Введите код из письма
7. Готово! Вы на сайте

---

## 💰 Стоимость работы

- **Vercel**: Бесплатно
- **Railway**: $5/мес (PostgreSQL + Redis)
- **OpenAI**: ~$0.02 за запрос (оплата по факту)

**Итого**: ~$5-10/мес для работающего проекта

---

## 🆘 Проблемы?

### Ошибка при запуске Docker:
```bash
docker-compose down
docker-compose up --build
```

### API не отвечает:
- Проверьте что все сервисы запущены: `docker-compose ps`
- Проверьте логи: `docker-compose logs backend`

### Ошибка OpenAI:
- Проверьте API key в .env
- Убедитесь что есть баланс на аккаунте

---

## 📚 Документация

- Полная документация: `README.md`
- Инструкции по деплою: `DEPLOYMENT.md`
- Backend API: `backend/src/`
- Frontend: `frontend/pages/`

---

## ✨ Возможности V2

- 🎮 Создание модов Minecraft с AI
- 🎨 Генерация текстур и ресурспаков
- ✨ Создание шейдеров
- 🗺️ Генерация карт с постройками
- 💻 Генерация кода для проектов
- 👤 AI редактор скинов
- 🎬 Создание и монтаж видео
- 🤖 **Мощная нейросеть без ограничений**
  - Фанфики любого жанра
  - Генерация изображений
  - Создание музыки
  - Психологическая поддержка
  - И многое другое!

---

**Успешного запуска! 🚀**

По вопросам: создайте Issue в репозитории
