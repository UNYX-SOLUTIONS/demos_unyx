import {
  BadgeCheck,
  BookOpenCheck,
  Bot,
  CalendarDays,
  Check,
  FileText,
  Handshake,
  Hotel,
  Image,
  LayoutTemplate,
  MapPinned,
  Plane,
  ShieldCheck,
  Sparkles,
  Store,
  Ticket,
  UsersRound,
} from "lucide-react";

import { AppFrame } from "@/components/demos/DemoFrame";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { IconBubble } from "@/components/ui/IconBubble";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { QUOTE_SERVICES, QUOTE_TEMPLATES, QUOTE_TOTAL } from "@/data/quote";
import { TRIP } from "@/data/demo";
import { formatUsd } from "@/utils/format";

const CATEGORIES = [
  { label: "Hoteles", icon: Hotel },
  { label: "Vuelos", icon: Plane },
  { label: "Tours", icon: MapPinned },
  { label: "Traslados", icon: Ticket },
  { label: "Seguros", icon: ShieldCheck },
  { label: "Tarifas", icon: BadgeCheck },
  { label: "Itinerarios", icon: CalendarDays },
  { label: "Imágenes", icon: Image },
  { label: "Plantillas", icon: LayoutTemplate },
];

const OTHER_MODULES = [
  {
    title: "Viajes y reservas",
    text: "Bookings y Trips conectados a la operación.",
    icon: CalendarDays,
    phase: "Operación",
  },
  {
    title: "Gestión de visas",
    text: "Trámites, citas y requisitos.",
    icon: BadgeCheck,
    phase: "Operación",
  },
  {
    title: "Proveedores",
    text: "Partners, condiciones y relaciones.",
    icon: Handshake,
    phase: "Operación",
  },
  {
    title: "Catálogo web",
    text: "Oferta publicada en la web de Luxviajes.",
    icon: Store,
    phase: "Operación",
  },
  {
    title: "Inteligencia artificial",
    text: "Asistencia para el equipo.",
    icon: Bot,
    phase: "Evolución avanzada",
  },
  {
    title: "Reportes",
    text: "Insights gerenciales y seguimiento.",
    icon: FileText,
    phase: "Evolución avanzada",
  },
  {
    title: "Fidelización",
    text: "Loyalty y oportunidades de recompra.",
    icon: UsersRound,
    phase: "Evolución avanzada",
  },
];

export function QuotesShowcase() {
  return (
    <section id="cotizaciones" className="bg-white py-16 sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="10 · Cotizaciones y biblioteca"
            title="Cotizar más rápido, sin empezar desde cero."
            description="Una biblioteca de servicios y tarifas reutilizables, un editor visual de propuestas y un resultado comercial listo para el viajero. Así se imagina la evolución de la gestión comercial."
          >
            <div className="mt-4 flex flex-wrap gap-1.5">
              <Badge tone="warning">Evolución posterior</Badge>
              <Badge tone="neutral">Vista conceptual</Badge>
            </div>
          </SectionHeading>
        </Reveal>

        <div className="mt-8 grid gap-3 lg:grid-cols-[.8fr_1.05fr_1.05fr]">
          <Reveal>
            <div className="flex h-full flex-col rounded-2xl border border-line bg-mist p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <IconBubble icon={BookOpenCheck} tone="blue" size="sm" />
                  <p className="text-xs font-semibold text-brand">Biblioteca de servicios</p>
                </div>
                <Badge tone="neutral">Reutilizable</Badge>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-1.5">
                {CATEGORIES.map((category) => {
                  const Icon = category.icon;
                  return (
                    <span
                      key={category.label}
                      className="flex items-center gap-1.5 rounded-lg border border-line bg-white px-2 py-1.5 text-[9px] text-muted"
                    >
                      <Icon className="h-3 w-3 shrink-0 text-primary" aria-hidden="true" />
                      {category.label}
                    </span>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl border border-line bg-white p-3">
                <p className="text-[9px] font-semibold text-brand">Tarifas reutilizables</p>
                <div className="mt-2 space-y-1">
                  {[
                    ["Hotel 7 noches", "Hotel demo · 15/02/2027 · Daniela R."],
                    ["Vuelos GYE–CUN", "Tarifa aérea demo · 15/02/2027"],
                    ["Traslados privados", "Operador demo · 15/02/2027"],
                  ].map(([name, source]) => (
                    <div key={name} className="rounded-lg bg-mist p-2">
                      <p className="text-[8px] font-semibold text-brand">{name}</p>
                      <p className="mt-0.5 text-[7px] leading-relaxed text-muted-2">{source}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-line bg-white p-3">
                <p className="text-[9px] font-semibold text-brand">Plantillas</p>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {QUOTE_TEMPLATES.map((template) => (
                    <span
                      key={template.id}
                      className="rounded border border-line bg-mist px-1.5 py-0.5 text-[8px] text-muted"
                    >
                      {template.name}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-auto pt-3 text-[8px] leading-relaxed text-muted-2">
                Una base común para cotizar con tarifas vigentes, fuentes y responsables.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <AppFrame
              title="UNYX TRAVEL · Quotes"
              badge={<Badge tone="primary">Editor conceptual</Badge>}
              className="h-full"
            >
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-line pb-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                    Propuesta para María González
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-brand">
                    Cancún · {TRIP.nights} noches
                  </p>
                  <p className="mt-0.5 text-[9px] text-muted">
                    2 pasajeros · 20–27 feb 2027 · {TRIP.operation}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[8px] uppercase tracking-wide text-muted-2">Total</p>
                  <p className="mt-0.5 font-mono text-base font-semibold text-brand">
                    {formatUsd(QUOTE_TOTAL)}
                  </p>
                </div>
              </div>

              <div className="mt-3 space-y-1.5">
                {QUOTE_SERVICES.map((service) => {
                  const Icon = service.icon;
                  return (
                    <div
                      key={service.id}
                      className="flex items-center gap-2.5 rounded-lg border border-line bg-mist px-2.5 py-2"
                    >
                      <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-primary text-white">
                        <Check className="h-2.5 w-2.5" aria-hidden="true" />
                      </span>
                      <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[10px] font-semibold text-brand">
                          {service.name}
                        </span>
                        <span className="block truncate text-[8px] text-muted">
                          {service.description}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-[10px] font-semibold text-brand">
                        {formatUsd(service.price)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between rounded-lg border border-line bg-mist p-2.5">
                <p className="text-[9px] text-muted">5 servicios incluidos</p>
                <p className="font-mono text-sm font-semibold text-brand">{formatUsd(QUOTE_TOTAL)}</p>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-blue-100 bg-primary-soft/60 p-2.5">
                <p className="text-[9px] leading-relaxed text-blue-900">
                  Vista del editor con servicios, itinerario y precio. Los controles son
                  ilustrativos.
                </p>
                <Badge tone="primary">Vista previa</Badge>
              </div>

              <div className="mt-2 flex gap-1.5" aria-hidden="true">
                <span className="rounded-md bg-primary px-2.5 py-1.5 text-[8px] font-semibold text-white">
                  Publicar propuesta
                </span>
                <span className="rounded-md border border-line bg-white px-2.5 py-1.5 text-[8px] font-semibold text-muted">
                  Generar PDF
                </span>
              </div>
              <p className="mt-2 text-[8px] text-muted-2">
                No se implementa un editor ni un generador de documentos funcional.
              </p>
            </AppFrame>
          </Reveal>

          <Reveal delay={160}>
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card">
              <div className="relative h-44 overflow-hidden bg-ink-2">
                <img
                  src="/images/proposal-resort.jpg"
                  alt="Hotel frente al mar para la propuesta de Cancún"
                  className="h-full w-full object-cover"
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
                <div className="absolute inset-x-4 bottom-3 text-white">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-sky-200">
                    Propuesta digital
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold">Cancún · 7 noches</p>
                  <p className="mt-0.5 text-[10px] text-slate-200">20–27 feb 2027 · 2 pasajeros</p>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-base font-bold text-primary">LUXVIAJES</p>
                  <Badge tone="primary">Web / PDF</Badge>
                </div>
                <p className="mt-2 text-[9px] text-muted">
                  Propuesta para María González · {TRIP.advisor}
                </p>

                <div className="mt-3 border-t border-line pt-3">
                  <p className="text-[10px] font-semibold text-brand">Itinerario y servicios</p>
                  <ul className="mt-2 space-y-1">
                    {[
                      "Vuelos GYE → CUN · equipaje incluido",
                      "Hotel 7 noches · todo incluido",
                      "Traslados privados aeropuerto ↔ hotel",
                      "Isla Mujeres + Chichén Itzá",
                      "Seguro médico y de equipaje",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-1.5 text-[9px] text-muted">
                        <Check className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-3 rounded-lg bg-mist p-2.5 text-[8px] leading-relaxed text-muted">
                  Precio sujeto a disponibilidad y vigencia de tarifas. Reserva sujeta a aprobación
                  del primer abono. Cotización válida hasta el 15/02/2027.
                </p>

                <div className="mt-auto flex items-end justify-between gap-2 border-t border-line pt-3">
                  <div>
                    <p className="text-[8px] text-muted">Valor total</p>
                    <p className="text-[7px] text-muted-2">2 pasajeros · tarifa demo</p>
                  </div>
                  <p className="font-display text-3xl font-bold text-brand">{formatUsd(QUOTE_TOTAL)}</p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="mt-5 rounded-2xl border border-line bg-mist p-4 sm:p-5">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                  El resto del ecosistema
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-brand">
                  UNYX TRAVEL crece por módulos.
                </h3>
              </div>
              <Badge tone="warning">Evolución posterior</Badge>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {OTHER_MODULES.map((module) => {
                const Icon = module.icon;
                return (
                  <div key={module.title} className="rounded-xl border border-line bg-white p-3">
                    <div className="flex items-start justify-between gap-2">
                      <IconBubble icon={Icon} tone="sky" size="sm" />
                      <span className="text-[7px] font-semibold uppercase tracking-wide text-muted-2">
                        {module.phase}
                      </span>
                    </div>
                    <p className="mt-2 text-[10px] font-semibold text-brand">{module.title}</p>
                    <p className="mt-0.5 text-[8px] leading-relaxed text-muted">{module.text}</p>
                  </div>
                );
              })}
              <div className="rounded-xl border border-dashed border-line-strong bg-white/60 p-3">
                <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
                <p className="mt-2 text-[10px] font-semibold text-brand">Library</p>
                <p className="mt-0.5 text-[8px] leading-relaxed text-muted">
                  La biblioteca de tarifas y plantillas acompaña a Quotes.
                </p>
              </div>
            </div>
            <p className="mt-3 text-[8px] leading-relaxed text-muted-2">
              Los módulos restantes representan evolución posterior. No sugieren disponibilidad
              inmediata ni sustituyen la web o Kommo.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
