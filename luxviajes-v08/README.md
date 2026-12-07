# UNYX × Luxviajes — Landing ejecutiva

Landing comercial en React para la propuesta de UNYX Solutions a Luxviajes. La narrativa se organiza en cinco actos y quince secciones: reconocer el problema, presentar la transformación, visualizar UNYX TRAVEL, entender el impacto y llegar a la decisión.

La estética premium construida en la versión React se conserva. Las interfaces de Kommo, UNYX TRAVEL y el portal del viajero son **mockups estáticos** para vender la visión, no prototipos funcionales.

## Stack

- React 19 + TypeScript 5.9.
- Vite 7.
- Tailwind CSS 4 mediante `@tailwindcss/vite`.
- pnpm workspaces + Turborepo.
- Vitest para cálculos comerciales e impacto.
- Docker multi-stage + nginx + Traefik (frontend estático).

La arquitectura y las convenciones se basan en Barbosa Guayaca: monorepo `apps/*`, Vite, TS estricto, Tailwind 4, Dockerfile multi-stage, nginx para SPA y publicación a través de la red externa de Traefik.

## Estructura

```text
luxviajes-v08/
├─ apps/frontend/
│  ├─ public/images/                 Imágenes locales optimizadas
│  ├─ src/app/                       Composición de la landing
│  ├─ src/components/layout/         Header, footer y navegación
│  ├─ src/components/sections/       Los quince bloques narrativos
│  ├─ src/components/demos/          Marcos visuales de Kommo y portal
│  ├─ src/components/impact/         Simulador de productividad
│  ├─ src/components/investment/     Resumen comercial
│  ├─ src/components/ui/             Primitivos accesibles
│  ├─ src/data/                      Precios, módulos, reglas y datos demo
│  ├─ src/hooks/                     Sección activa
│  ├─ src/types/                     Contratos TypeScript
│  ├─ src/utils/                     Cálculos, formato y portapapeles
│  └─ src/styles/index.css           Tokens y estilos base
├─ docker-compose.yml                Producción detrás de Traefik
├─ docker-compose.local.yml          Override local en 127.0.0.1:8088
├─ Dockerfile de frontend            Build Node 22 + nginx
├─ .env.example                      Variables de despliegue
└─ DEPLOY.md                         Procedimiento de despliegue
```

No se incorporó backend ni base de datos: la landing no captura formularios, no procesa pagos, no ejecuta aprobaciones, no simula reservas, no sincroniza plataformas y no llama a Kommo, bancos ni servicios productivos.

## Interactividad permitida

- Navegación sticky, menú responsive y anclas de sección.
- Animaciones suaves de entrada.
- Acordeones informativos.
- Simulador de productividad.
- Configurador comercial de servicios.
- Generación y copia local del resumen comercial.

Las vistas de Finance, portal, cotizaciones y jornada son estáticas. No hay aprobaciones, editores, carritos, paneles de cliente navegables, login ni sincronización.

## Secciones

1. Portada.
2. Diagnóstico actual.
3. Una jornada en Luxviajes.
4. El ecosistema UNYX.
5. Optimización de Kommo.
6. Una nueva forma de trabajar.
7. Departamento Tecnológico Externo.
8. UNYX TRAVEL — Finance.
9. Portal del viajero.
10. Cotizaciones y biblioteca.
11. Productividad.
12. Indicadores de gestión.
13. Implementación progresiva.
14. Propuesta comercial.
15. Cierre comercial.

La landing no muestra precios antes de la sección 14.

## Desarrollo

Requisitos: Node 22+ y pnpm 10.13.1 (Corepack).

```bash
corepack pnpm install
corepack pnpm dev:frontend
```

Abrir `http://localhost:5173`.

Comandos:

```bash
corepack pnpm build          # build de todo el workspace
corepack pnpm type-check     # TypeScript
corepack pnpm lint           # ESLint
corepack pnpm test           # Vitest
corepack pnpm docker:up      # producción con .env.production
```

Filtro del frontend:

```bash
corepack pnpm --filter @unyx/luxviajes-frontend build
corepack pnpm --filter @unyx/luxviajes-frontend preview
```

## Centralización

- Precios y planes: `src/data/pricing.ts` + `src/utils/investment.ts`.
- Módulos y fases: `src/data/modules.ts`.
- Diagnóstico, jornada, indicadores y cierre: `src/data/metrics.ts`.
- Reglas, condiciones y exclusiones: `src/data/conditions.ts`.
- Comparativas: `src/data/comparisons.ts`.
- Casos y datos ficticios de los mockups: `src/data/demo.ts`.
- Cotizaciones: `src/data/quote.ts`.
- Roadmap: `src/data/roadmap.ts`.
- Simulador: `src/utils/calculations.ts`.

## Pruebas realizadas

- `pnpm type-check` correcto.
- `pnpm lint` correcto.
- `pnpm test`: 6 pruebas unitarias de inversión y productividad.
- `pnpm build` correcto (Vite + TS).
- 30 comprobaciones headless: navegación de 6 secciones, anclas, menú móvil, acordeones, simulador, configurador, resumen, ausencia de simulaciones funcionales y responsive en 1440, 1024, 768 y 390 px.
- `docker compose config` validado con `.env.example`.
- El build real de la imagen Docker no se ejecutó en este entorno porque el daemon de Docker no estaba disponible.

## Condiciones pendientes

- Dominio público y DNS definitivos.
- Red externa, entrypoint y certresolver reales de Traefik en el VPS.
- Horario, SLA y capacidad de atención del acompañamiento.
- Alcance y prioridad definitivos de cada módulo de UNYX TRAVEL.
- Vigencia de tarifas, fecha de inicio, IVA y condiciones comerciales.
- Licencias de terceros, incluido Kommo.
- Validación de las condiciones de MOGU antes de cualquier comparación contractual.

Las imágenes locales son recursos de demostración obtenidos de Unsplash.
