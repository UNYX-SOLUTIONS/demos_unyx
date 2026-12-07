import { BusFront, Hotel, MapPinned, Plane, ShieldCheck } from "lucide-react";

import type { QuoteService } from "@/types";

export const QUOTE_SERVICES: QuoteService[] = [
  {
    id: "flights",
    name: "Vuelos ida y vuelta",
    description: "GYE → CUN · 2 pasajeros · equipaje incluido.",
    category: "Vuelos",
    price: 900,
    source: "Tarifa aérea demo",
    validity: "15/02/2027",
    owner: "Daniela R.",
    icon: Plane,
  },
  {
    id: "hotel",
    name: "Hotel 7 noches",
    description: "Riu Palace · habitación doble · todo incluido.",
    category: "Hoteles",
    price: 1100,
    source: "Hotel demo",
    validity: "15/02/2027",
    owner: "Daniela R.",
    icon: Hotel,
  },
  {
    id: "transfers",
    name: "Traslados privados",
    description: "Aeropuerto ↔ hotel · 2 pasajeros.",
    category: "Traslados",
    price: 180,
    source: "Operador demo",
    validity: "15/02/2027",
    owner: "Daniela R.",
    icon: BusFront,
  },
  {
    id: "activities",
    name: "Actividades",
    description: "Tour Isla Mujeres + Chichén Itzá.",
    category: "Actividades",
    price: 220,
    source: "Operador demo",
    validity: "15/02/2027",
    owner: "Daniela R.",
    icon: MapPinned,
  },
  {
    id: "insurance",
    name: "Seguro de viaje",
    description: "Cobertura médica y de equipaje.",
    category: "Seguros",
    price: 100,
    source: "Aseguradora demo",
    validity: "15/02/2027",
    owner: "Daniela R.",
    icon: ShieldCheck,
  },
];

export const QUOTE_TEMPLATES = [
  { id: "complete", name: "Cancún completo", services: 5 },
  { id: "essential", name: "Esencial", services: 3 },
  { id: "experience", name: "Con experiencias", services: 4 },
] as const;

export const QUOTE_TOTAL = QUOTE_SERVICES.reduce((sum, service) => sum + service.price, 0);
