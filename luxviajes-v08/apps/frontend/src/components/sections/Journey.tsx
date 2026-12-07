import { ArrowDown, CalendarClock, Clock3 } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { IconBubble } from "@/components/ui/IconBubble";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JOURNEY_ACTIVITIES, JOURNEY_CONSEQUENCES } from "@/data/metrics";

const toneMap = {
  primary: "border-l-primary",
  warning: "border-l-amber-500",
  danger: "border-l-red-500",
  neutral: "border-l-line-strong",
} as const;

export function Journey() {
  return (
    <section id="jornada" className="bg-white py-16 sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="03 · Una jornada en Luxviajes"
            title="Cuando todo parece urgente, ¿qué debemos atender primero?"
            description="Una mañana normal compite entre consultas nuevas, clientes que vuelven, pagos pendientes, visas, reservas y documentos. Sin una capa común de priorización, la jornada se ordena por el último mensaje."
          />
        </Reveal>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-ink p-4 text-white sm:p-5">
              <div className="hero-grid-texture pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-accent">
                      Jornada ilustrativa · 09:12
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold">Bandeja de Daniela R.</p>
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[9px] text-slate-300">
                    Seis frentes abiertos
                  </span>
                </div>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {JOURNEY_ACTIVITIES.map((activity) => {
                    const Icon = activity.icon;
                    return (
                      <article
                        key={activity.title}
                        className={`rounded-xl border border-white/10 border-l-[3px] bg-white/5 p-3 ${toneMap[activity.tone]}`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <IconBubble icon={Icon} tone="dark" size="sm" />
                          <span className="rounded-full border border-white/10 bg-white/5 px-1.5 py-0.5 text-[8px] text-slate-400">
                            {activity.channel}
                          </span>
                        </div>
                        <p className="mt-2.5 text-[11px] font-semibold leading-tight text-white">
                          {activity.title}
                        </p>
                        <p className="mt-1 text-[9px] leading-relaxed text-slate-400">
                          {activity.detail}
                        </p>
                      </article>
                    );
                  })}
                </div>

                <div className="mt-3 flex items-start gap-2 rounded-xl border border-white/10 bg-white/5 p-3">
                  <Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  <p className="text-[9px] leading-relaxed text-slate-400">
                    La asesora no necesita más mensajes: necesita saber cuál atender primero y qué
                    evidencia deja cada acción.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="flex h-full flex-col rounded-3xl border border-line bg-mist p-5">
              <div className="flex items-center gap-2">
                <IconBubble icon={CalendarClock} tone="amber" size="sm" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                    Consecuencias potenciales
                  </p>
                  <p className="mt-1 text-base font-semibold text-brand">
                    Lo que ocurre sin una capa común
                  </p>
                </div>
              </div>

              <ul className="mt-4 space-y-2">
                {JOURNEY_CONSEQUENCES.map((consequence) => {
                  const Icon = consequence.icon;
                  return (
                    <li
                      key={consequence.title}
                      className="flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2.5"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
                      <span className="text-[10px] font-medium text-brand">{consequence.title}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto pt-4">
                <div className="flex items-start gap-2 rounded-xl border border-blue-200 bg-primary-soft p-3">
                  <ArrowDown className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                  <p className="text-[10px] leading-relaxed text-blue-900">
                    No es falta de esfuerzo. Es falta de una estructura que haga visible lo urgente y
                    lo importante.
                  </p>
                </div>
                <p className="mt-2 text-[8px] leading-relaxed text-muted-2">
                  Composición conceptual. No representa una bandeja de trabajo funcional.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
