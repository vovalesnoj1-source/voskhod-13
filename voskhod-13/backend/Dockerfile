FROM node:18-alpine

WORKDIR /app

# Копируем package.json
COPY package*.json ./
COPY prisma ./prisma/

# Устанавливаем зависимости
RUN npm install

# Копируем исходники
COPY . .

# Генерируем Prisma client
RUN npx prisma generate

EXPOSE 4000

CMD ["npm", "start"]
