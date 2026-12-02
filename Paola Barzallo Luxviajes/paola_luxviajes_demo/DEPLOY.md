# Despliegue al VPS — Paola by Luxviajes

> **No ejecutar el despliegue sin autorización explícita.** Estos archivos dejan el
> demo listo para subir, pero no se ha desplegado nada.

Esta landing es **solo frontend**: no tiene backend, base de datos ni variables
secretas. Se sirve como archivos estáticos con Nginx en un contenedor y se publica
con Traefik, igual que el demo de Barbosa.

## 1. Requisitos en el VPS

- Docker y Docker Compose instalados.
- Traefik en ejecución, con entrypoint HTTPS y resolver TLS.
- DNS del dominio elegido apuntando al VPS.
- Acceso SSH al servidor.

## 2. Elegir el dominio y configurar DNS

El archivo `.env.example` usa como referencia:

```dotenv
APP_DOMAIN=paola.unyxsolutions.com
```

Si se usa otro dominio, cambiarlo en `.env.production` en el VPS. El dominio debe
tener un registro **A** apuntando a la IP pública del VPS antes de levantar el
contenedor, porque Traefik solicita el certificado TLS en ese momento.

Verificar la propagación desde local:

```bash
nslookup paola.unyxsolutions.com
```

## 3. Verificar la red y el entrypoint de Traefik en el VPS

```bash
docker network ls
docker ps --format '{{.Names}}\t{{.Image}}' | grep -i traefik
docker inspect <contenedor-traefik> --format '{{json .NetworkSettings.Networks}}'
```

Usar en `TRAEFIK_NETWORK` la red real de Traefik. No reutilizar valores de otro
proyecto sin verificarlos.

Si Traefik corre con `network_mode: host` y solo aparece la red `host`, crear una red
externa de servicio y usarla en el compose:

```bash
docker network create traefik
```

Mantener:

```dotenv
TRAEFIK_NETWORK=traefik
TRAEFIK_ENTRYPOINT=websecure
TRAEFIK_CERTRESOLVER=letsencrypt
```

## 4. Subir el proyecto al VPS

### Opción A — Git (recomendada)

Crear un repositorio para esta demo y subir el contenido de
`paola_luxviajes_demo` (sin `node_modules`, `dist` ni `.env.production`).

```bash
git init
git add .
git commit -m "Landing comercial Paola by Luxviajes"
git branch -M main
git remote add origin <url-del-repositorio>
git push -u origin main
```

En el VPS:

```bash
mkdir -p /docker/paola_luxviajes_demo
git clone <url-del-repositorio> /docker/paola_luxviajes_demo
```

### Opción B — Copiar por SSH

Desde PowerShell, en la carpeta del proyecto:

```powershell
tar --exclude=node_modules --exclude=dist --exclude=.env.production -czf "$env:TEMP\paola-demo.tar.gz" .
scp "$env:TEMP\paola-demo.tar.gz" usuario@IP_DEL_VPS:/tmp/
```

En el VPS:

```bash
mkdir -p /docker/paola_luxviajes_demo
tar -xzf /tmp/paola-demo.tar.gz -C /docker/paola_luxviajes_demo
rm /tmp/paola-demo.tar.gz
```

## 5. Configurar el entorno en el VPS

```bash
cd /docker/paola_luxviajes_demo
cp .env.example .env.production
nano .env.production
```

Valores a revisar:

```dotenv
APP_DOMAIN=paola.unyxsolutions.com
TRAEFIK_NETWORK=<red-real-de-traefik>
TRAEFIK_ENTRYPOINT=websecure
TRAEFIK_CERTRESOLVER=letsencrypt
```

No hay contraseñas, JWT ni credenciales que generar para esta landing.

## 6. Validar antes de levantar

```bash
docker compose --env-file .env.production config > /dev/null
```

Si falta `APP_DOMAIN` o el compose tiene un error, este comando falla antes de tocar
contenedores.

## 7. Construir y levantar

```bash
docker compose --env-file .env.production up -d --build
```

O usar el script incluido:

```bash
chmod +x deploy.sh
./deploy.sh
```

El contenedor `paola_luxviajes_demo` sirve la landing en el puerto 80 interno y no
publica ningún puerto en el host.

## 8. Verificación

```bash
docker compose --env-file .env.production ps
docker compose --env-file .env.production logs -f paola_luxviajes_demo
curl -I https://paola.unyxsolutions.com
curl -s https://paola.unyxsolutions.com/healthz
```

Comprobar:

- El contenedor está `running` y `healthy`.
- El certificado TLS es válido.
- La landing carga y las anclas del menú funcionan.
- En móvil no aparece scroll horizontal.
- Las cifras muestran `$450,00`, `$67,50`, `$517,50` y `$17,25`.

## 9. Actualización

Con Git:

```bash
cd /docker/paola_luxviajes_demo
git pull --ff-only
docker compose --env-file .env.production up -d --build
```

Sin Git: volver a subir el proyecto y ejecutar el mismo `up -d --build`.

## 10. Rollback

Con Git:

```bash
git checkout <commit-anterior>
docker compose --env-file .env.production up -d --build
```

Si se subió por archivo, conservar el tar anterior o una copia de la carpeta y
restaurarla antes de reconstruir.

## 11. Alternativa sin Docker

Si el VPS ya tiene Nginx sirviendo sitios estáticos:

```bash
pnpm build
scp -r dist/* usuario@IP_DEL_VPS:/var/www/paola-luxviajes/
```

Y configurar un `server` de Nginx con:

```nginx
root /var/www/paola-luxviajes;
index index.html;

location / {
    try_files $uri $uri/ /index.html;
}
```

La opción recomendada sigue siendo Docker + Traefik para mantener el mismo esquema
que el demo de Barbosa.

## 12. Seguridad

- No publicar el puerto 80 del contenedor en el VPS; Traefik es el único punto de entrada.
- No subir `.env.production` a Git.
- Mantener el contenedor en la red externa de Traefik.
- Revisar los logs después del primer despliegue y tras cada actualización.
