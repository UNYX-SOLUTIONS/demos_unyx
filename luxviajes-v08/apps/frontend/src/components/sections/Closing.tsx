import { ArrowRight, CheckCircle2, Info } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IconBubble } from "@/components/ui/IconBubble";
import { CLOSING_BENEFITS } from "@/data/metrics";
import { SERVICES } from "@/data/pricing";
import type { ServiceSelection } from "@/types";

export function Closing({
  selection,
  onOpenSummary,
}: {
  selection: ServiceSelection;
  onOpenSummary: () => void;
}) {
  const selected = SERVICES.filter((service) => selection[service.id]);

  return (
    <section id="cierre" className="relative overflow-hidden bg-ink py-16 text-white sm:py-20">
      <div className="hero-grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-44 bottom-0 h-[460px] w-[460px] rounded-full bg-sky-400/10 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <p className="flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
          <span className="h-px w-5 bg-accent/70" aria-hidden="true" />
          15 · Cierre comercial
        </p>
        <h2 className="mt-4 max-w-4xl font-display text-[clamp(2.1rem,4.5vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.035em]">
          Construyamos juntos la próxima etapa de Luxviajes.
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Ordenar la operación, asegurar la continuidad tecnológica y conectar cada etapa de la
          experiencia del viajero. Sin reemplazar lo que ya funciona.
        </p>

        <div className="mt-8 grid gap-2 sm:grid-cols-3">
          {CLOSING_BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <IconBubble icon={Icon} tone="dark" size="sm" />
                <p className="mt-2.5 text-[11px] font-semibold text-white">{benefit.title}</p>
                <p className="mt-1 text-[9px] leading-relaxed text-slate-400">{benefit.text}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-3 grid gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
          <div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-accent" aria-hidden="true" />
              <p className="text-xs font-semibold text-white">Tu selección actual</p>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {selected.length ? (
                selected.map((service) => (
                  <Badge key={service.id} tone="dark">
                    {service.shortName}
                  </Badge>
                ))
              ) : (
                <Badge tone="dark">Sin servicios seleccionados</Badge>
              )}
            </div>
            <p className="mt-3 flex items-start gap-1.5 border-t border-white/10 pt-3 text-[10px] leading-relaxed text-slate-400">
              <Info className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
              El resumen es local. No se envía información ni se registra una aceptación contractual
              desde esta página.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <Button type="button" onClick={onOpenSummary} className="w-full">
              Definamos el plan de inicio.
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <ButtonLink href="#inversion" variant="light" className="w-full">
              Revisar inversión
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
