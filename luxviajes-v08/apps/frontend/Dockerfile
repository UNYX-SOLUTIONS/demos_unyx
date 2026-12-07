FROM node:22-alpine AS builder

WORKDIR /workspace

RUN corepack enable

ARG VITE_APP_NAME="UNYX × Luxviajes"
ARG VITE_APP_ENV=production
ENV VITE_APP_NAME=${VITE_APP_NAME}
ENV VITE_APP_ENV=${VITE_APP_ENV}

COPY package.json ./
COPY pnpm-workspace.yaml ./
COPY pnpm-lock.yaml ./
COPY turbo.json ./

COPY apps/frontend/package.json ./apps/frontend/package.json

RUN pnpm install --frozen-lockfile

COPY apps/frontend ./apps/frontend

RUN pnpm --filter @unyx/luxviajes-frontend build


FROM nginx:alpine

COPY --from=builder /workspace/apps/frontend/dist /usr/share/nginx/html

COPY apps/frontend/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
