import {
  BadgeCheck,
  CalendarClock,
  CalendarDays,
  CreditCard,
  FileText,
  FolderOpen,
  Headset,
  History,
  Hotel,
  ListChecks,
  Plane,
  Smartphone,
  Users,
} from "lucide-react";

import type { FinanceCase, PortalSnapshot, PriorityCase } from "@/types";

export const TRIP = {
  client: "María González",
  destination: "Cancún",
  passengers: 2,
  nights: 7,
  reference: "V-00128",
  operation: "VIA-00128",
  departure: "20/02/2027",
  returnDate: "27/02/2027",
  paymentDeadline: "15/02/2027",
  advisor: "Daniela R.",
  total: 2500,
} as const;

export function createInitialFinance(): FinanceCase {
  return {
    total: 2500,
    approved: 1500,
    pending: 300,
    balance: 1000,
    progress: 60,
    status: "pending",
    rejectionReason: "",
    payments: [
      { id: "p1", date: "07/12/2026", label: "Abono 1", amount: 500, status: "approved" },
      { id: "p2", date: "07/01/2027", label: "Abono 2", amount: 500, status: "approved" },
      { id: "p3", date: "07/02/2027", label: "Abono 3", amount: 500, status: "approved" },
      {
        id: "p4",
        date: "09/02/2027",
        label: "TRX-DEMO-004",
        amount: 300,
        status: "pending",
      },
    ],
  };
}

export const PORTAL_SNAPSHOT: PortalSnapshot = {
  approved: 1500,
  balance: 1000,
  progress: 60,
  statusLabel: "Preparación del viaje",
  statusTone: "primary",
  nextStep: "Revisa tu comprobante de $300; gerencia lo está validando.",
};

export const PRIORITIES: PriorityCase[] = [
  {
    id: "maria-payment",
    title: "María G. · saldo y comprobante",
    detail: "Abono de $300 en revisión. Saldo $1.000.",
    owner: "Daniela R.",
    due: "15/02/2027",
    channel: "Kommo · WhatsApp",
    tone: "critical",
    badge: "Vence pronto",
  },
  {
    id: "visa-appointment",
    title: "Cita de visa · checklist",
    detail: "Confirmar requisitos antes de la presentación.",
    owner: "Daniela R.",
    due: "18/02/2027",
    channel: "Visas",
    tone: "warning",
    badge: "Documentos",
  },
  {
    id: "trip",
    title: "Viaje a Cancún · 2 pasajeros",
    detail: "Salida 20/02/2027. Documentos y check-in.",
    owner: "Daniela R.",
    due: "20/02/2027",
    channel: "Operación",
    tone: "primary",
    badge: "Viaje",
  },
  {
    id: "new-inquiry",
    title: "Nueva consulta · Galápagos",
    detail: "Primera respuesta y seguimiento asignado.",
    owner: "Daniela R.",
    due: "Hoy",
    channel: "WhatsApp",
    tone: "primary",
    badge: "Nueva",
  },
  {
    id: "recurring",
    title: "María G. · nueva intención V-00130",
    detail: "Recontacto activado por un nuevo mensaje entrante.",
    owner: "Daniela R.",
    due: "Hoy",
    channel: "WhatsApp",
    tone: "warning",
    badge: "Recurrente",
  },
];

export const PORTAL_MENU = [
  { label: "Mis viajes", icon: Plane, phase: "Fase 1" },
  { label: "Próximas reservas", icon: Hotel, phase: "Fase 1" },
  { label: "Historial de viajes", icon: History, phase: "Fase 1" },
  { label: "Cotizaciones", icon: FileText, phase: "Evolución" },
  { label: "Pagos y abonos", icon: CreditCard, phase: "Fase 1" },
  { label: "Documentos", icon: FolderOpen, phase: "Evolución" },
  { label: "Próximos pasos", icon: ListChecks, phase: "Fase 1" },
  { label: "Citas", icon: CalendarDays, phase: "Evolución" },
  { label: "Acompañantes", icon: Users, phase: "Evolución" },
  { label: "Contacto asesora", icon: Headset, phase: "Fase 1" },
] as const;

export const PREVIOUS_TRIPS = [
  { destination: "Galápagos", date: "Ago 2025", status: "Completado" },
  { destination: "Cartagena", date: "Ene 2025", status: "Completado" },
] as const;

export const PORTAL_RESERVATIONS = [
  {
    service: "Vuelos ida y vuelta",
    detail: "GYE → CUN · 2 pasajeros",
    status: "Confirmado",
    icon: Plane,
  },
  {
    service: "Hotel 7 noches",
    detail: "Riu Palace · doble · todo incluido",
    status: "Confirmado",
    icon: Hotel,
  },
  {
    service: "Traslados privados",
    detail: "Aeropuerto ↔ hotel",
    status: "Pendiente de voucher",
    icon: Smartphone,
  },
] as const;

export const PORTAL_DOCUMENTS = [
  { name: "Pasaporte · María González", status: "Validado", icon: BadgeCheck },
  { name: "Pasaporte · acompañante", status: "Validado", icon: BadgeCheck },
  { name: "Voucher de hotel", status: "Se emite 48 h antes", icon: CalendarClock },
  { name: "Seguro de viaje", status: "Pendiente de emisión", icon: FileText },
] as const;

export const PORTAL_PROFILE = {
  email: "maria.gonzalez@example.com",
  phone: "+593 99 000 0000",
  city: "Guayaquil, Ecuador",
  document: "Pasaporte · vigente",
  advisor: "Daniela R.",
} as const;

export const RECEIPT = {
  reference: "TRX-DEMO-004",
  amount: 300,
  date: "09/02/2027",
  traveler: "María González",
  operation: "VIA-00128",
  bank: "Banco demo",
  destination: "Luxviajes · cuenta demo",
  branch: "Guayaquil",
  advisor: "Daniela R.",
} as const;

export const PORTAL_USER = {
  initials: "MG",
  name: "María González",
  advisor: "Daniela R.",
  trips: PREVIOUS_TRIPS,
  profile: PORTAL_PROFILE,
} as const;
