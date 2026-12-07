import {
  BadgeCheck,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Copy,
  FileCheck2,
  FileText,
  Frown,
  ListFilter,
  MessageSquare,
  ReceiptText,
  RefreshCcw,
  Repeat2,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  UsersRound,
  Wallet,
  UserRound,
} from "lucide-react";

import type {
  Benefit,
  ChallengeKpi,
  IndicatorDefinition,
  JourneyActivity,
  JourneyConsequence,
} from "@/types";

export const CHALLENGE = {
  analyzed: 27261,
  withoutTasks: 27253,
  withTasks: 8,
  withoutTasksPct: "99,97%",
  advisors: 20,
  funnels: 10,
  instagramRecords: 28516,
} as const;

export const CHALLENGE_KPIS: ChallengeKpi[] = [
  {
    value: "20",
    label: "Asesoras comerciales",
    hint: "Un equipo activo que necesita una cartera visible.",
    tone: "primary",
  },
  {
    value: "10",
    label: "Embudos existentes",
    hint: "Estructuras separadas para vender y operar.",
    tone: "neutral",
  },
  {
    value: "99,97%",
    label: "Registros sin tareas",
    hint: "27.253 de 27.261 registros durante el diagnóstico.",
    tone: "warning",
  },
];

export const JOURNEY_ACTIVITIES: JourneyActivity[] = [
  {
    title: "Nuevos clientes piden información",
    detail: "Mensajes que llegan por WhatsApp y por la web.",
    channel: "WhatsApp · Web",
    icon: MessageSquare,
    tone: "primary",
  },
  {
    title: "Clientes recurrentes vuelven a escribir",
    detail: "María pregunta por un nuevo viaje mientras sigue su operación de Cancún.",
    channel: "WhatsApp",
    icon: RefreshCcw,
    tone: "warning",
  },
  {
    title: "Viajeros con saldos pendientes",
    detail: "Abonos registrados que esperan validación de gerencia.",
    channel: "Kommo",
    icon: Wallet,
    tone: "danger",
  },
  {
    title: "Próximas citas de visa",
    detail: "Requisitos y documentación que deben confirmarse.",
    channel: "Visas",
    icon: CalendarClock,
    tone: "warning",
  },
  {
    title: "Comprobantes pendientes",
    detail: "Capturas enviadas por chat interno, sin una bandeja única.",
    channel: "Gerencia",
    icon: ReceiptText,
    tone: "warning",
  },
  {
    title: "Consultas sobre reservas y documentos",
    detail: "El viajero pide confirmaciones que ya deberían estar disponibles.",
    channel: "Operación",
    icon: FileCheck2,
    tone: "primary",
  },
];

export const JOURNEY_CONSEQUENCES: JourneyConsequence[] = [
  { title: "Trabajo administrativo repetitivo", icon: Copy },
  { title: "Dificultad para priorizar", icon: ListFilter },
  { title: "Menor disponibilidad para vender", icon: TrendingDown },
  { title: "Dependencia de seguimientos manuales", icon: ClipboardList },
  { title: "Fricción en la experiencia del cliente", icon: Frown },
];

export const INDICATORS: IndicatorDefinition[] = [
  {
    title: "Tiempo de primera respuesta",
    description: "Desde la consulta hasta el primer contacto.",
    icon: MessageSquare,
  },
  {
    title: "Seguimientos pendientes",
    description: "Clientes que esperan una nueva acción comercial.",
    icon: ClipboardList,
  },
  {
    title: "Cumplimiento de tareas",
    description: "Actividades críticas completadas en fecha.",
    icon: CheckCircle2,
  },
  {
    title: "Tiempo de aprobación de abonos",
    description: "Entre el registro y la decisión de gerencia.",
    icon: BadgeCheck,
  },
  {
    title: "Tiempo de elaboración de cotizaciones",
    description: "Desde la solicitud hasta la propuesta enviada.",
    icon: FileText,
  },
  {
    title: "Próximos viajes y citas",
    description: "Operaciones con fechas críticas cercanas.",
    icon: CalendarDays,
  },
  {
    title: "Ventas nuevas",
    description: "Ventas únicas confirmadas en el período.",
    icon: TrendingUp,
  },
  {
    title: "Recompras",
    description: "Nuevas compras de clientes existentes.",
    icon: Repeat2,
  },
  {
    title: "Clientes recurrentes",
    description: "Cartera con historial y potencial de recompra.",
    icon: UsersRound,
  },
];

export const CLOSING_BENEFITS: Benefit[] = [
  {
    title: "Una operación más ordenada",
    text: "Prioridades, seguimiento y tareas visibles para el equipo.",
    icon: ShieldCheck,
  },
  {
    title: "Un equipo que acompaña",
    text: "Continuidad tecnológica sin depender de una sola persona.",
    icon: UserRound,
  },
  {
    title: "Una mejor experiencia",
    text: "Cada viajero encuentra su información y sus próximos pasos.",
    icon: RefreshCcw,
  },
];
