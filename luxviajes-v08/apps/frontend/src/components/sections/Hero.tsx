import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  CalendarCheck2,
  CreditCard,
  Layers3,
  Plane,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IconBubble } from "@/components/ui/IconBubble";

function FloatingCard({
  icon,
  label,
  children,
  className,
  tone = "blue",
}: {
  icon: typeof Plane;
  label: string;
  children: ReactNode;
  className?: string;
  tone?: "blue" | "sky" | "amber" | "green";
}) {
  return (
    <article
      className={`rounded-2xl border border-line bg-white p-3.5 text-brand shadow-float ${className ?? ""}`}
    >
      <div className="flex items-center gap-2">
        <IconBubble icon={icon} tone={tone} size="sm" />
        <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-muted">{label}</p>
      </div>
      {children}
    </article>
  );
}

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-ink text-white">
      <div className="hero-grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full bg-sky-400/10 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative z-10 grid items-center gap-12 py-14 lg:py-20 xl:grid-cols-[1.02fr_0.98fr] xl:gap-12">
        <div className="min-w-0">
          <p className="flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
            <span className="h-px w-6 bg-accent/70" aria-hidden="true" />
            01 · Propuesta ejecutiva para Luxviajes
          </p>

          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.55rem,6vw,4.35rem)] font-bold leading-[0.98] tracking-[-0.045em]">
            Más tiempo para vender.{" "}
            <span className="block text-accent">Más tranquilidad para cada viajero.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-snug text-slate-200 sm:text-xl">
            Una operación conectada, diseñada para el crecimiento de Luxviajes.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
            Sin reemplazar las herramientas que ya funcionan. Con procesos claros, continuidad
            tecnológica y una plataforma que conecta cada etapa del viaje.
          </p>

          <div className="mt-7 flex flex-wrap gap-2.5">
            <ButtonLink href="#desafio">
              Descubre cómo.
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              20 asesoras
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Layers3 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              3 procesos integrados
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              12 módulos de producto
            </span>
          </div>
        </div>

        <div className="min-w-0" aria-label="Composición conceptual de interfaces de producto">
          <div className="relative xl:min-h-[540px]">
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-white/10 bg-ink-3 xl:absolute xl:inset-0 xl:aspect-auto xl:h-full">
              <img
                src="/images/hero-beach.jpg"
                alt="Playa tropical de aguas turquesa, destino ilustrativo para la experiencia del viajero"
                className="absolute inset-0 h-full w-full object-cover"
                width={1600}
                height={1067}
                fetchPriority="high"
                decoding="async"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-ink/10"
                aria-hidden="true"
              />
            </div>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 xl:mt-0 xl:block">
              <FloatingCard
                icon={Plane}
                label="Próximo viaje"
                className="xl:absolute xl:left-4 xl:top-4 xl:w-[218px]"
              >
                <p className="mt-2.5 text-[13px] font-semibold text-brand">Cancún · 20 feb 2027</p>
                <p className="mt-0.5 text-[10px] text-muted">2 pasajeros · 7 noches</p>
                <div className="mt-2 flex items-center justify-between border-t border-dashed border-line pt-2 text-[10px] text-muted">
                  <span>Reserva</span>
                  <Badge tone="positive">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    Confirmada
                  </Badge>
                </div>
              </FloatingCard>

              <FloatingCard
                icon={CreditCard}
                label="Progreso de pagos"
                tone="sky"
                className="xl:absolute xl:right-4 xl:top-4 xl:w-[252px]"
              >
                <div className="mt-2.5 flex items-end justify-between gap-2">
                  <span className="text-[10px] text-muted">Aprobado</span>
                  <span className="font-mono text-xs font-semibold text-brand">60%</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
                  <div className="h-full w-[60%] rounded-full bg-primary" />
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[10px] text-muted">
                  <span>$1.500 de $2.500</span>
                  <span>Saldo $1.000</span>
                </div>
              </FloatingCard>

              <FloatingCard
                icon={CalendarCheck2}
                label="Atención prioritaria"
                tone="amber"
                className="xl:absolute xl:bottom-4 xl:left-4 xl:w-[252px]"
              >
                <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-dashed border-line pt-2 text-[10px] text-muted first:border-0 first:pt-0">
                  <span>María G. · pago</span>
                  <Badge tone="warning">Hoy</Badge>
                </div>
                <div className="mt-2 flex items-center justify-between gap-2 border-t border-dashed border-line pt-2 text-[10px] text-muted">
                  <span>Cita de visa · 18/02</span>
                  <Badge tone="neutral">Documentos</Badge>
                </div>
              </FloatingCard>

              <FloatingCard
                icon={Sparkles}
                label="Portal del viajero"
                tone="green"
                className="xl:absolute xl:bottom-4 xl:right-4 xl:w-[252px]"
              >
                <p className="mt-2.5 text-[13px] font-semibold text-brand">Hola, María</p>
                <p className="mt-0.5 text-[10px] leading-relaxed text-muted">
                  Tu viaje, tus pagos y tus documentos en un solo lugar.
                </p>
                <a
                  href="#travel"
                  className="mt-2.5 flex items-center justify-between border-t border-line pt-2 text-[10px] font-semibold text-primary"
                >
                  Abrir portal
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </FloatingCard>
            </div>
          </div>

          <p className="mt-3 text-right font-mono text-[9px] text-slate-500">
            Vista conceptual · datos ilustrativos
          </p>
        </div>
      </Container>
    </section>
  );
}
