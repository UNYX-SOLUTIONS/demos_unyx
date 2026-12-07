import {
  ArrowRight,
  BadgeCheck,
  Check,
  ClipboardCheck,
  GitMerge,
  HeartHandshake,
  Info,
  ListOrdered,
  RefreshCcw,
  ShieldCheck,
  UsersRound,
  Workflow,
} from "lucide-react";

import { Accordion } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PROCESSES = [
  {
    id: "comercial",
    title: "Gestión Comercial",
    summary: "Ventas nuevas y recompras dentro de un único embudo comercial.",
    badge: "Aprobado",
    tone: "primary" as const,
    stages: [
      "Procesando bot",
      "Atender cliente",
      "Información enviada",
      "Recontactar",
      "Negociación",
      "Procesando Pago",
      "Ganado",
      "Perdido",
    ],
    note: "Recontactar se activa cuando el cliente vuelve a escribir y necesita atención.",
  },
  {
    id: "viajes",
    title: "Operación de Viajes",
    summary: "La operación nace de una venta confirmada y la posventa vive dentro del proceso.",
    badge: "Propuesta",
    tone: "warning" as const,
    stages: [
      "Nueva reserva",
      "Gestionando reservas",
      "Preparación del viaje",
      "Listo para viajar",
      "En viaje",
      "Posventa",
      "Ganado / Perdido",
    ],
    note: "Se mantiene el registro comercial ganado y se crea una operación vinculada.",
  },
  {
    id: "visas",
    title: "Gestión de Visas",
    summary: "Trámites, citas, requisitos y acompañamiento en un proceso propuesto.",
    badge: "Propuesta",
    tone: "warning" as const,
    stages: [
      "Nueva venta",
      "Asesoría inicial",
      "Recopilación",
      "Preparación solicitud",
      "Gestión cita",
      "Revisión / preparación",
      "Listo presentación",
      "Esperando resultado",
      "Posventa",
      "Ganado / Perdido",
    ],
    note: "Las etapas se validan con gerencia antes de su implementación.",
  },
];

const RULES = [
  "Un único embudo comercial para primeras compras y recompras.",
  "Identificar clientes recurrentes mediante campos, contadores y filtros.",
  "Cada nueva intención de compra constituye un caso comercial independiente.",
  "Recontactar únicamente cuando exista un nuevo mensaje entrante, nunca por silencio.",
  "Una venta se confirma al aprobar el primer abono conforme al flujo acordado.",
  "Crear una operación vinculada sin eliminar el registro comercial ganado.",
  "Las métricas comerciales cuentan ventas únicas confirmadas, no registros operativos.",
  "Conservar el histórico y la trazabilidad de cada cliente, venta y operación.",
];

const FEATURES = [
  { title: "Unificación de procesos", icon: GitMerge },
  { title: "Clientes recurrentes", icon: UsersRound },
  { title: "Seguimientos automatizados", icon: RefreshCcw },
  { title: "Priorización de actividades", icon: ListOrdered },
  { title: "Organización de tareas", icon: ClipboardCheck },
  { title: "Posventa integrada", icon: HeartHandshake },
];

export function KommoTransformation() {
  return (
    <section id="kommo" className="bg-mist py-16 sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="05 · Optimización de Kommo"
            title="De 10 embudos a 3 procesos integrados."
            description="Una estructura común para vender, operar y acompañar. Las etapas y reglas que ya funcionan se conservan; lo que cambia es la forma de verlas y priorizarlas."
          />
        </Reveal>

        <div className="mt-8 grid items-stretch gap-3 lg:grid-cols-[1fr_auto_1.1fr]">
          <Reveal>
            <div className="h-full rounded-2xl border border-line bg-white p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-brand">Estructura actual</p>
                <Badge tone="warning">10 embudos</Badge>
              </div>
              <div className="mt-4 grid grid-cols-5 gap-1.5" aria-hidden="true">
                {Array.from({ length: 10 }).map((_, index) => (
                  <span
                    key={index}
                    className="rounded-md border border-line bg-mist px-1.5 py-2 font-mono text-[8px] text-muted-2"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-muted">
                Ventas dispersas, Instagram como histórico inactivo y trámites en estructuras
                separadas. Se conserva el histórico, las automatizaciones técnicas y la trazabilidad.
              </p>
            </div>
          </Reveal>

          <div className="hidden items-center justify-center text-primary lg:flex" aria-hidden="true">
            <ArrowRight className="h-5 w-5" />
          </div>

          <Reveal delay={70}>
            <div className="h-full rounded-2xl border-2 border-primary/60 bg-white p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-primary">Estructura propuesta</p>
                <Badge tone="primary">3 procesos</Badge>
              </div>
              <div className="mt-4 grid gap-2">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-blue-200 bg-primary-soft px-3 py-2.5">
                  <span className="text-xs font-semibold text-blue-900">1. Gestión Comercial</span>
                  <span className="text-[10px] text-blue-900/70">Ventas y recompras</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-mist px-3 py-2.5">
                  <span className="text-xs font-semibold text-brand">2. Operación de Viajes</span>
                  <span className="text-[10px] text-muted">Operación + posventa</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-mist px-3 py-2.5">
                  <span className="text-xs font-semibold text-brand">3. Gestión de Visas</span>
                  <span className="text-[10px] text-muted">Trámites + posventa</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-4 grid gap-3 lg:grid-cols-3">
          {PROCESSES.map((process, index) => (
            <Reveal key={process.id} delay={index * 70}>
              <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[9px] font-semibold text-muted-2">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-brand">
                      {process.title}
                    </h3>
                  </div>
                  <Badge tone={process.tone}>{process.badge}</Badge>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-muted">{process.summary}</p>
                <ol className="mt-4 space-y-1.5">
                  {process.stages.map((stage, stageIndex) => (
                    <li
                      key={stage}
                      className="flex items-center gap-2 rounded-lg border border-line bg-mist px-2.5 py-1.5"
                    >
                      <span className="font-mono text-[8px] font-semibold text-primary">
                        {String(stageIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[10px] font-medium text-brand">{stage}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-auto flex items-start gap-1.5 border-t border-line pt-3 text-[9px] leading-relaxed text-muted-2">
                  <Info className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                  {process.note}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2.5"
            >
              <feature.icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <p className="text-[10px] font-semibold text-brand">{feature.title}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-3 lg:grid-cols-[1.15fr_0.85fr]">
          <Accordion
            title="Reglas que se conservan"
            description="Ocho reglas de operación que la nueva estructura debe respetar."
          >
            <ul className="grid gap-2 sm:grid-cols-2">
              {RULES.map((rule) => (
                <li key={rule} className="flex items-start gap-2 rounded-lg bg-mist p-2.5">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-[11px] leading-relaxed text-muted">{rule}</span>
                </li>
              ))}
            </ul>
          </Accordion>

          <div className="rounded-2xl border border-line bg-white p-5">
            <div className="flex items-start gap-2">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-brand">Lo que no cambia</p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted">
                  Instagram permanece como histórico inactivo. Las automatizaciones técnicas
                  existentes se conservan y la transición del proceso contable hacia UNYX TRAVEL será
                  progresiva y validada.
                </p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <Badge tone="neutral">
                <BadgeCheck className="h-3 w-3" aria-hidden="true" />
                Histórico
              </Badge>
              <Badge tone="neutral">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                Automatizaciones
              </Badge>
              <Badge tone="neutral">
                <Workflow className="h-3 w-3" aria-hidden="true" />
                Transición gradual
              </Badge>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
