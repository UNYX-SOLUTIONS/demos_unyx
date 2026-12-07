import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  Check,
  Handshake,
  HeartHandshake,
  MessageSquare,
  Plane,
  Trophy,
} from "lucide-react";

import { AppFrame } from "@/components/demos/DemoFrame";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { IconBubble } from "@/components/ui/IconBubble";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PRIORITIES, TRIP } from "@/data/demo";

const FLOW = [
  { title: "Consulta", icon: MessageSquare },
  { title: "Negociación", icon: Handshake },
  { title: "Primer abono aprobado", icon: BadgeCheck },
  { title: "Venta ganada", icon: Trophy },
  { title: "Operación del servicio", icon: Plane },
  { title: "Posventa", icon: HeartHandshake },
];

const toneMap = {
  critical: "border-l-red-500",
  warning: "border-l-amber-500",
  primary: "border-l-primary",
} as const;

export function NewWay() {
  return (
    <section id="nueva-forma" className="bg-white py-16 sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="06 · Una nueva forma de trabajar"
            title="Cada asesora sabe qué atender primero."
            description="La misma asesora acompaña al cliente desde la consulta hasta el regreso. La diferencia está en tener el contexto, las prioridades y los próximos pasos en una sola lectura."
          />
        </Reveal>

        <div className="mt-8 grid gap-3 lg:grid-cols-[1.08fr_.92fr]">
          <Reveal>
            <AppFrame
              title="Kommo · Mi jornada"
              badge={<Badge tone="primary">Vista conceptual</Badge>}
            >
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-line pb-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                    Daniela R. · Hoy
                  </p>
                  <p className="mt-1 text-sm font-semibold text-brand">
                    Prioridades de la cartera
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <Badge tone="danger">2 vencen pronto</Badge>
                  <Badge tone="neutral">5 casos</Badge>
                </div>
              </div>

              <div className="mt-3 space-y-1.5">
                {PRIORITIES.map((item) => (
                  <article
                    key={item.id}
                    className={`rounded-lg border border-line border-l-[3px] bg-white p-2.5 ${toneMap[item.tone]}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[10px] font-semibold text-brand">{item.title}</p>
                      <Badge
                        tone={
                          item.tone === "critical"
                            ? "danger"
                            : item.tone === "warning"
                              ? "warning"
                              : "primary"
                        }
                      >
                        {item.badge}
                      </Badge>
                    </div>
                    <p className="mt-1 text-[9px] leading-relaxed text-muted">{item.detail}</p>
                    <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 border-t border-dashed border-line pt-1.5 font-mono text-[7px] text-muted-2">
                      <span>{item.owner}</span>
                      <span>{item.due}</span>
                      <span>{item.channel}</span>
                    </div>
                  </article>
                ))}
              </div>
              <p className="mt-2 text-[8px] text-muted-2">
                Composición ilustrativa. No es una bandeja funcional.
              </p>
            </AppFrame>
          </Reveal>

          <Reveal delay={90}>
            <div className="flex h-full flex-col gap-2.5">
              <div className="rounded-2xl border border-line bg-mist p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-primary font-mono text-[10px] font-semibold text-white">
                      MG
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-brand">{TRIP.client}</p>
                      <p className="text-[9px] text-muted">Cliente recurrente · 4 compras previas</p>
                    </div>
                  </div>
                  <Badge tone="positive">Historial visible</Badge>
                </div>

                <div className="mt-3 grid gap-1.5">
                  <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-2">
                    <span className="text-[9px] text-muted">Nueva intención</span>
                    <span className="font-mono text-[9px] font-semibold text-brand">V-00130</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-2">
                    <span className="text-[9px] text-muted">Viaje en curso</span>
                    <span className="font-mono text-[9px] font-semibold text-brand">
                      {TRIP.operation}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-2">
                    <span className="text-[9px] text-muted">Canal</span>
                    <span className="text-[9px] font-semibold text-brand">Kommo · WhatsApp</span>
                  </div>
                </div>

                <div className="mt-2.5 rounded-lg border border-amber-200 bg-warning-soft p-2.5">
                  <p className="text-[9px] font-semibold text-amber-900">
                    Recontacto por mensaje entrante
                  </p>
                  <p className="mt-0.5 text-[8px] leading-relaxed text-amber-900/70">
                    No se reactiva por silencio. La nueva intención se registra como un caso
                    comercial independiente.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-white p-4">
                <div className="flex items-center gap-2">
                  <IconBubble icon={CalendarClock} tone="blue" size="sm" />
                  <p className="text-[11px] font-semibold text-brand">
                    El seguimiento deja de ser manual
                  </p>
                </div>
                <ul className="mt-2 space-y-1.5">
                  {[
                    "Historial y compras visibles al abrir la ficha.",
                    "Mensajes y tareas vinculados al mismo cliente.",
                    "Próximos pasos con responsable y fecha.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-1.5 text-[9px] leading-relaxed text-muted">
                      <Check className="mt-0.5 h-3 w-3 shrink-0 text-primary" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto rounded-2xl bg-ink p-4 text-white">
                <p className="text-[10px] font-semibold">La relación no se reinicia.</p>
                <p className="mt-1 text-[9px] leading-relaxed text-slate-400">
                  La misma asesora conserva el contexto, el historial y los próximos pasos durante
                  todo el recorrido del cliente.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="mt-4 rounded-2xl border border-line bg-mist p-4 sm:p-5">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                Un recorrido acompañado
              </p>
              <p className="text-[9px] text-muted-2">
                La misma asesora, de la consulta a la posventa.
              </p>
            </div>
            <div className="mt-3 grid gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
              {FLOW.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="relative rounded-xl border border-line bg-white p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <IconBubble icon={Icon} tone={index === 0 ? "blue" : "sky"} size="sm" />
                      <span className="font-mono text-[8px] text-muted-2">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-2 text-[9px] font-semibold leading-tight text-brand">
                      {step.title}
                    </p>
                    {index < FLOW.length - 1 ? (
                      <ArrowRight
                        className="absolute -right-2.5 top-1/2 hidden h-3.5 w-3.5 -translate-y-1/2 text-primary lg:block"
                        aria-hidden="true"
                      />
                    ) : null}
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-[9px] leading-relaxed text-muted">
              Una sola relación comercial. La operación se crea al confirmar la venta y la posventa
              permanece en el mismo recorrido.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
