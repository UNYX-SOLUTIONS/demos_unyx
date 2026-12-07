import { Compass, Globe2, Layers3, LockKeyhole, Sparkles, Users } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { IconBubble } from "@/components/ui/IconBubble";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MODULE_AREAS, MODULES } from "@/data/modules";

const HIGHLIGHTS = [
  { label: "Integración con Kommo", icon: Layers3 },
  { label: "Integración con la web de Luxviajes", icon: Globe2 },
  { label: "Usuarios internos ilimitados", icon: Users },
  { label: "Desarrollo progresivo por prioridades", icon: Compass },
] as const;

export function TravelSuite() {
  return (
    <div className="relative overflow-hidden bg-ink py-16 text-white sm:py-20">
      <div className="hero-grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-40 top-24 h-[440px] w-[440px] rounded-full bg-sky-400/10 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <Reveal>
          <SectionHeading
            eyebrow="UNYX TRAVEL · Plataforma modular"
            title="Todo el negocio conectado."
            description="Desde la primera cotización hasta el regreso del viajero. Una plataforma que se integra con Kommo y con la web existente de Luxviajes, sin reemplazar lo que ya funciona."
            tone="dark"
          />
        </Reveal>

        <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-accent/30 bg-sky-400/10 p-4 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-slate-200">
            <span className="font-semibold text-white">Primera fase propuesta:</span> Finance y portal
            financiero. Pagos, saldos y aprobaciones visibles para gerencia y viajero.
          </p>
          <div className="flex flex-wrap gap-1.5">
            <Badge tone="accent">Finance</Badge>
            <Badge tone="accent">Portal financiero</Badge>
          </div>
        </div>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {MODULE_AREAS.map((area, index) => {
            const modules = MODULES.filter((module) => module.area === area.id);
            const Icon = area.icon;
            return (
              <Reveal key={area.id} delay={index * 60}>
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <IconBubble icon={Icon} tone="dark" size="sm" />
                    <span className="font-mono text-[9px] text-slate-500">
                      {modules.length} {modules.length === 1 ? "módulo" : "módulos"}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {area.title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                    {area.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {modules.slice(0, 5).map((module) => (
                      <span
                        key={module.id}
                        className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[8px] text-slate-300"
                      >
                        {module.name}
                      </span>
                    ))}
                    {modules.length > 5 ? (
                      <span className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[8px] text-slate-500">
                        +{modules.length - 5}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-auto pt-3 text-[8px] font-semibold uppercase tracking-wide text-accent">
                    {index === 0 || index === 1 ? "Fase inicial" : "Evolución por fases"}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2">
            <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <p className="text-[11px] leading-relaxed text-slate-400">
              Los módulos de evolución posterior no están disponibles de inmediato. Cada módulo se
              define por alcance, desarrollo, validación, aceptación y despliegue.
            </p>
          </div>
          <Badge tone="dark">Plataforma en desarrollo progresivo</Badge>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((highlight) => {
            const Icon = highlight.icon;
            return (
              <div
                key={highlight.label}
                className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/5 p-3"
              >
                <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                <p className="text-[10px] leading-relaxed text-slate-300">{highlight.label}</p>
              </div>
            );
          })}
        </div>
        <p className="mt-4 flex items-center gap-1.5 text-[9px] text-slate-500">
          <Sparkles className="h-3 w-3 text-accent" aria-hidden="true" />
          Las interfaces de las siguientes secciones son representaciones conceptuales, no un
          producto ya desplegado.
        </p>
      </Container>
    </div>
  );
}
