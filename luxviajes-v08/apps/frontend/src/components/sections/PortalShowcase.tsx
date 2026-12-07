import {
  ArrowRight,
  CreditCard,
  FileText,
  Info,
  Plane,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";

import { BrowserFrame } from "@/components/demos/DemoFrame";
import { PaymentHistory } from "@/components/demos/PaymentHistory";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { IconBubble } from "@/components/ui/IconBubble";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  createInitialFinance,
  PORTAL_DOCUMENTS,
  PORTAL_MENU,
  PORTAL_RESERVATIONS,
  PORTAL_SNAPSHOT,
  PREVIOUS_TRIPS,
  TRIP,
} from "@/data/demo";
import { formatUsd } from "@/utils/format";

const BENEFITS = [
  {
    title: "Fidelización",
    text: "Una relación que continúa después del viaje.",
    icon: Sparkles,
  },
  {
    title: "Autonomía",
    text: "El viajero consulta sin depender de un mensaje.",
    icon: UserRound,
  },
  {
    title: "Transparencia",
    text: "Estado, pagos y próximos pasos visibles.",
    icon: ShieldCheck,
  },
  {
    title: "Menos consultas repetitivas",
    text: "La información básica deja de ocupar a la asesora.",
    icon: CreditCard,
  },
  {
    title: "Web existente",
    text: "El portal vive dentro de Luxviajes, no en una marca paralela.",
    icon: ArrowRight,
  },
  {
    title: "Comunicación integrada",
    text: "El contacto con la asesora sigue en Kommo.",
    icon: FileText,
  },
];

export function PortalShowcase() {
  const finance = createInitialFinance();
  const reservation = PORTAL_RESERVATIONS[1];
  const document = PORTAL_DOCUMENTS[2];

  return (
    <section id="portal" className="bg-mist py-16 sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="09 · Portal del viajero"
            title="El viajero ya no tiene que preguntar para saber qué sigue."
            description="El portal vive dentro de la web de Luxviajes. El viajero encuentra su viaje, sus pagos, sus documentos y sus próximos pasos sin empezar otra conversación por WhatsApp."
          >
            <div className="mt-4 flex flex-wrap gap-1.5">
              <Badge tone="primary">Fase 1 · portal financiero</Badge>
              <Badge tone="neutral">Vista conceptual · desktop y móvil</Badge>
            </div>
          </SectionHeading>
        </Reveal>

        <div className="mt-8 grid gap-4 xl:grid-cols-[1.55fr_.45fr] xl:items-start">
          <Reveal className="hidden sm:block">
            <BrowserFrame
              url="luxviajes.com/viajeros"
              badge={<Badge tone="primary">Vista conceptual</Badge>}
            >
              <div className="bg-[#f7f9fc]">
                <div className="flex items-center justify-between gap-3 border-b border-line bg-white px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <p className="font-display text-sm font-bold tracking-tight text-primary">
                      LUXVIAJES
                    </p>
                    <span className="text-[8px] font-semibold uppercase tracking-[0.14em] text-muted-2">
                      Portal del viajero
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="hidden text-[9px] text-muted sm:inline">Hola, María</span>
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-primary font-mono text-[8px] font-semibold text-white">
                      MG
                    </span>
                  </div>
                </div>

                <div className="relative h-40 overflow-hidden bg-ink-2 sm:h-48">
                  <img
                    src="/images/portal-beach.jpg"
                    alt="Playa tropical con palmeras, destino ilustrativo del viaje a Cancún"
                    className="h-full w-full object-cover"
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/40 to-transparent" />
                  <div className="absolute inset-y-0 left-0 flex max-w-[78%] flex-col justify-center p-4 text-white sm:p-5">
                    <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-accent">
                      Tu próximo viaje
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold sm:text-2xl">
                      Hola, María González
                    </h3>
                    <p className="mt-1 text-[10px] text-slate-200">
                      {TRIP.destination} · {TRIP.departure} · {TRIP.passengers} pasajeros ·{" "}
                      {TRIP.nights} noches
                    </p>
                    <div className="mt-2">
                      <Badge tone="positive">{PORTAL_SNAPSHOT.statusLabel}</Badge>
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 p-3 md:grid-cols-[178px_minmax(0,1fr)] sm:p-4">
                  <aside aria-label="Secciones del portal" className="min-w-0">
                    <div className="grid grid-cols-2 gap-1 md:flex md:flex-col">
                      {PORTAL_MENU.map((item) => {
                        const Icon = item.icon;
                        const active = item.label === "Pagos y abonos";
                        return (
                          <span
                            key={item.label}
                            aria-current={active ? "page" : undefined}
                            className={`flex min-w-0 items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[9px] font-semibold ${
                              active
                                ? "bg-primary-soft text-blue-900"
                                : "text-muted"
                            }`}
                          >
                            <Icon
                              className={`h-3 w-3 shrink-0 ${active ? "text-primary" : "text-muted-2"}`}
                              aria-hidden="true"
                            />
                            <span className="min-w-0">
                              <span className="block leading-tight">{item.label}</span>
                              <span
                                className={`mt-0.5 hidden text-[7px] font-medium md:block ${
                                  item.phase === "Fase 1" ? "text-primary" : "text-muted-2"
                                }`}
                              >
                                {item.phase}
                              </span>
                            </span>
                          </span>
                        );
                      })}
                    </div>

                    <div className="mt-3 hidden rounded-xl border border-line bg-white p-3 md:block">
                      <div className="flex items-center gap-2">
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-primary font-mono text-[8px] font-semibold text-white">
                          DR
                        </span>
                        <div>
                          <p className="text-[10px] font-semibold text-brand">Daniela R.</p>
                          <p className="text-[8px] text-muted">Tu asesora</p>
                        </div>
                      </div>
                      <p className="mt-2 border-t border-line pt-2 text-[8px] leading-relaxed text-muted">
                        Comunicación integrada con Kommo. El viajero conserva a su asesora habitual.
                      </p>
                    </div>
                  </aside>

                  <div className="min-w-0">
                    <div className="rounded-xl border border-line bg-white p-3.5">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-brand">Pagos y abonos</p>
                          <p className="mt-0.5 font-mono text-[8px] text-muted">
                            Ref. {TRIP.reference} · Op. {TRIP.operation}
                          </p>
                        </div>
                        <Badge tone="primary">Fase 1 · financiero</Badge>
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                        {[
                          ["Aprobado", formatUsd(PORTAL_SNAPSHOT.approved)],
                          ["Saldo pendiente", formatUsd(PORTAL_SNAPSHOT.balance)],
                          ["Fecha límite", TRIP.paymentDeadline],
                          ["Salida", TRIP.departure],
                        ].map(([label, value]) => (
                          <div key={label} className="rounded-lg border border-line bg-mist p-2">
                            <p className="text-[7px] font-semibold uppercase tracking-wide text-muted-2">
                              {label}
                            </p>
                            <p className="mt-0.5 font-mono text-[10px] font-semibold text-brand">
                              {value}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-3">
                        <div className="flex items-center justify-between text-[9px] text-muted">
                          <span>Progreso de pagos</span>
                          <span className="font-mono font-semibold text-brand">
                            {PORTAL_SNAPSHOT.progress}%
                          </span>
                        </div>
                        <div
                          className="mt-1 h-1.5 overflow-hidden rounded-full bg-line"
                          role="progressbar"
                          aria-label="Progreso de pagos del portal"
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-valuenow={PORTAL_SNAPSHOT.progress}
                        >
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${PORTAL_SNAPSHOT.progress}%` }}
                          />
                        </div>
                      </div>

                      <div className="mt-3 flex items-start gap-2 rounded-lg border border-blue-100 bg-primary-soft/60 p-2.5">
                        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                        <p className="text-[9px] leading-relaxed text-blue-900">
                          <span className="font-semibold">Próximo paso:</span>{" "}
                          {PORTAL_SNAPSHOT.nextStep}
                        </p>
                      </div>
                    </div>

                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      <div className="rounded-xl border border-line bg-white p-3">
                        <div className="flex items-center gap-1.5">
                          <Plane className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                          <p className="text-[9px] font-semibold text-brand">Próxima reserva</p>
                        </div>
                        <p className="mt-1 text-[9px] text-muted">{reservation.service}</p>
                        <p className="mt-0.5 text-[8px] text-muted-2">{reservation.detail}</p>
                      </div>
                      <div className="rounded-xl border border-line bg-white p-3">
                        <div className="flex items-center gap-1.5">
                          <FileText className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                          <p className="text-[9px] font-semibold text-brand">Documento pendiente</p>
                        </div>
                        <p className="mt-1 text-[9px] text-muted">{document.name}</p>
                        <p className="mt-0.5 text-[8px] text-muted-2">{document.status}</p>
                      </div>
                    </div>

                    <div className="mt-2 rounded-xl border border-line bg-white p-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[10px] font-semibold text-brand">Historial de abonos</p>
                        <span className="font-mono text-[8px] text-muted-2">V-00128</span>
                      </div>
                      <PaymentHistory payments={finance.payments} />
                    </div>

                    <div className="mt-2 grid grid-cols-2 gap-1.5">
                      {PREVIOUS_TRIPS.map((trip) => (
                        <div key={trip.destination} className="rounded-lg border border-line bg-white p-2">
                          <p className="text-[8px] font-semibold text-brand">{trip.destination}</p>
                          <p className="mt-0.5 text-[7px] text-muted-2">
                            {trip.date} · {trip.status}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </BrowserFrame>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex justify-center xl:justify-start">
              <div className="w-[270px] rounded-[30px] border-[7px] border-ink bg-ink p-0 shadow-float">
                <div className="relative overflow-hidden rounded-[22px] bg-[#f7f9fc]">
                  <div className="absolute left-1/2 top-2 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-ink" />
                  <div className="flex items-center justify-between bg-white px-3 pb-2 pt-7">
                    <p className="font-display text-[11px] font-bold text-primary">LUXVIAJES</p>
                    <span className="text-[7px] text-muted-2">Mi portal</span>
                  </div>
                  <div className="relative h-28 overflow-hidden bg-ink-2">
                    <img
                      src="/images/portal-beach.jpg"
                      alt="Vista móvil del destino Cancún"
                      className="h-full w-full object-cover"
                      width={800}
                      height={533}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-transparent" />
                    <div className="absolute inset-x-2.5 bottom-2 text-white">
                      <p className="text-[7px] uppercase tracking-[0.14em] text-sky-200">
                        Tu próximo viaje
                      </p>
                      <p className="mt-0.5 font-display text-sm font-bold">Hola, María</p>
                      <p className="text-[7px] text-slate-200">
                        Cancún · 20–27 feb 2027
                      </p>
                    </div>
                  </div>
                  <div className="space-y-1.5 p-2">
                    <div className="rounded-lg border border-line bg-white p-2">
                      <div className="flex items-center justify-between">
                        <p className="text-[8px] font-semibold text-brand">Pagos</p>
                        <span className="rounded-full bg-warning-soft px-1.5 py-0.5 text-[6px] font-semibold text-amber-800">
                          Comprobante en revisión
                        </span>
                      </div>
                      <div className="mt-1.5 grid grid-cols-2 gap-1">
                        <div className="rounded bg-mist p-1">
                          <p className="text-[6px] uppercase text-muted-2">Aprobado</p>
                          <p className="font-mono text-[8px] font-semibold text-brand">
                            {formatUsd(PORTAL_SNAPSHOT.approved)}
                          </p>
                        </div>
                        <div className="rounded bg-mist p-1">
                          <p className="text-[6px] uppercase text-muted-2">Saldo</p>
                          <p className="font-mono text-[8px] font-semibold text-brand">
                            {formatUsd(PORTAL_SNAPSHOT.balance)}
                          </p>
                        </div>
                      </div>
                      <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-line">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${PORTAL_SNAPSHOT.progress}%` }}
                        />
                      </div>
                      <p className="mt-1 text-[6px] text-muted-2">
                        {PORTAL_SNAPSHOT.progress}% pagado · límite {TRIP.paymentDeadline}
                      </p>
                    </div>
                    <div className="rounded-lg border border-line bg-white p-2">
                      <p className="text-[8px] font-semibold text-brand">Próximo paso</p>
                      <p className="mt-0.5 text-[7px] leading-relaxed text-muted">
                        Revisa tu comprobante. Daniela te acompaña por Kommo.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 border-t border-line bg-white p-2">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-primary font-mono text-[6px] font-semibold text-white">
                      DR
                    </span>
                    <p className="text-[6px] text-muted">
                      <span className="block text-[7px] font-semibold text-brand">Daniela R.</span>
                      Tu asesora · contacto en Kommo
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="flex items-start gap-2 rounded-xl border border-line bg-white p-3"
              >
                <IconBubble icon={Icon} tone="sky" size="sm" />
                <div>
                  <p className="text-[10px] font-semibold text-brand">{benefit.title}</p>
                  <p className="mt-0.5 text-[9px] leading-relaxed text-muted">{benefit.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-3 flex items-start gap-1.5 text-[9px] leading-relaxed text-muted-2">
          <Info className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
          No implementa login, navegación interna ni carga de documentos. Es una representación
          visual del portal propuesto dentro de la web de Luxviajes.
        </p>
      </Container>
    </section>
  );
}
