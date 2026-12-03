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

# Nginx config for subpath serving
RUN printf 'server {\n\
    listen 80;\n\
    server_name localhost;\n\
    root /usr/share/nginx/html;\n\
    index index.html;\n\
\n\
    location /cotizaciones/v2/ {\n\
        alias /usr/share/nginx/html/;\n\
        try_files $uri $uri/ /cotizaciones/v2/index.html;\n\
    }\n\
\n\
    location /cotizaciones/v2 {\n\
        return 301 /cotizaciones/v2/;\n\
    }\n\
\n\
    # Cache static assets\n\
    location ~* \\.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {\n\
        expires 1y;\n\
        add_header Cache-Control "public, immutable";\n\
    }\n\
}\n' > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]