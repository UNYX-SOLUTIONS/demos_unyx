import {
  ArrowDown,
  ArrowLeftRight,
  Globe2,
  Headset,
  Layers3,
  MessagesSquare,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

import { SERVICES } from "@/data/pricing";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { IconBubble } from "@/components/ui/IconBubble";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/utils/cn";

const meta = {
  kommo: {
    icon: SlidersHorizontal,
    tag: "Proyecto único",
    tone: "blue" as const,
  },
  support: {
    icon: Headset,
    tag: "Continuidad mensual",
    tone: "sky" as const,
  },
  travel: {
    icon: Layers3,
    tag: "Plataforma modular",
    tone: "dark" as const,
  },
};

export function Solutions() {
  return (
    <section id="solucion" className="bg-white py-16 sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="04 · El ecosistema UNYX"
            title="Una operación ordenada hoy. Una empresa preparada para crecer mañana."
            description="Tres pilares independientes y complementarios. Se pueden contratar por separado, pero juntos conectan la venta, la operación y la experiencia del viajero."
          />
        </Reveal>

        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {SERVICES.map((service, index) => {
            const config = meta[service.id];
            return (
              <Reveal key={service.id} delay={index * 70}>
                <article
                  className={cn(
                    "flex h-full flex-col rounded-2xl border p-5 shadow-card transition-colors hover:border-line-strong",
                    service.featured
                      ? "border-primary/30 bg-primary-soft/20"
                      : "border-line bg-white"
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <IconBubble icon={config.icon} tone={config.tone} size="lg" />
                    <span className="font-mono text-[9px] font-semibold tracking-wide text-muted-2">
                      {service.kicker}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold leading-tight text-brand">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{service.description}</p>
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
                    <Badge tone={service.featured ? "primary" : "neutral"}>{config.tag}</Badge>
                    <span className="text-[9px] font-medium text-muted-2">
                      Servicio independiente
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="mt-6 rounded-2xl border border-line bg-white p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                  Una sola arquitectura
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-brand">
                  Kommo conversa. UNYX TRAVEL especializa. La web acompaña.
                </h3>
              </div>
              <Badge tone="primary">
                <ArrowLeftRight className="h-3 w-3" aria-hidden="true" />
                Integración prevista
              </Badge>
            </div>

            <div className="mt-5 grid items-stretch gap-2 md:grid-cols-[1fr_auto_1.08fr_auto_1fr]">
              <div className="rounded-xl border border-line bg-mist p-4">
                <IconBubble icon={MessagesSquare} tone="slate" size="sm" />
                <p className="mt-3 text-sm font-semibold text-brand">Kommo CRM</p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted">
                  Conversación, ventas y gestión comercial. Se conserva.
                </p>
              </div>

              <div className="flex items-center justify-center text-primary" aria-hidden="true">
                <ArrowLeftRight className="hidden h-4 w-4 md:block" />
                <ArrowDown className="h-4 w-4 md:hidden" />
              </div>

              <div className="rounded-xl border border-blue-200 bg-primary-soft p-4">
                <IconBubble icon={Sparkles} tone="blue" size="sm" />
                <p className="mt-3 text-sm font-semibold text-blue-900">UNYX TRAVEL</p>
                <p className="mt-1 text-[11px] leading-relaxed text-blue-900/70">
                  Procesos especializados: Finance, portal, cotizaciones y operación.
                </p>
              </div>

              <div className="flex items-center justify-center text-primary" aria-hidden="true">
                <ArrowLeftRight className="hidden h-4 w-4 md:block" />
                <ArrowDown className="h-4 w-4 md:hidden" />
              </div>

              <div className="rounded-xl border border-line bg-mist p-4">
                <IconBubble icon={Globe2} tone="slate" size="sm" />
                <p className="mt-3 text-sm font-semibold text-brand">Web Luxviajes</p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted">
                  El punto de acceso del viajero, con la marca existente.
                </p>
              </div>
            </div>
            <p className="mt-3 text-[10px] leading-relaxed text-muted-2">
              Sin duplicar funcionalidades. Kommo continúa siendo el centro de la conversación y
              UNYX TRAVEL amplía los procesos que hoy no tienen soporte especializado.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
