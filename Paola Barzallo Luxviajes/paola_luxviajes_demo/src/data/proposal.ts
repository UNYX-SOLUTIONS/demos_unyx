export type IconKey =
  | "globe"
  | "store"
  | "users"
  | "calendar"
  | "layout"
  | "sync"
  | "mail"
  | "card"
  | "rocket";

export interface PricingItem {
  concept: string;
  short: string;
  icon: IconKey;
  value: number;
  image: string;
  summary: string;
  features: string[];
}

export interface FlowStep {
  title: string;
  detail: string;
}

export interface Integration {
  name: string;
  icon: IconKey;
  objective: string;
  dependency: string;
  included: string;
  excluded: string;
  accent: "blue" | "teal" | "amber" | "clay";
}

export interface Week {
  week: number;
  title: string;
  detail: string;
}

export interface ConditionGroup {
  id: string;
  title: string;
  summary: string;
  body: string[];
}

export const proposal = {
  project: {
    name: "Paola by Luxviajes",
    nameProvisional: true,
    client: "Paola Barzallo",
    provider: "UNYX SOLUTIONS S.A.S.",
    objective:
      "Consolidar tu marca, vender guías digitales y monetizar asesorías con una plataforma propia.",
    operation: "Operación independiente de Luxviajes",
    currency: "USD",
    date: "2 de diciembre de 2026",
  },

  nav: [
    { href: "#vision", label: "Visión" },
    { href: "#experiencia", label: "Experiencia" },
    { href: "#modulos", label: "Módulos" },
    { href: "#flujos", label: "Flujos" },
    { href: "#condiciones", label: "Condiciones" },
    { href: "#inversion", label: "Inversión" },
  ],

  vision: {
    title: "Mucho más que una página web",
    subtitle:
      "Tu marca, tus productos digitales y tu agenda en un solo lugar, con autonomía total.",
    items: [
      {
        title: "Marca personal",
        detail: "Un espacio propio para tu trayectoria, servicios y contenido.",
      },
      {
        title: "Tienda digital",
        detail: "Guías en PDF con fichas, carrito y pago verificado.",
      },
      {
        title: "Agenda inteligente",
        detail: "Asesorías con disponibilidad sincronizada y confirmación automática.",
      },
      {
        title: "Autonomía administrativa",
        detail: "Un CMS para publicar, vender y gestionar sin depender de UNYX.",
      },
    ],
  },

  pricingItems: [
    {
      concept: "Diseño y desarrollo de página web de marca personal",
      short: "Página de marca personal",
      icon: "globe",
      value: 150,
      image: "/paola/retrato.jpg",
      summary: "Diseño editorial, adaptable y con SEO básico para tu marca.",
      features: [
        "Diseño a medida con tus referencias",
        "Adaptable a computadora, tablet y móvil",
        "Secciones de marca, servicios y productos",
      ],
    },
    {
      concept: "Tienda de infoproductos digitales",
      short: "Tienda de infoproductos",
      icon: "store",
      value: 62.5,
      image: "/paola/miami.jpg",
      summary: "Catálogo de guías en PDF con carrito y pago electrónico.",
      features: [
        "Fichas con imagen, descripción y precio",
        "Carrito y pago electrónico",
        "Entrega por enlace seguro",
      ],
    },
    {
      concept: "Registro y portal de clientes",
      short: "Portal de clientes",
      icon: "users",
      value: 37.5,
      image: "/paola/orlando.jpg",
      summary: "Cuenta para consultar compras, asesorías y estados.",
      features: [
        "Compra sin registro previo",
        "Cuenta y recuperación de acceso",
        "Historial de compras y asesorías",
      ],
    },
    {
      concept: "Sistema de asesorías y agendamiento",
      short: "Asesorías y agendamiento",
      icon: "calendar",
      value: 93.75,
      image: "/paola/capadocia.jpg",
      summary: "Servicios, disponibilidad y reservas sin solapamientos.",
      features: [
        "Tipo, precio, duración y modalidad",
        "Horarios y excepciones por fecha",
        "Una reserva por franja",
      ],
    },
    {
      concept: "Panel administrativo CMS",
      short: "Panel administrativo",
      icon: "layout",
      value: 62.5,
      image: "/paola/miami-lv.jpg",
      summary: "Dashboard y gestión de contenidos, productos y agenda.",
      features: [
        "Resumen de ventas y reservas",
        "Gestión de contenidos y productos",
        "Horarios y fechas bloqueadas",
      ],
    },
    {
      concept: "Google Calendar y Google Meet",
      short: "Calendar y Meet",
      icon: "sync",
      value: 37.5,
      image: "/paola/orlando.jpg",
      summary: "Agenda sincronizada y enlaces de videoconferencia.",
      features: [
        "Registro automático de asesorías",
        "Bloqueo de horarios ocupados",
        "Enlaces de Google Meet",
      ],
    },
    {
      concept: "Correos electrónicos y recordatorios",
      short: "Correos y recordatorios",
      icon: "mail",
      value: 31.25,
      image: "/paola/miami.jpg",
      summary: "Correos transaccionales para compras y asesorías.",
      features: [
        "Cuenta, compra y descarga",
        "Confirmación a cliente y a Paola",
        "Recordatorio 15 minutos antes",
      ],
    },
    {
      concept: "Integración Datafast",
      short: "Integración Datafast",
      icon: "card",
      value: 62.5,
      image: "/paola/miami-lv.jpg",
      summary: "Pagos con tarjeta y verificación desde el servidor.",
      features: [
        "Credenciales de prueba y producción",
        "Verificación de transacciones",
        "Activación tras validar el pago",
      ],
    },
    {
      concept: "Despliegue, configuración y capacitación",
      short: "Despliegue y capacitación",
      icon: "rocket",
      value: 25,
      image: "/paola/capadocia.jpg",
      summary: "Puesta en producción, configuración y capacitación del CMS.",
      features: [
        "Verificación del hosting",
        "Despliegue y configuración",
        "Capacitación y documentación",
      ],
    },
  ] satisfies PricingItem[],

  flows: {
    purchase: {
      title: "Compra de un infoproducto",
      subtitle:
        "Del catálogo a la descarga, con la entrega activada únicamente después de validar el pago.",
      steps: [
        { title: "Catálogo", detail: "Explora las guías sin registro previo." },
        { title: "Carrito", detail: "Selecciona el producto y revisa el detalle." },
        { title: "Datos y cuenta", detail: "Crea la cuenta durante la primera compra." },
        { title: "Pago Datafast", detail: "Pago con tarjeta en el entorno del proveedor." },
        { title: "Validación", detail: "El servidor verifica la transacción." },
        { title: "Correo seguro", detail: "Enlace de descarga con vigencia y límite." },
        { title: "Historial", detail: "La compra queda registrada en el portal." },
      ] satisfies FlowStep[],
    },
    booking: {
      title: "Reserva de una asesoría",
      subtitle:
        "Una franja disponible, un pago verificado y una agenda que se actualiza sola.",
      steps: [
        { title: "Servicio", detail: "Elige tipo de asesoría y modalidad." },
        { title: "Disponibilidad", detail: "Consulta horarios semanales y Google Calendar." },
        { title: "Bloqueo temporal", detail: "La franja se reserva mientras pagas." },
        { title: "Pago Datafast", detail: "Pago con tarjeta y verificación del servidor." },
        { title: "Confirmación", detail: "Solo se confirma con el pago validado." },
        { title: "Calendar y Meet", detail: "Evento y enlace para asesorías virtuales." },
        { title: "Correos", detail: "Confirmación a cliente y a Paola." },
        { title: "Recordatorio", detail: "Aviso 15 minutos antes de la asesoría." },
      ] satisfies FlowStep[],
    },
  },

  integrations: [
    {
      name: "Datafast",
      icon: "card",
      objective: "Cobros con tarjeta y verificación de la transacción desde el servidor.",
      dependency: "Cuenta comercial independiente de Luxviajes y credenciales de prueba y producción.",
      included: "Integración técnica, configuración y registro de estados de pago.",
      excluded:
        "Afiliación, habilitación, certificación y comisiones del proveedor, asumidas por la cliente.",
      accent: "blue",
    },
    {
      name: "Google Calendar",
      icon: "calendar",
      objective: "Registrar asesorías y bloquear horarios ocupados por otras actividades.",
      dependency: "Cuenta Google, permisos y autorización de la API.",
      included: "Sincronización de eventos y consulta de disponibilidad.",
      excluded: "Cambios en la cuenta o políticas externas de Google.",
      accent: "teal",
    },
    {
      name: "Google Meet",
      icon: "sync",
      objective: "Generar enlaces de videoconferencia para asesorías virtuales.",
      dependency: "Capacidades y permisos de la cuenta Google de Paola.",
      included: "Creación automática del enlace al confirmar la asesoría.",
      excluded: "Grabaciones, planes de Google Workspace o servicios no descritos.",
      accent: "amber",
    },
    {
      name: "Correo transaccional",
      icon: "mail",
      objective: "Enviar compras, confirmaciones, cambios y recordatorios.",
      dependency: "Servicio compatible y configuración de dominio.",
      included: "Plantillas y automatizaciones de los eventos acordados.",
      excluded: "Tarifas externas del proveedor de correo.",
      accent: "clay",
    },
  ] satisfies Integration[],

  timeline: [
    {
      week: 1,
      title: "Levantamiento y diseño",
      detail: "Levantamiento final, revisión de infraestructura, diseño y prototipo.",
    },
    {
      week: 2,
      title: "Base de la plataforma",
      detail: "Landing page, catálogo, registro y estructura de backend.",
    },
    {
      week: 3,
      title: "Gestión y reservas",
      detail: "CMS, portal de clientes y sistema de reservas.",
    },
    {
      week: 4,
      title: "Integraciones",
      detail: "Datafast, Google Calendar, Meet y correos.",
    },
    {
      week: 5,
      title: "Entrega",
      detail: "Pruebas integrales, ajustes, despliegue, entrega y capacitación.",
    },
  ] satisfies Week[],

  pricing: {
    listSubtotal: 562.5,
    discountRate: 0.2,
    discount: 112.5,
    subtotal: 450,
    ivaRate: 0.15,
    iva: 67.5,
    total: 517.5,
    installments: [
      { milestone: "Anticipo e inicio", percentage: 50, withoutIva: 225, withIva: 258.75 },
      { milestone: "Presentación funcional", percentage: 30, withoutIva: 135, withIva: 155.25 },
      { milestone: "Entrega y producción", percentage: 20, withoutIva: 90, withIva: 103.5 },
    ],
  },

  maintenance: {
    listMonthlyWithoutIva: 18.75,
    discountRate: 0.2,
    discount: 3.75,
    monthlyWithoutIva: 15,
    iva: 2.25,
    monthlyWithIva: 17.25,
    includes: [
      "Soporte remoto y actualizaciones de seguridad",
      "Revisión de respaldos y corrección de incidencias del alcance original",
      "Revisión de integraciones con Datafast, Google Calendar y Meet",
      "Verificación de automatizaciones de correo",
      "Asistencia en el uso del CMS",
    ],
    notes: [
      "Incluye una hora mensual no acumulable de asistencia solicitada por la cliente.",
      "Las condiciones definitivas se acordarán antes de contratarlo.",
      "No incluye nuevas funcionalidades, rediseños, carga de contenidos, infraestructura, servicios externos ni comisiones.",
      "Es opcional y no condiciona la propiedad o el uso del software.",
    ],
  },

  future: [
    {
      title: "Productos físicos y merchandising",
      detail: "Inventario, variantes y logística de envíos.",
    },
    {
      title: "Email marketing",
      detail: "Newsletters, segmentación, campañas y automatizaciones comerciales.",
    },
    {
      title: "Kommo CRM",
      detail: "Integración con el CRM, no incluida en esta etapa.",
    },
    {
      title: "Facturación electrónica",
      detail: "Pendiente de definición.",
    },
    {
      title: "Cursos y bibliotecas avanzadas",
      detail: "Videos de pago y bibliotecas avanzadas de contenido.",
    },
    {
      title: "WhatsApp y otras integraciones",
      detail: "Funcionalidades no descritas en el alcance contratado.",
    },
  ],

  conditions: {
    deliverables: [
      "Plataforma web funcional y desplegada en la infraestructura de la cliente.",
      "CMS y portal de clientes operativos.",
      "Integraciones y automatizaciones incluidas, habilitadas según la disponibilidad de credenciales externas.",
      "Código fuente y documentación básica de instalación y operación.",
      "Capacitación inicial para el uso del CMS.",
      "Garantía técnica de 30 días desde la entrega.",
    ],
    groups: [
      {
        id: "propiedad",
        title: "Propiedad y licenciamiento",
        summary: "La plataforma es de Paola, sin licencia mensual obligatoria de UNYX.",
        body: [
          "La plataforma desarrollada será propiedad de Paola Barzallo.",
          "No existe licenciamiento mensual obligatorio de UNYX.",
          "La entrega comprende el código fuente, instrucciones básicas de despliegue y accesos, respetando las licencias de componentes de terceros.",
        ],
      },
      {
        id: "garantia",
        title: "Garantía y soporte",
        summary: "30 días para corregir defectos atribuibles al desarrollo dentro del alcance.",
        body: [
          "La garantía técnica es de 30 días desde la entrega.",
          "Cubre defectos atribuibles al desarrollo dentro del alcance aprobado.",
          "No cubre nuevas funcionalidades, cambios de alcance ni problemas originados por terceros o modificaciones ajenas a UNYX.",
          "El mantenimiento mensual es independiente de la garantía y es opcional.",
        ],
      },
      {
        id: "descargas",
        title: "Descargas y contenido digital",
        summary: "Se propone un máximo de tres descargas y siete días de vigencia.",
        body: [
          "Los documentos se almacenan de forma privada con control de acceso a los enlaces.",
          "Se propone inicialmente un máximo de tres descargas por compra y siete días de vigencia, sujeto a aprobación de Paola.",
          "El límite no impide que un comprador comparta un PDF ya descargado.",
        ],
      },
      {
        id: "reagendamiento",
        title: "Cancelación y reagendamiento",
        summary: "Hasta tres horas antes del inicio, sin devolución automática.",
        body: [
          "Si el cliente cancela una asesoría pagada con al menos tres horas de anticipación, podrá seleccionar otro horario disponible para el mismo servicio sin pagar nuevamente.",
          "El pago permanece asociado a la asesoría contratada.",
          "No se contempla devolución automática.",
          "Las excepciones, inasistencias y devoluciones deberán ser aprobadas por Paola y ajustarse a la normativa aplicable.",
        ],
      },
      {
        id: "dependencias",
        title: "Dependencias externas",
        summary: "Hosting, Datafast, Google y correo deben estar disponibles y aprobados.",
        body: [
          "El hosting debe soportar Node.js, base de datos, almacenamiento privado, HTTPS y tareas programadas.",
          "La afiliación y habilitación de Datafast son independientes de Luxviajes y deben vincularse a la cuenta designada por Paola.",
          "Google Calendar y Meet dependen de la cuenta, permisos y capacidades disponibles.",
          "Se requiere un servicio de correo transaccional y una configuración de dominio compatibles.",
          "Los tiempos de aprobación de la cliente y de proveedores externos pueden extender la puesta en producción.",
        ],
      },
      {
        id: "pendientes",
        title: "Definiciones pendientes antes del inicio",
        summary: "Puntos sujetos a aprobación y confirmación antes de comenzar.",
        body: [
          "Confirmar compatibilidad del hosting y accesos al dominio.",
          "Confirmar requisitos y costos externos de Datafast y permisos de Google.",
          "Seleccionar el servicio de correo transaccional.",
          "Aprobar límites de descarga, políticas de reagendamiento y condiciones comerciales.",
          "Definir la cantidad de infoproductos y asesorías que UNYX cargará inicialmente (referencia propuesta: hasta cinco de cada tipo).",
          "Confirmar las condiciones definitivas del mantenimiento y la necesidad futura de facturación electrónica.",
        ],
      },
    ] satisfies ConditionGroup[],
  },

  responsibilities: [
    { unyx: "Diseño, desarrollo y pruebas", paola: "Colores, referencias visuales y logotipo, si dispone de él" },
    { unyx: "Textos iniciales del prototipo", paola: "Fotografías, videos y aprobación de textos" },
    { unyx: "Integraciones y configuración", paola: "PDFs, precios, descripción de productos y asesorías" },
    { unyx: "Despliegue y capacitación", paola: "Hosting, dominio y accesos correspondientes" },
    { unyx: "Entrega de código y garantía", paola: "Cuenta comercial Datafast independiente y credenciales" },
    { unyx: "Configuración de agenda y notificaciones", paola: "Cuenta Google, permisos y servicio de correo" },
  ],

  summary: [
    { indicator: "Plazo estimado", value: "25 días laborables" },
    { indicator: "Garantía", value: "30 días" },
    { indicator: "Propiedad", value: "Paola Barzallo" },
    { indicator: "Licenciamiento obligatorio", value: "No aplica" },
    { indicator: "Mantenimiento", value: "Opcional" },
    { indicator: "Moneda", value: "USD con IVA del 15%" },
  ],
} as const;

export type Proposal = typeof proposal;
