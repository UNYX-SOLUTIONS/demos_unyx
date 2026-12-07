import { Info, Instagram } from "lucide-react";

import { CHALLENGE, CHALLENGE_KPIS } from "@/data/metrics";
import { formatNumber, formatPercent } from "@/utils/format";
import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { IconBubble } from "@/components/ui/IconBubble";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const toneClasses = {
  primary: "border-blue-200 bg-primary-soft/60",
  warning: "border-amber-200 bg-warning-soft",
  neutral: "border-line bg-white",
} as const;

export function Challenge() {
  const taskShare = (CHALLENGE.withTasks / CHALLENGE.analyzed) * 100;

  return (
    <section id="desafio" className="bg-mist py-16 sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="02 · Diagnóstico actual"
            title="Crecer sin perder el control."
            description="Luxviajes atiende con 20 asesoras y 10 embudos. El diagnóstico mostró que casi todos los registros carecían de una tarea asignada: no por falta de atención, sino por falta de una estructura visible de seguimiento."
          />
        </Reveal>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {CHALLENGE_KPIS.map((kpi, index) => (
            <Reveal key={kpi.label} delay={index * 70}>
              <article className={`h-full rounded-2xl border p-5 ${toneClasses[kpi.tone]}`}>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-muted">
                  {kpi.label}
                </p>
                <p className="mt-3 font-display text-4xl font-bold tracking-tight text-brand">
                  {kpi.value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">{kpi.hint}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-line bg-white p-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-brand">Distribución de tareas asignadas</p>
              <p className="mt-1 text-[10px] text-muted">
                La barra refleja la proporción real; el segmento con tareas es mínimo.
              </p>
            </div>
            <p className="font-mono text-[10px] text-muted">
              {formatNumber(CHALLENGE.withTasks)} de {formatNumber(CHALLENGE.analyzed)}
            </p>
          </div>
          <div
            className="mt-3 flex h-3.5 overflow-hidden rounded-full bg-line"
            role="img"
            aria-label={`${formatNumber(CHALLENGE.withoutTasks)} registros sin tareas (${CHALLENGE.withoutTasksPct}) y ${CHALLENGE.withTasks} registros con tareas (${formatPercent(taskShare, 2)}).`}
          >
            <div className="h-full w-[99.97%] bg-warning" />
            <div className="h-full min-w-1 flex-1 bg-primary" />
          </div>
          <div className="mt-2.5 flex flex-wrap gap-4 text-[10px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-sm bg-warning" aria-hidden="true" />
              {formatNumber(CHALLENGE.withoutTasks)} sin tareas
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-sm bg-primary" aria-hidden="true" />
              {CHALLENGE.withTasks} con tareas
            </span>
          </div>
          <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            La ausencia de tareas no implica ausencia de atención al cliente. Implica que el
            seguimiento no estaba estructurado dentro del CRM y dependía de la memoria o de canales
            externos.
          </p>
        </div>

        <div className="mt-4">
          <Accordion
            title="Ver detalle del diagnóstico"
            description="Registros, embudos e Instagram histórico."
          >
            <div className="grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
              <dl className="grid grid-cols-2 gap-2">
                {[
                  ["Registros analizados", formatNumber(CHALLENGE.analyzed)],
                  ["Sin tareas asignadas", formatNumber(CHALLENGE.withoutTasks)],
                  ["Con tareas asignadas", formatNumber(CHALLENGE.withTasks)],
                  ["Asesoras comerciales", formatNumber(CHALLENGE.advisors)],
                  ["Embudos existentes", formatNumber(CHALLENGE.funnels)],
                  ["Registros sin tareas", CHALLENGE.withoutTasksPct],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl border border-line bg-mist p-3">
                    <dt className="text-[9px] font-semibold uppercase tracking-wide text-muted-2">
                      {label}
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-semibold text-brand">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="rounded-xl border border-line bg-mist p-4">
                <div className="flex items-start justify-between gap-3">
                  <IconBubble icon={Instagram} tone="slate" size="sm" />
                  <span className="rounded-full border border-line bg-white px-2 py-1 text-[9px] font-semibold text-muted-2">
                    No activo
                  </span>
                </div>
                <p className="mt-4 font-display text-2xl font-bold text-brand">
                  {formatNumber(CHALLENGE.instagramRecords)}
                </p>
                <p className="mt-1 text-xs font-semibold text-brand">Registros históricos</p>
                <p className="mt-1 text-[10px] leading-relaxed text-muted">
                  Instagram se conserva como contexto histórico. No representa un canal activo ni
                  carga operativa vigente.
                </p>
              </div>
            </div>
          </Accordion>
        </div>
      </Container>
    </section>
  );
}
