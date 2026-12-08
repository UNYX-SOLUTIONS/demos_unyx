import type { ComparisonRow, HiringComparison } from "@/types";

export const MOGU_DATA = {
  competitorPrice: 4300,
  unyxPrice: 3600,
  difference: 700,
  differencePct: 16.3,
} as const;

export const MOGU_ROWS: ComparisonRow[] = [
  {
    criterion: "Inversión anual de referencia",
    competitor: "Desde $4.300",
    unyx: "$3.600",
  },
  {
    criterion: "Implementación UNYX",
    competitor: "No aplica",
    unyx: "$0",
  },
  {
    criterion: "Usuarios internos",
    competitor: "Según condiciones del plan",
    unyx: "Ilimitados",
  },
  {
    criterion: "Integración con Kommo",
    competitor: "Sujeta a condiciones",
    unyx: "Contemplada",
  },
  {
    criterion: "Integración con web Luxviajes",
    competitor: "Sujeta a condiciones",
    unyx: "Contemplada",
  },
  {
    criterion: "Adaptación a procesos propios",
    competitor: "Según alcance contratado",
    unyx: "Desarrollo modular previsto",
  },
];

export const MOGU_NOTES = [
  "MOGU es una plataforma existente; UNYX TRAVEL es una plataforma de desarrollo progresivo.",
  "Las condiciones de licencias, integraciones y tratamiento tributario de MOGU deben validarse.",
  "La comparación es nominal y no implica equivalencia funcional ni tributaria.",
  "No se afirma que UNYX TRAVEL ya disponga de todas las funcionalidades de MOGU.",
  "Los valores de UNYX TRAVEL se expresan sin IVA.",
] as const;

export const HIRING_COMPARISON: HiringComparison = {
  salary: 525,
  team: 300,
  differenceMonth: 225,
  differenceYear: 2700,
  reductionPct: 42.9,
};

export const HIRING_PLAN = {
  bundle: 550,
  differenceVsSalary: 25,
} as const;

export const HIRING_NOTE =
  "El salario base no incluye costos laborales adicionales ni IVA. La comparación no asume equivalencia de funciones ni reemplazo de puestos, y los alcances son diferentes.";

export const HIRING_BUNDLE_NOTE =
  "El Plan Integral, por apenas $25 adicionales respecto al salario base de referencia, incorpora un equipo tecnológico multidisciplinario y una plataforma de gestión turística en desarrollo.";
