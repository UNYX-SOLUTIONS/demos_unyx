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
      "Consolidar la marca personal, vender guías digitales y monetizar asesorías con una plataforma propia y autónoma.",
    operation: "Operación independiente de Luxviajes",
    currency: "USD",
    date: "2 de diciembre de 2026",
  },

  nav: [
    { href: "#vision", label: "Visión" },
    { href: "#experiencia", label: "Experiencia" },
    { href: "#modulos", label: "Módulos" },
    { href: "#flujos", label: "Flujos" },
    { href: "#inversion", label: "Inversión" },
    { href: "#condiciones", label: "Condiciones" },
  ],

  vision: {
    title: "Mucho más que una página web",
    subtitle:
      "Una plataforma que reúne tu marca, tus productos digitales y tu agenda en un solo lugar, con autonomía para administrarla.",
    items: [
      {
        title: "Marca personal",
        detail:
          "Un espacio propio para presentar tu trayectoria, servicios y contenido con una identidad editorial cuidada.",
      },
      {
        title: "Tienda digital",
        detail:
          "Catálogo de infoproductos en PDF con fichas, carrito y pago electrónico verificado.",
      },
      {
        title: "Agenda inteligente",
        detail:
          "Asesorías virtuales y presenciales con disponibilidad sincronizada y confirmación automática.",
      },
      {
        title: "Autonomía administrativa",
        detail:
          "Un CMS para publicar productos, gestionar ventas, clientes, servicios y horarios sin depender de UNYX.",
      },
    ],
  },

  pricingItems: [
    {
      concept: "Diseño y desarrollo de página web de marca personal",
      short: "Página de marca personal",
      icon: "globe",
      value: 120,
      summary:
        "Diseño personalizado, adaptable y con SEO básico para presentar tu marca, trayectoria y servicios.",
      features: [
        "Diseño personalizado con tus referencias y colores",
        "Interfaz adaptable a computadora, tablet y móvil",
        "Secciones de presentación, servicios, asesorías y productos",
        "Textos iniciales del prototipo sujetos a tu aprobación",
        "Configuración SEO básica",
      ],
    },
    {
      concept: "Tienda de infoproductos digitales",
      short: "Tienda de infoproductos",
      icon: "store",
      value: 50,
      summary:
        "Catálogo de guías en PDF con carrito, pago electrónico y entrega por enlace seguro.",
      features: [
        "Fichas con imagen, descripción y precio",
        "Carrito y proceso de pago electrónico",
        "Confirmación automática tras verificar el pago",
        "Entrega al correo con enlace seguro de descarga",
        "Control de vigencia y número de descargas",
      ],
    },
    {
      concept: "Registro y portal de clientes",
      short: "Portal de clientes",
      icon: "users",
      value: 30,
      summary:
        "Cuenta simplificada para consultar compras, asesorías y estados desde un solo lugar.",
      features: [
        "Navegación del catálogo sin registro previo",
        "Creación de cuenta durante la primera compra",
        "Verificación de correo y recuperación de acceso",
        "Historial de compras y asesorías contratadas",
        "Consulta de próximas asesorías y realizadas",
      ],
    },
    {
      concept: "Sistema de asesorías y agendamiento",
      short: "Asesorías y agendamiento",
      icon: "calendar",
      value: 75,
      summary:
        "Configuración de servicios, disponibilidad y reservas sin solapamientos.",
      features: [
        "Tipo de asesoría, precio, duración y modalidad",
        "Horarios recurrentes y excepciones por fecha",
        "Una reserva por franja, sin solapamientos",
        "Bloqueo temporal de la franja durante el pago",
        "Cancelación y reagendamiento hasta 3 horas antes",
      ],
    },
    {
      concept: "Panel administrativo CMS",
      short: "Panel administrativo",
      icon: "layout",
      value: 50,
      summary:
        "Dashboard y gestión completa de contenidos, productos, servicios, clientes y agenda.",
      features: [
        "Resumen de ventas y reservas",
        "Gestión de contenidos principales",
        "Publicación de infoproductos, PDFs y precios",
        "Configuración de horarios y fechas bloqueadas",
        "Acceso administrativo protegido",
      ],
    },
    {
      concept: "Google Calendar y Google Meet",
      short: "Calendar y Meet",
      icon: "sync",
      value: 30,
      summary:
        "Sincronización de agenda y generación de enlaces de videoconferencia para asesorías virtuales.",
      features: [
        "Registro automático de asesorías confirmadas",
        "Bloqueo de horarios ocupados en tu calendario",
        "Generación de enlaces de Google Meet",
        "Ubicación e instrucciones para asesorías presenciales",
        "Actualización o cancelación de eventos",
      ],
    },
    {
      concept: "Correos electrónicos y recordatorios",
      short: "Correos y recordatorios",
      icon: "mail",
      value: 25,
      summary:
        "Comunicaciones transaccionales para compras, confirmaciones, cambios y recordatorios.",
      features: [
        "Creación de cuenta y recuperación de acceso",
        "Compra y enlace de descarga",
        "Confirmación de asesoría a cliente y a Paola",
        "Enlace Meet o información presencial",
        "Recordatorio 15 minutos antes de la asesoría",
      ],
    },
    {
      concept: "Integración Datafast",
      short: "Integración Datafast",
      icon: "card",
      value: 50,
      summary:
        "Integración técnica de pagos con tarjeta y verificación de transacciones desde el servidor.",
      features: [
        "Configuración de credenciales de prueba y producción",
        "Verificación de transacciones desde el servidor",
        "Registro de estados de pago",
        "Activación de entrega o reserva tras validar el pago",
        "Sin almacenamiento de datos completos de tarjeta",
      ],
    },
    {
      concept: "Despliegue, configuración y capacitación",
      short: "Despliegue y capacitación",
      icon: "rocket",
      value: 20,
      summary:
        "Puesta en producción, configuración final y capacitación inicial para el uso del CMS.",
      features: [
        "Verificación de compatibilidad del hosting",
        "Despliegue y configuración de la plataforma",
        "Capacitación inicial del CMS",
        "Documentación básica de instalación y operación",
        "Entrega de código fuente y accesos",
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
    { indicator: "Implementación", value: "$450,00 + IVA" },
    { indicator: "Total implementación", value: "$517,50" },
    { indicator: "Mantenimiento opcional", value: "$15,00 + IVA mensuales" },
    { indicator: "Total mantenimiento mensual", value: "$17,25" },
    { indicator: "Plazo estimado", value: "25 días laborables" },
    { indicator: "Garantía", value: "30 días" },
    { indicator: "Propiedad", value: "Paola Barzallo" },
    { indicator: "Licenciamiento obligatorio", value: "No aplica" },
  ],
} as const;

export type Proposal = typeof proposal;
