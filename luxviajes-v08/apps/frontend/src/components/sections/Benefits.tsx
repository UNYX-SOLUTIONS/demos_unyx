import { ArrowUpRight, Gauge, Info, TrendingUp } from "lucide-react";

import { ProductivitySimulator } from "@/components/impact/ProductivitySimulator";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { IconBubble } from "@/components/ui/IconBubble";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { INDICATORS } from "@/data/metrics";

const CHART_HEIGHTS = [32, 44, 38, 58, 54, 68, 62, 78, 74, 86, 80, 92];

export function Benefits() {
  return (
    <section id="beneficios" className="bg-mist py-16 sm:py-20">
      <Container>
        <div id="productividad" className="grid gap-8 lg:grid-cols-[.82fr_1.18fr] lg:items-start">
          <Reveal>
            <SectionHeading
              eyebrow="11 · Productividad"
              title="¿Cuánto tiempo podría recuperar un equipo de 20 asesoras?"
              description="La oportunidad no está en trabajar más horas. Está en reducir el tiempo que cada cotización consume y devolver capacidad al equipo comercial."
            />

            <div className="relative mt-6 overflow-hidden rounded-2xl bg-ink p-5 text-white">
              <div className="hero-grid-texture pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-accent">
                    Escenario inicial
                  </p>
                  <Badge tone="dark">Ilustrativo</Badge>
                </div>
                <p className="mt-4 font-display text-2xl font-semibold leading-tight">
                  El objetivo no es trabajar más. Es recuperar tiempo para vender y acompañar.
                </p>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                    <p className="font-display text-2xl font-bold text-white">15</p>
                    <p className="text-[8px] text-slate-400">min menos por cotización</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                    <p className="font-display text-2xl font-bold text-white">440</p>
                    <p className="text-[8px] text-slate-400">horas al mes</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                    <p className="font-display text-2xl font-bold text-white">60%</p>
                    <p className="text-[8px] text-slate-400">menos tiempo</p>
                  </div>
                </div>
                <p className="mt-3 flex items-start gap-1.5 border-t border-white/10 pt-3 text-[9px] leading-relaxed text-slate-400">
                  <Info className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                  Escenario con 20 asesoras, 4 cotizaciones diarias y 22 días laborales. No es un
                  resultado medido ni garantizado.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="rounded-2xl border border-line bg-white p-5 shadow-card sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <IconBubble icon={Gauge} tone="blue" size="sm" />
                    <p className="text-sm font-semibold text-brand">Simulador comercial</p>
                  </div>
                  <p className="mt-1 text-[10px] leading-relaxed text-muted">
                    Ajusta las variables para explorar el impacto en capacidad operativa.
                  </p>
                </div>
                <Badge tone="primary">Interactivo</Badge>
              </div>
              <div className="mt-4">
                <ProductivitySimulator />
              </div>
            </div>
          </Reveal>
        </div>

        <div id="indicadores" className="mt-14">
          <Reveal>
            <SectionHeading
              eyebrow="12 · Indicadores de gestión"
              title="Resultados que gerencia podrá medir."
              description="Un dashboard ejecutivo para seguir la operación, el seguimiento comercial y la adopción del portal. Los indicadores y sus líneas base se establecerán durante la implementación."
            />
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-8 overflow-hidden rounded-3xl border border-line bg-white shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-mist px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="flex gap-1" aria-hidden="true">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-300" />
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  </span>
                  <p className="text-[10px] font-semibold text-brand">Dashboard ejecutivo</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <Badge tone="neutral">Vista conceptual</Badge>
                  <Badge tone="warning">Datos por definir</Badge>
                </div>
              </div>

              <div className="grid gap-3 p-4 lg:grid-cols-[1.35fr_.65fr] sm:p-5">
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {INDICATORS.map((indicator) => {
                    const Icon = indicator.icon;
                    return (
                      <div
                        key={indicator.title}
                        className="rounded-xl border border-line bg-mist p-3"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          <span className="rounded-full border border-line bg-white px-1.5 py-0.5 text-[7px] font-semibold uppercase tracking-wide text-muted-2">
                            Por definir
                          </span>
                        </div>
                        <p className="mt-2 text-[10px] font-semibold leading-tight text-brand">
                          {indicator.title}
                        </p>
                        <p className="mt-1 text-[8px] leading-relaxed text-muted">
                          {indicator.description}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-col gap-2">
                  <div className="rounded-xl border border-line bg-ink p-4 text-white">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-accent">
                        Evolución mensual
                      </p>
                      <TrendingUp className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    </div>
                    <div
                      className="mt-4 flex h-28 items-end gap-1"
                      role="img"
                      aria-label="Gráfico conceptual sin datos reales"
                    >
                      {CHART_HEIGHTS.map((height, index) => (
                        <span
                          key={`${height}-${index}`}
                          className="flex-1 rounded-t-sm bg-white/15"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                    <p className="mt-2 text-[8px] text-slate-500">Serie por definir</p>
                  </div>

                  <div className="rounded-xl border border-line bg-mist p-3">
                    <div className="flex items-start gap-1.5">
                      <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                      <p className="text-[9px] leading-relaxed text-muted">
                        No se inventan resultados ni metas aprobadas. La línea base, la frecuencia de
                        medición y los objetivos se acuerdan en la implementación.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
