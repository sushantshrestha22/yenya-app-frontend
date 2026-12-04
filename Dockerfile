# STAGE #1
# Alpine is a lightweight Linux distribution
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

ENV VITE_APP_API_URL=http://localhost:7000

RUN npm run build

# Stage 2: Nginx production server
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
