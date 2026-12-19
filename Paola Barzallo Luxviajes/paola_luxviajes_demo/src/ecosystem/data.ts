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
  previewHeading?: string;
  demo: true;
};

export type AdvisoryCategory =
  | "asesorias-personalizadas"
  | "asesorias-de-visas";

export type Advisory = {
  id: string;
  slug: string;
  name: string;
  category: AdvisoryCategory;
  categoryLabel: string;
  destination?: string;
  shortDescription: string;
  cardDescription: string;
  description: string;
  modality?: string;
  modalities: string[];
  duration: string | null;
  price: number | null;
  currency: string;
  priceLabel?: string;
  cardMeta?: string;
  image: string;
  availability: "available" | "unavailable";
  active: boolean;
  order: number;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  audience: string[];
  topics: string[];
  benefits: string[];
  conditions: string;
  demo: true;
};

export const advisoryCategories: {
  id: AdvisoryCategory;
  label: string;
}[] = [
  { id: "asesorias-personalizadas", label: "Asesorías personalizadas" },
  { id: "asesorias-de-visas", label: "Asesorías de visas" },
];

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

export type ShopCategoryId = "todos" | "visas" | ProductCategory;

export const shopCategories: {
  id: ShopCategoryId;
  label: string;
  status?: string;
}[] = [
  { id: "todos", label: "Todos" },
  { id: "guias", label: "Travel Guides" },
  { id: "visas", label: "Visas" },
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
    previewHeading: "Un recorrido para volver a Nueva York con otros ojos.",
    demo: true,
  },
  {
    slug: "eurotrip-travel-guide",
    name: "Eurotrip Travel Guide",
    category: "guias",
    categoryLabel: "Travel Guides",
    description:
      "Descubre ciudades icónicas, rincones inolvidables y experiencias únicas para recorrer Europa a tu propio ritmo.",
    price: 24,
    priceLabel: "$24.00 USD",
    format: "PDF digital",
    image: "/pao/featured-eurotrip-guide.jpg",
    gallery: [
      "/pao/featured-eurotrip-guide.jpg",
      "/pao/eurotrip-guide-preview.jpg",
      "/pao/shop-guide-eurotrip.jpg",
    ],
    available: true,
    upcoming: false,
    badge: "Disponible",
    includes: [
      "Guía editorial de Europa en formato PDF.",
      "Rutas por ciudades icónicas y consejos para desplazarte entre destinos.",
      "Recomendaciones de gastronomía, cultura y experiencias.",
    ],
    destinations: ["París", "Roma", "Ámsterdam"],
    audience: [
      "Viajeras que quieren recorrer Europa a su propio ritmo.",
      "Personas que buscan rutas cuidadas y recomendaciones reales.",
      "Quienes prefieren una guía digital lista para llevar.",
    ],
    previewHeading: "Un viaje para descubrir Europa a tu propio ritmo.",
    demo: true,
  },
  {
    slug: "panama-travel-guide",
    name: "Panamá Travel Guide",
    category: "guias",
    categoryLabel: "Travel Guides",
    description:
      "Descubre la combinación perfecta entre historia, naturaleza, cultura y modernidad, explorando Panamá a tu propio ritmo.",
    price: 24,
    priceLabel: "$24.00 USD",
    format: "PDF digital",
    image: "/pao/featured-panama-guide.jpg",
    gallery: [
      "/pao/featured-panama-guide.jpg",
      "/pao/panama-guide-preview.jpg",
      "/pao/shop-guide-panama.jpg",
    ],
    available: true,
    upcoming: false,
    badge: "Disponible",
    includes: [
      "Guía editorial de Panamá en formato PDF.",
      "Rutas por el Casco Antiguo, el Canal de Panamá y rincones naturales.",
      "Recomendaciones de gastronomía, cultura y experiencias tropicales.",
    ],
    destinations: ["Casco Antiguo", "Canal de Panamá", "Bocas del Toro"],
    audience: [
      "Viajeras que quieren explorar Panamá a su propio ritmo.",
      "Personas interesadas en historia, naturaleza y cultura.",
      "Quienes prefieren una guía digital lista para llevar.",
    ],
    previewHeading:
      "Un viaje entre historia, naturaleza y el encanto del trópico.",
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
    id: "adv-impulsa-tu-negocio",
    slug: "impulsa-tu-negocio",
    name: "Impulsa tu negocio",
    category: "asesorias-personalizadas",
    categoryLabel: "Asesorías personalizadas",
    shortDescription:
      "Una sesión para ordenar ideas, encontrar tu siguiente paso y dar forma a una estrategia realista.",
    cardDescription: "Ordena ideas y traza una estrategia real.",
    description:
      "Un espacio de conversación y trabajo para revisar tu negocio, tus objetivos y las oportunidades que tienes delante. Partimos de tu contexto y construimos un siguiente paso claro.",
    modalities: ["Virtual"],
    duration: "60 min",
    price: 85,
    currency: "USD",
    image: "/pao/advisory-laptop.jpg",
    availability: "available",
    active: true,
    order: 1,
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
    id: "adv-estrategia-de-marca-personal",
    slug: "estrategia-de-marca-personal",
    name: "Estrategia de marca personal",
    category: "asesorias-personalizadas",
    categoryLabel: "Asesorías personalizadas",
    shortDescription:
      "Dale forma a tu historia, tu voz y la manera en que quieres presentarte al mundo.",
    cardDescription: "Potencia tu historia y tu presencia.",
    description:
      "Una asesoría para explorar tu marca personal desde la autenticidad: qué quieres comunicar, a quién y cómo hacerlo con coherencia.",
    modalities: ["Virtual"],
    duration: "45 min",
    price: 65,
    currency: "USD",
    image: "/pao/about-newyork.jpg",
    availability: "available",
    active: true,
    order: 2,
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
    id: "cat-asesorias-de-visas",
    slug: "visas",
    name: "Asesorías de visas",
    category: "asesorias-de-visas",
    categoryLabel: "Asesorías de visas",
    destination: "Estados Unidos · Schengen · Canadá · México",
    shortDescription: "Orientación personalizada para tu proceso de visa.",
    cardDescription: "Orientación personalizada para tu proceso de visa.",
    description:
      "Orientación personalizada para tu proceso de visa. Elige tu destino y agenda una sesión virtual con Paola.",
    modality: "Virtual",
    modalities: ["Virtual"],
    duration: null,
    price: null,
    currency: "USD",
    priceLabel: "Elige tu destino",
    cardMeta: "4 destinos",
    image: "/pao/advisory-visas.jpg",
    availability: "available",
    active: true,
    order: 3,
    ctaLabel: "Ver opciones",
    ctaHref: "/shop?categoria=visas",
    secondaryLabel: "Conoce más",
    secondaryHref: "/shop?categoria=visas",
    audience: [],
    topics: [],
    benefits: [],
    conditions: "La asesoría no garantiza la aprobación de la visa.",
    demo: true,
  },
];

export const archivedAdvisories: Advisory[] = [
  {
    id: "adv-planifica-tu-proximo-viaje",
    slug: "planifica-tu-proximo-viaje",
    name: "Planifica tu próximo viaje",
    category: "asesorias-personalizadas",
    categoryLabel: "Asesorías personalizadas",
    shortDescription:
      "Una ayuda cercana para convertir una idea de viaje en un plan que se adapte a ti.",
    cardDescription: "Diseña un viaje a tu estilo.",
    description:
      "Revisamos juntas el destino, el tiempo disponible y lo que te gustaría vivir para construir una ruta con ritmo propio.",
    modalities: ["Virtual"],
    duration: "60 min",
    price: 55,
    currency: "USD",
    image: "/pao/about-dunes.jpg",
    availability: "available",
    active: false,
    order: 99,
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

export const visaAdvisories: Advisory[] = [
  {
    id: "visa-estados-unidos",
    slug: "visa-estados-unidos",
    name: "Visa Estados Unidos",
    category: "asesorias-de-visas",
    categoryLabel: "Asesorías de visas",
    destination: "Estados Unidos",
    shortDescription: "Prepárate para tu proceso de solicitud.",
    cardDescription: "Prepárate para tu proceso de solicitud.",
    description: "Prepárate para tu proceso de solicitud.",
    modality: "Virtual",
    modalities: ["Virtual"],
    duration: null,
    price: null,
    currency: "USD",
    priceLabel: "Precio por confirmar",
    image: "/pao/visa-estados-unidos.jpg",
    availability: "available",
    active: true,
    order: 1,
    audience: [
      "Viajeras que están preparando su solicitud de visa.",
      "Personas que buscan orientación clara antes de iniciar el proceso.",
    ],
    topics: [
      "Requisitos y pasos del proceso.",
      "Preparación de tu solicitud.",
      "Dudas frecuentes antes de aplicar.",
    ],
    benefits: [
      "Orientación personalizada.",
      "Acompañamiento cercano.",
      "Claridad para tu siguiente paso.",
    ],
    conditions:
      "La asesoría no garantiza la aprobación de la visa. Precio y duración por confirmar.",
    demo: true,
  },
  {
    id: "visa-schengen",
    slug: "visa-schengen",
    name: "Visa Schengen",
    category: "asesorias-de-visas",
    categoryLabel: "Asesorías de visas",
    destination: "Schengen",
    shortDescription: "Organiza tu solicitud para viajar a Europa.",
    cardDescription: "Organiza tu solicitud para viajar a Europa.",
    description: "Organiza tu solicitud para viajar a Europa.",
    modality: "Virtual",
    modalities: ["Virtual"],
    duration: null,
    price: null,
    currency: "USD",
    priceLabel: "Precio por confirmar",
    image: "/pao/shop-guide-eurotrip.jpg",
    availability: "available",
    active: true,
    order: 2,
    audience: [
      "Viajeras que están preparando su solicitud de visa Schengen.",
      "Personas que buscan orientación clara antes de iniciar el proceso.",
    ],
    topics: [
      "Requisitos y pasos del proceso.",
      "Preparación de tu solicitud.",
      "Dudas frecuentes antes de aplicar.",
    ],
    benefits: [
      "Orientación personalizada.",
      "Acompañamiento cercano.",
      "Claridad para tu siguiente paso.",
    ],
    conditions:
      "La asesoría no garantiza la aprobación de la visa. Precio y duración por confirmar.",
    demo: true,
  },
  {
    id: "visa-canada",
    slug: "visa-canada",
    name: "Visa Canadá",
    category: "asesorias-de-visas",
    categoryLabel: "Asesorías de visas",
    destination: "Canadá",
    shortDescription: "Orientación para preparar tu solicitud.",
    cardDescription: "Orientación para preparar tu solicitud.",
    description: "Orientación para preparar tu solicitud.",
    modality: "Virtual",
    modalities: ["Virtual"],
    duration: null,
    price: null,
    currency: "USD",
    priceLabel: "Precio por confirmar",
    image: "/pao/visa-canada.jpg",
    availability: "available",
    active: true,
    order: 3,
    audience: [
      "Viajeras que están preparando su solicitud de visa para Canadá.",
      "Personas que buscan orientación clara antes de iniciar el proceso.",
    ],
    topics: [
      "Requisitos y pasos del proceso.",
      "Preparación de tu solicitud.",
      "Dudas frecuentes antes de aplicar.",
    ],
    benefits: [
      "Orientación personalizada.",
      "Acompañamiento cercano.",
      "Claridad para tu siguiente paso.",
    ],
    conditions:
      "La asesoría no garantiza la aprobación de la visa. Precio y duración por confirmar.",
    demo: true,
  },
  {
    id: "visa-mexico",
    slug: "visa-mexico",
    name: "Visa México",
    category: "asesorias-de-visas",
    categoryLabel: "Asesorías de visas",
    destination: "México",
    shortDescription: "Conoce los pasos para tu proceso de visa.",
    cardDescription: "Conoce los pasos para tu proceso de visa.",
    description: "Conoce los pasos para tu proceso de visa.",
    modality: "Virtual",
    modalities: ["Virtual"],
    duration: null,
    price: null,
    currency: "USD",
    priceLabel: "Precio por confirmar",
    image: "/pao/visa-mexico.jpg",
    availability: "available",
    active: true,
    order: 4,
    audience: [
      "Viajeras que están preparando su solicitud de visa para México.",
      "Personas que buscan orientación clara antes de iniciar el proceso.",
    ],
    topics: [
      "Requisitos y pasos del proceso.",
      "Preparación de tu solicitud.",
      "Dudas frecuentes antes de aplicar.",
    ],
    benefits: [
      "Orientación personalizada.",
      "Acompañamiento cercano.",
      "Claridad para tu siguiente paso.",
    ],
    conditions:
      "La asesoría no garantiza la aprobación de la visa. Precio y duración por confirmar.",
    demo: true,
  },
];

export const allAdvisories: Advisory[] = [
  ...advisories,
  ...archivedAdvisories,
  ...visaAdvisories,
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
  return allAdvisories.find((advisory) => advisory.slug === slug);
}

export function formatPrice(value: number, currency = "USD") {
  return `$${value.toFixed(2)} ${currency}`;
}
