export type ProductCategory =
  | "guias"
  | "infoproductos"
  | "travel-essentials"
  | "everyday-lifestyle";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  description: string;
  price: number | null;
  priceLabel: string;
  format: string;
  image: string;
  gallery?: string[];
  available: boolean;
  upcoming: boolean;
  badge: string;
  includes?: string[];
  destinations?: string[];
  audience?: string[];
  demo: true;
};

export type Advisory = {
  slug: string;
  name: string;
  shortDescription: string;
  cardDescription: string;
  description: string;
  modalities: string[];
  duration: string;
  price: number;
  image: string;
  audience: string[];
  topics: string[];
  benefits: string[];
  conditions: string;
  demo: true;
};

export type DemoUser = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  idType: string;
  idNumber: string;
  billingName: string;
  newsletter: boolean;
};

export type DemoGuide = {
  slug: string;
  name: string;
  image: string;
  purchasedAt: string;
  format: string;
};

export type DemoReservationStatus =
  | "Confirmada"
  | "Pendiente"
  | "Completada"
  | "Cancelada"
  | "Reagendada";

export type DemoReservation = {
  id: string;
  advisorySlug: string;
  name: string;
  date: string;
  time: string;
  modality: string;
  duration: string;
  price: number;
  status: DemoReservationStatus;
  canManage: boolean;
  meetingUrl?: string;
  location?: string;
};

export type DemoOrder = {
  id: string;
  date: string;
  status: "Pagado" | "Pendiente" | "Rechazado" | "Cancelado" | "Reembolsado";
  total: number;
  items: { name: string; detail: string; price: number }[];
};

export const demoUser: DemoUser = {
  firstName: "Cliente",
  lastName: "Demo",
  email: "demo@paobarzallo.com",
  phone: "+593 99 000 0000",
  idType: "Cédula",
  idNumber: "0000000000",
  billingName: "Cliente Demo",
  newsletter: true,
};

export const shopCategories: {
  id: "todos" | ProductCategory;
  label: string;
  status?: string;
}[] = [
  { id: "todos", label: "Todos" },
  { id: "guias", label: "Travel Guides" },
  { id: "infoproductos", label: "Infoproductos" },
  {
    id: "travel-essentials",
    label: "Travel Essentials",
    status: "Próximamente",
  },
  {
    id: "everyday-lifestyle",
    label: "Everyday Lifestyle",
    status: "Próximamente",
  },
];

export const products: Product[] = [
  {
    slug: "new-york-travel-guide",
    name: "New York Travel Guide",
    category: "guias",
    categoryLabel: "Travel Guides",
    description:
      "Rincones especiales, recomendaciones y experiencias para organizar tu viaje y disfrutar la ciudad a tu propio ritmo.",
    price: 24,
    priceLabel: "$24,00 USD",
    format: "PDF digital",
    image: "/pao/featured-newyork-guide.jpg",
    gallery: [
      "/pao/featured-newyork-guide.jpg",
      "/pao/shop-travel-guides.jpg",
      "/pao/journal-04-west-village.jpg",
    ],
    available: true,
    upcoming: false,
    badge: "Disponible",
    includes: [
      "Guía editorial de Nueva York en PDF.",
      "Rutas por SoHo, West Village y Uptown.",
      "Recomendaciones de cafés, tiendas y experiencias.",
    ],
    destinations: ["SoHo", "West Village", "Uptown"],
    audience: [
      "Viajeras que prefieren explorar a su propio ritmo.",
      "Personas que buscan recomendaciones cuidadas y reales.",
      "Quienes quieren una guía digital lista para llevar.",
    ],
    demo: true,
  },
  {
    slug: "travel-essentials",
    name: "Travel Essentials",
    category: "travel-essentials",
    categoryLabel: "Travel Essentials",
    description:
      "Bolsos y accesorios pensados para acompañarte en cada aventura.",
    price: null,
    priceLabel: "Precio por confirmar",
    format: "Próximamente",
    image: "/pao/shop-travel-essentials.jpg",
    available: false,
    upcoming: true,
    badge: "Próximamente",
    demo: true,
  },
  {
    slug: "everyday-lifestyle",
    name: "Everyday Lifestyle",
    category: "everyday-lifestyle",
    categoryLabel: "Everyday Lifestyle",
    description:
      "Pequeños esenciales para disfrutar el día a día y llevarte la marca contigo.",
    price: null,
    priceLabel: "Precio por confirmar",
    format: "Próximamente",
    image: "/pao/shop-everyday-lifestyle.jpg",
    available: false,
    upcoming: true,
    badge: "Próximamente",
    demo: true,
  },
];

export const advisories: Advisory[] = [
  {
    slug: "impulsa-tu-negocio",
    name: "Impulsa tu negocio",
    shortDescription:
      "Una sesión para ordenar ideas, encontrar tu siguiente paso y dar forma a una estrategia realista.",
    cardDescription: "Ordena ideas y traza una estrategia real.",
    description:
      "Un espacio de conversación y trabajo para revisar tu negocio, tus objetivos y las oportunidades que tienes delante. Partimos de tu contexto y construimos un siguiente paso claro.",
    modalities: ["Virtual"],
    duration: "60 min",
    price: 85,
    image: "/pao/advisory-laptop.jpg",
    audience: [
      "Emprendedoras que están comenzando.",
      "Negocios pequeños que necesitan ordenar su estrategia.",
      "Personas con una idea y ganas de convertirla en acción.",
    ],
    topics: [
      "Modelo de negocio y propuesta de valor.",
      "Marketing, contenido y visibilidad.",
      "Prioridades y próximos pasos.",
    ],
    benefits: [
      "Una mirada externa y cercana a tu proyecto.",
      "Ideas concretas para continuar con claridad.",
      "Un espacio para preguntar sin juicios.",
    ],
    conditions:
      "Precio demostrativo. La reserva queda sujeta a confirmación de disponibilidad y pago.",
    demo: true,
  },
  {
    slug: "estrategia-de-marca-personal",
    name: "Estrategia de marca personal",
    shortDescription:
      "Dale forma a tu historia, tu voz y la manera en que quieres presentarte al mundo.",
    cardDescription: "Potencia tu historia y tu presencia.",
    description:
      "Una asesoría para explorar tu marca personal desde la autenticidad: qué quieres comunicar, a quién y cómo hacerlo con coherencia.",
    modalities: ["Virtual"],
    duration: "45 min",
    price: 65,
    image: "/pao/about-newyork.jpg",
    audience: [
      "Profesionales que quieren comunicar su experiencia.",
      "Creadoras de contenido que buscan una dirección.",
      "Emprendedoras que están construyendo su presencia digital.",
    ],
    topics: [
      "Territorio y mensaje de marca.",
      "Contenido y canales.",
      "Una presencia digital coherente.",
    ],
    benefits: [
      "Una conversación personalizada.",
      "Claves para comunicar con más confianza.",
      "Recomendaciones aplicables a tu contexto.",
    ],
    conditions:
      "Precio demostrativo. No se garantizan resultados específicos.",
    demo: true,
  },
  {
    slug: "planifica-tu-proximo-viaje",
    name: "Planifica tu próximo viaje",
    shortDescription:
      "Una ayuda cercana para convertir una idea de viaje en un plan que se adapte a ti.",
    cardDescription: "Diseña un viaje a tu estilo.",
    description:
      "Revisamos juntas el destino, el tiempo disponible y lo que te gustaría vivir para construir una ruta con ritmo propio.",
    modalities: ["Virtual"],
    duration: "60 min",
    price: 55,
    image: "/pao/about-dunes.jpg",
    audience: [
      "Viajeras que no quieren un plan genérico.",
      "Personas que necesitan ordenar sus ideas de viaje.",
      "Quienes buscan recomendaciones para disfrutar el recorrido.",
    ],
    topics: [
      "Ruta y tiempos de viaje.",
      "Experiencias y lugares según tus intereses.",
      "Cómo prepararte con tranquilidad.",
    ],
    benefits: [
      "Un plan que parte de tus prioridades.",
      "Ideas para disfrutar más el proceso.",
      "Acompañamiento para tomar decisiones.",
    ],
    conditions:
      "Precio demostrativo. No incluye reservas de vuelos, alojamiento ni servicios turísticos.",
    demo: true,
  },
];

export const demoGuides: DemoGuide[] = [
  {
    slug: "new-york-travel-guide",
    name: "New York Travel Guide",
    image: "/pao/featured-newyork-guide.jpg",
    purchasedAt: "02 dic 2026",
    format: "PDF digital",
  },
];

export const demoReservations: DemoReservation[] = [
  {
    id: "RES-2026-018",
    advisorySlug: "impulsa-tu-negocio",
    name: "Impulsa tu negocio",
    date: "18 dic 2026",
    time: "10:00",
    modality: "Virtual",
    duration: "60 min",
    price: 85,
    status: "Confirmada",
    canManage: true,
    meetingUrl: "Enlace de videollamada disponible en la confirmación.",
  },
  {
    id: "RES-2026-021",
    advisorySlug: "planifica-tu-proximo-viaje",
    name: "Planifica tu próximo viaje",
    date: "22 dic 2026",
    time: "16:30",
    modality: "Presencial",
    duration: "60 min",
    price: 55,
    status: "Pendiente",
    canManage: false,
    location: "Ubicación demostrativa en Quito, Ecuador.",
  },
  {
    id: "RES-2026-016",
    advisorySlug: "estrategia-de-marca-personal",
    name: "Estrategia de marca personal",
    date: "20 dic 2026",
    time: "15:00",
    modality: "Virtual",
    duration: "45 min",
    price: 65,
    status: "Reagendada",
    canManage: true,
    meetingUrl: "Enlace de videollamada disponible en la confirmación.",
  },
  {
    id: "RES-2026-007",
    advisorySlug: "estrategia-de-marca-personal",
    name: "Estrategia de marca personal",
    date: "28 nov 2026",
    time: "11:00",
    modality: "Virtual",
    duration: "45 min",
    price: 65,
    status: "Completada",
    canManage: false,
  },
  {
    id: "RES-2026-003",
    advisorySlug: "planifica-tu-proximo-viaje",
    name: "Planifica tu próximo viaje",
    date: "10 nov 2026",
    time: "09:00",
    modality: "Virtual",
    duration: "60 min",
    price: 55,
    status: "Cancelada",
    canManage: false,
  },
];

export const demoOrders: DemoOrder[] = [
  {
    id: "PAO-2026-014",
    date: "02 dic 2026",
    status: "Pagado",
    total: 24,
    items: [
      {
        name: "New York Travel Guide",
        detail: "PDF digital",
        price: 24,
      },
    ],
  },
  {
    id: "PAO-2026-009",
    date: "28 nov 2026",
    status: "Pagado",
    total: 65,
    items: [
      {
        name: "Estrategia de marca personal",
        detail: "Asesoría virtual · 45 min",
        price: 65,
      },
    ],
  },
  {
    id: "PAO-2026-018",
    date: "05 dic 2026",
    status: "Pendiente",
    total: 85,
    items: [
      {
        name: "Impulsa tu negocio",
        detail: "Asesoría virtual · 60 min",
        price: 85,
      },
    ],
  },
  {
    id: "PAO-2026-004",
    date: "12 nov 2026",
    status: "Reembolsado",
    total: 55,
    items: [
      {
        name: "Planifica tu próximo viaje",
        detail: "Asesoría virtual · 60 min",
        price: 55,
      },
    ],
  },
  {
    id: "PAO-2026-002",
    date: "20 oct 2026",
    status: "Cancelado",
    total: 24,
    items: [
      {
        name: "New York Travel Guide",
        detail: "PDF digital",
        price: 24,
      },
    ],
  },
  {
    id: "PAO-2026-001",
    date: "04 oct 2026",
    status: "Rechazado",
    total: 65,
    items: [
      {
        name: "Estrategia de marca personal",
        detail: "Asesoría virtual · 45 min",
        price: 65,
      },
    ],
  },
];

export const advisoryFaqs = [
  {
    question: "¿Cómo sé qué asesoría elegir?",
    answer:
      "Cada servicio describe su enfoque y a quién está dirigido. Si tienes dudas, escríbenos y te ayudamos a identificar la opción más adecuada.",
  },
  {
    question: "¿Las sesiones son virtuales o presenciales?",
    answer:
      "Depende de la asesoría. En cada detalle verás las modalidades disponibles antes de reservar.",
  },
  {
    question: "¿Cómo confirmo mi reserva?",
    answer:
      "Selecciona modalidad, fecha y horario. La cita queda reservada temporalmente durante el checkout y se confirma una vez validado el pago.",
  },
  {
    question: "¿Puedo reagendar o cancelar?",
    answer:
      "Puedes solicitar cambios hasta 3 horas antes de la sesión, sujeto a disponibilidad y a las condiciones comerciales aplicables.",
  },
];

export const shopFaqs = [
  {
    question: "¿Cómo recibo mi guía digital?",
    answer:
      "Después de confirmar el pago, recibirás el archivo o enlace de descarga en el correo asociado a tu compra.",
  },
  {
    question: "¿Puedo comprar sin crear una cuenta?",
    answer:
      "Sí. Puedes comprar como invitada. Después de tu primera compra podrás activar una cuenta de forma segura desde el correo.",
  },
  {
    question: "¿Los productos físicos están disponibles?",
    answer:
      "La categoría de productos físicos se encuentra en preparación. Puedes conocer los avances en la tienda.",
  },
];

export function findProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function findAdvisory(slug: string) {
  return advisories.find((advisory) => advisory.slug === slug);
}

export function formatPrice(value: number) {
  return `$${value.toFixed(2)} USD`;
}
