FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json ./
COPY package-lock.json ./

RUN npm install

COPY . .

RUN npm run build


# ==========================================
# Production
# ==========================================
FROM nginx:alpine

COPY --from=builder /app/out /usr/share/nginx/html

# Nginx config: rewrite subpath to root
RUN printf 'server {\n\
    listen 80;\n\
    server_name localhost;\n\
    root /usr/share/nginx/html;\n\
    index index.html;\n\
\n\
    location /cotizaciones/v2/ {\n\
        rewrite ^/cotizaciones/v2/(.*)$ /$1 break;\n\
        try_files $uri $uri/ /index.html;\n\
    }\n\
\n\
    location = /cotizaciones/v2 {\n\
        return 302 /cotizaciones/v2/;\n\
    }\n\
\n\
    location / {\n\
        return 404;\n\
    }\n\
}\n' > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]