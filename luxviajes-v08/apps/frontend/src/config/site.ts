export const NAV_ITEMS = [
  { id: "desafio", label: "El desafío", href: "#desafio" },
  { id: "solucion", label: "La solución", href: "#solucion" },
  { id: "travel", label: "UNYX TRAVEL", href: "#travel" },
  { id: "beneficios", label: "Beneficios", href: "#beneficios" },
  { id: "implementacion", label: "Implementación", href: "#implementacion" },
  { id: "inversion", label: "Inversión", href: "#inversion" },
] as const;

export const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export const BRAND = {
  product: "UNYX TRAVEL",
  client: "Luxviajes",
  company: "UNYX Solutions",
  ctaLabel: "Ver inversión",
  ctaHref: "#inversion",
} as const;
