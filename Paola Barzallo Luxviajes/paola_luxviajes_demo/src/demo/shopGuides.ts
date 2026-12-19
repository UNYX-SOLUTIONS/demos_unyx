export type ShopGuideStatus = "available" | "upcoming";

export interface ShopGuide {
  id: string;
  order: number;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  status: ShopGuideStatus;
  statusLabel: string;
  href: string | null;
  theme: "ivory" | "wine" | "butter";
}

export const shopGuides: ShopGuide[] = [
  {
    id: "new-york",
    order: 1,
    title: "New York",
    description: "Descubre los rincones más especiales de la Gran Manzana.",
    image: "/pao/shop-guide-new-york.jpg",
    imageAlt: "Puente de Brooklyn con el skyline de Manhattan al atardecer",
    imagePosition: "55% 55%",
    status: "available",
    statusLabel: "Disponible",
    href: "/shop/new-york-travel-guide",
    theme: "ivory",
  },
  {
    id: "eurotrip",
    order: 2,
    title: "Eurotrip",
    description:
      "Recorre ciudades icónicas y rincones inolvidables de Europa.",
    image: "/pao/shop-guide-eurotrip.jpg",
    imageAlt: "Calle parisina con la Torre Eiffel al fondo",
    imagePosition: "50% 50%",
    status: "available",
    statusLabel: "Disponible",
    href: "/shop/eurotrip-travel-guide",
    theme: "wine",
  },
  {
    id: "panama",
    order: 3,
    title: "Panamá",
    description: "Entre historia, naturaleza y el encanto del trópico.",
    image: "/pao/shop-guide-panama.jpg",
    imageAlt: "Casco Antiguo de Panamá con el skyline de la ciudad al atardecer",
    imagePosition: "50% 55%",
    status: "available",
    statusLabel: "Disponible",
    href: "/shop/panama-travel-guide",
    theme: "butter",
  },
];
