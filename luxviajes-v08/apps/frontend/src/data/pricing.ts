import type { PricingService } from "@/types";

export const SERVICES: PricingService[] = [
  {
    id: "kommo",
    kicker: "01 · Ordenar",
    name: "Optimización integral de Kommo",
    shortName: "Kommo",
    description:
      "Procesos claros, prioridades y seguimiento comercial para que el CRM sostenga la operación.",
    price: 600,
    cadence: "project",
    priceLabel: "$600 + IVA",
    bullets: [
      "Tres procesos: comercial, viajes y visas.",
      "Reglas de recurrencia, tareas y recontacto.",
      "Automatizaciones, piloto y capacitación.",
    ],
  },
  {
    id: "support",
    kicker: "02 · Acompañar",
    name: "Departamento Tecnológico Externo",
    shortName: "Acompañamiento",
    description:
      "Un equipo especializado que asegura la continuidad tecnológica y brinda soporte operativo.",
    price: 250,
    cadence: "monthly",
    priceLabel: "$250/mes + IVA",
    bullets: [
      "Administración de CRM, n8n e integraciones.",
      "Soporte remoto y continuidad operativa.",
      "Documentación, capacitación y mejoras menores.",
    ],
  },
  {
    id: "travel",
    kicker: "03 · Evolucionar",
    name: "UNYX TRAVEL",
    shortName: "UNYX TRAVEL",
    description:
      "Una plataforma que conecta las ventas, los pagos y la experiencia del viajero.",
    price: 300,
    cadence: "monthly",
    priceLabel: "$300/mes + IVA",
    bullets: [
      "$0 de implementación.",
      "Usuarios internos ilimitados.",
      "Finance y portal financiero como primera fase.",
    ],
    featured: true,
  },
];

export const PRICING_NOTES = [
  "Valores en USD más IVA.",
  "Las cuotas del proyecto no determinan su duración.",
  "Las licencias de terceros, incluido Kommo, mantienen sus propias condiciones.",
  "UNYX TRAVEL no cobra por incorporar usuarios internos.",
] as const;
