FROM node:24-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .
COPY .env.deploy ./.env

RUN npm run build


FROM nginx:stable-alpine AS runner

COPY nginx.conf /etc/nginx/templates/nginx.conf.template
COPY docker-entrypoint.sh /docker-entrypoint.sh

EXPOSE 80

RUN chmod +x /docker-entrypoint.sh

ENTRYPOINT ["/docker-entrypoint.sh"]


FROM runner AS local

COPY --from=builder /app/dist /usr/share/nginx/html


FROM runner AS prod

COPY ./dist /usr/share/nginx/html

