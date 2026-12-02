#!/usr/bin/env bash

set -euo pipefail

cd "$(dirname "$0")"

ENV_FILE=".env.production"

if [ ! -f "$ENV_FILE" ]; then
  echo "ERROR: no existe $ENV_FILE."
  echo "Copia .env.example a .env.production y configura APP_DOMAIN y TRAEFIK_NETWORK."
  exit 1
fi

echo "========================================"
echo "Paola by Luxviajes — despliegue"
echo "========================================"

echo ""
echo "[1/4] Validando Docker Compose..."
docker compose --env-file "$ENV_FILE" config > /dev/null
echo "Configuración válida."

echo ""
echo "[2/4] Construyendo y levantando el contenedor..."
docker compose --env-file "$ENV_FILE" up -d --build

echo ""
echo "[3/4] Estado de los servicios..."
docker compose --env-file "$ENV_FILE" ps

echo ""
echo "[4/4] Verificando salud del contenedor..."
sleep 5
docker inspect --format '{{.State.Health.Status}}' paola_luxviajes_demo 2>/dev/null || true

echo ""
echo "Listo. Revisa los logs con:"
echo "  docker compose --env-file .env.production logs -f paola_luxviajes_demo"
