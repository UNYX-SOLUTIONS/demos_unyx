import { ChevronRight, Infinity as InfinityIcon, Info } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { IconBubble } from "@/components/ui/IconBubble";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ROADMAP_LANES, ROADMAP_NOTE } from "@/data/roadmap";

export function Roadmap() {
  return (
    <section id="implementacion" className="bg-mist py-16 sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="13 · Implementación progresiva"
            title="Primero resolvemos lo urgente. Después, construimos el futuro."
            description="Tres carriles que avanzan por prioridades. La operación se ordena, la tecnología se acompaña y el producto crece por fases, sin exigir una gran inversión inicial."
          />
        </Reveal>

        <div className="mt-8 space-y-2.5">
          {ROADMAP_LANES.map((lane, index) => {
            const Icon = lane.icon;
            return (
              <Reveal key={lane.id} delay={index * 70}>
                <div
                  className={`grid min-w-0 gap-3 rounded-2xl border p-4 lg:grid-cols-[230px_minmax(0,1fr)] lg:items-center ${
                    lane.continuous
                      ? "border-blue-200 bg-primary-soft/50"
                      : "border-line bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <IconBubble icon={Icon} tone={lane.continuous ? "blue" : "slate"} size="sm" />
                      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-primary">
                        {lane.kicker}
                      </p>
                    </div>
                    <h3 className="mt-2 font-display text-base font-semibold text-brand">
                      {lane.title}
                    </h3>
                    <p className="mt-1 text-[10px] leading-relaxed text-muted">
                      {lane.description}
                    </p>
                    {lane.continuous ? (
                      <Badge tone="primary" className="mt-2">
                        <InfinityIcon className="h-3 w-3" aria-hidden="true" />
                        Continuo
                      </Badge>
                    ) : null}
                  </div>

                  <div className="soft-scrollbar flex min-w-0 gap-1.5 overflow-x-auto pb-1">
                    {lane.phases.map((phase, phaseIndex) => (
                      <div
                        key={phase.label}
                        className={`w-[158px] shrink-0 rounded-xl border p-3 ${
                          phase.tone === "now"
                            ? "border-accent/40 bg-sky-400/10"
                            : "border-line bg-mist"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[8px] font-semibold text-primary">
                            {String(phaseIndex + 1).padStart(2, "0")}
                          </span>
                          {phase.tone === "now" ? (
                            <span className="rounded-full bg-primary-soft px-1.5 py-0.5 text-[7px] font-semibold text-primary">
                              Fase inicial
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1.5 text-[10px] font-semibold leading-tight text-brand">
                          {phase.label}
                        </p>
                        <p className="mt-1 text-[8px] leading-relaxed text-muted">
                          {phase.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-3 flex flex-col justify-between gap-2 rounded-xl border border-line bg-white px-4 py-3 text-[9px] leading-relaxed text-muted sm:flex-row sm:items-center">
          <p className="flex items-start gap-1.5">
            <ChevronRight className="mt-0.5 h-3 w-3 shrink-0 text-primary" aria-hidden="true" />
            La incorporación de nuevas capacidades es progresiva. Luxviajes puede avanzar sin una
            gran inversión inicial.
          </p>
          <p className="flex items-start gap-1.5 text-muted-2">
            <Info className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
            {ROADMAP_NOTE}
          </p>
        </div>
      </Container>
    </section>
  );
}
