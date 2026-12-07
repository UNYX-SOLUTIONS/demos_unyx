# Despliegue — UNYX × Luxviajes v0.8

La landing es un frontend estático. Se publica con un contenedor nginx detrás de la misma red externa de Traefik utilizada por Barbosa Guayaca. No se modifica Traefik global ni el proyecto Barbosa.

## 1. Prerrequisitos

- Docker y Docker Compose.
- Traefik en ejecución con red externa, entrypoint HTTPS y resolver TLS.
- DNS del dominio definitivo apuntando al VPS.
- Acceso al repositorio en el VPS.

## 2. Verificar Traefik antes de desplegar

```bash
docker network ls
docker ps --format '{{.Names}}\t{{.Image}}' | grep -i traefik
docker inspect <contenedor-traefik> --format '{{json .NetworkSettings.Networks}}'
```

Comprobar en la configuración real:

- Red externa que usa Traefik.
- Entrypoint HTTPS (normalmente `websecure`).
- Certresolver (normalmente `letsencrypt`).

No reutilizar valores sin verificarlos. Los valores de este proyecto se pasan por variables de entorno.

Si Traefik corre con `network_mode: host` y no comparte una red Docker, crear la red externa de servicio:

```bash
docker network create traefik
```

Traefik podrá alcanzar el contenedor por la IP de esa red. No es necesario reiniciar Traefik.

## 3. Entorno

Crear `.env.production` a partir de `.env.example` y completar:

```dotenv
APP_DOMAIN=<dominio-confirmado>
TRAEFIK_NETWORK=<red-real-de-traefik>
TRAEFIK_ENTRYPOINT=websecure
TRAEFIK_CERTRESOLVER=letsencrypt
```

`APP_DOMAIN` no debe quedar con el valor `CHANGE_ME.unyxsolutions.com`. El dominio definitivo está pendiente de confirmación.

No se usan credenciales de base de datos, JWT ni secretos de backend en esta landing.

## 4. Validar la configuración

```bash
docker compose --env-file .env.production config
```

Verificar:

- `container_name: luxviajes_v08` (sin conflicto con otros servicios).
- Router `luxviajes-v08`.
- Servicio `luxviajes-v08`.
- Host `APP_DOMAIN`.
- TLS y certresolver.
- Red externa correcta.

## 5. Construir y levantar

```bash
docker compose --env-file .env.production up -d --build
```

El build:

1. Usa `node:22-alpine`.
2. Instala el workspace con pnpm.
3. Ejecuta `tsc --noEmit && vite build`.
4. Copia `dist` a nginx.
5. Publica el puerto 80 en la red de Traefik.

## 6. Verificación

```bash
docker compose --env-file .env.production ps
docker compose --env-file .env.production logs -f luxviajes_v08
```

Comprobar:

- `https://<dominio>` responde.
- Certificado válido.
- Redirección HTTPS si aplica en el entrypoint.
- Navegación, anclas y mockups sin errores de consola.
- Recarga directa de la raíz sin 404 (SPA fallback de nginx).

## 7. Prueba local opcional

El override local expone solo `127.0.0.1:8088`:

```bash
docker network inspect traefik >/dev/null 2>&1 || docker network create traefik
docker compose --env-file .env.example -f docker-compose.yml -f docker-compose.local.yml up -d --build
```

Abrir `http://127.0.0.1:8088`. El compose local sigue conectado a la red externa para mantener la misma topología; no debe usarse en producción.

Si el daemon de Docker no está disponible, se puede validar el frontend con Vite:

```bash
corepack pnpm install
corepack pnpm --filter @unyx/luxviajes-frontend build
corepack pnpm --filter @unyx/luxviajes-frontend preview
```

## 8. Actualización

```bash
git pull
docker compose --env-file .env.production up -d --build
```

## 9. Rollback

Volver al commit o imagen anterior y reconstruir:

```bash
git checkout <commit-anterior>
docker compose --env-file .env.production up -d --build
```

## 10. Notas de seguridad y alcance

- No hay backend, base de datos ni secretos de aplicación en este proyecto.
- No se realizan llamadas a Kommo, bancos ni sistemas productivos.
- Las interfaces de producto son mockups estáticos; no hay aprobaciones, reservas, login ni sincronización funcional.
- Las imágenes son recursos locales de demostración.
- Las condiciones comerciales, licencias, dominio definitivo y SLA deben validarse antes de publicar.
- No modificar los labels globales de Traefik ni el compose de Barbosa Guayaca.
