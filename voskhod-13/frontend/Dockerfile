FROM node:18-alpine

WORKDIR /app

# Копируем package.json
COPY package*.json ./

# Устанавливаем зависимости
RUN npm install

# Копируем исходники
COPY . .

# Билдим Next.js
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
