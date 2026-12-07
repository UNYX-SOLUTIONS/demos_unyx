import { Headset, Layers3, SlidersHorizontal } from "lucide-react";

import type { RoadmapLane } from "@/types";

export const ROADMAP_LANES: RoadmapLane[] = [
  {
    id: "kommo",
    kicker: "Carril 1",
    title: "Optimización de Kommo",
    description: "Orden comercial y operativo. Proyecto puntual.",
    icon: SlidersHorizontal,
    phases: [
      { label: "Diagnóstico", detail: "Línea base y alcance." },
      { label: "Configuración", detail: "Procesos, campos y embudos." },
      { label: "Automatizaciones", detail: "Tareas y seguimiento." },
      { label: "Pruebas", detail: "Piloto controlado." },
      { label: "Capacitación", detail: "Adopción del equipo." },
      { label: "Transición", detail: "Operación estable." },
    ],
  },
  {
    id: "tech",
    kicker: "Carril 2",
    title: "Departamento Tecnológico Externo",
    description: "Acompañamiento transversal y continuo.",
    icon: Headset,
    continuous: true,
    phases: [
      { label: "Administración", detail: "CRM y automatizaciones." },
      { label: "Soporte", detail: "Asistencia remota." },
      { label: "Documentación", detail: "Conocimiento vivo." },
      { label: "Capacitación", detail: "Adopción del equipo." },
      { label: "Seguimiento", detail: "Reuniones e informes." },
    ],
  },
  {
    id: "travel",
    kicker: "Carril 3",
    title: "UNYX TRAVEL",
    description: "Plataforma modular por prioridades.",
    icon: Layers3,
    phases: [
      {
        label: "Finance + portal financiero",
        detail: "Pagos, saldos y aprobaciones.",
        tone: "now",
      },
      { label: "Portal integral", detail: "Viajes, reservas y documentos.", tone: "next" },
      {
        label: "Cotizaciones y biblioteca",
        detail: "Propuestas y tarifas reutilizables.",
        tone: "next",
      },
      {
        label: "Viajes, visas, proveedores y catálogo",
        detail: "Operación turística conectada.",
        tone: "next",
      },
      {
        label: "IA, reportes y fidelización",
        detail: "Capacidades de evolución avanzada.",
        tone: "next",
      },
    ],
  },
];

export const ROADMAP_NOTE =
  "Sin fechas contractuales. Cada fase se define por alcance, dependencias y aceptación.";
