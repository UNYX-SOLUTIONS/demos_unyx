import { ArrowRight, Mail, ShieldCheck } from "lucide-react";

import { proposal } from "@/data/proposal";
import type { FlowStep } from "@/data/proposal";

import { Badge, Eyebrow } from "./ui";

function FlowColumn({
  title,
  subtitle,
  steps,
  accent,
}: {
  title: string;
  subtitle: string;
  steps: readonly FlowStep[];
  accent: "blue" | "teal";
}) {
  const accentClasses =
    accent === "blue"
      ? { dot: "bg-blue-600", text: "text-blue-300", line: "bg-blue-500/25" }
      : { dot: "bg-teal-400", text: "text-teal-300", line: "bg-teal-400/25" };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-lg font-bold text-white">{title}</h3>
        <Badge tone="outline">Conceptual</Badge>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-slate-400">{subtitle}</p>

      <ol className="mt-5 space-y-0">
        {steps.map((step, index) => (
          <li key={step.title} className="relative flex gap-3 pb-4 last:pb-0">
            {index < steps.length - 1 && (
              <span
                className={`absolute left-[11px] top-6 h-full w-px ${accentClasses.line}`}
                aria-hidden="true"
              />
            )}
            <span
              className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white ${accentClasses.dot}`}
            >
              {index + 1}
            </span>
            <div className="min-w-0 pt-0.5">
              <p className="text-sm font-semibold text-slate-100">{step.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                {step.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
        <ShieldCheck className={`h-4 w-4 shrink-0 ${accentClasses.text}`} aria-hidden="true" />
        <p className="text-[11px] text-slate-300">
          {accent === "blue"
            ? "La descarga se habilita solo con el pago validado."
            : "La franja se confirma solo después de verificar el pago."}
        </p>
      </div>
    </div>
  );
}

export function Flows() {
  return (
    <section
      id="flujos"
      className="relative scroll-mt-24 overflow-hidden bg-ink py-16 text-white sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(37,99,235,0.28), transparent 38%), radial-gradient(circle at 10% 85%, rgba(20,184,166,0.16), transparent 35%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow tone="dark">Los flujos</Eyebrow>
            <h2 className="mt-3 max-w-[20ch] font-display text-3xl font-bold leading-[1.06] tracking-tight sm:text-4xl lg:text-[2.85rem]">
              Una experiencia sencilla para tus clientes
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Dos recorridos claros: comprar una guía digital y reservar una
              asesoría. En ambos, la confirmación depende de la validación del
              pago.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge tone="outline">Pago verificado</Badge>
            <Badge tone="outline">Correo transaccional</Badge>
            <Badge tone="outline">Calendario y Meet</Badge>
            <Badge tone="outline">Recordatorio 15 min</Badge>
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <FlowColumn
            title={proposal.flows.purchase.title}
            subtitle={proposal.flows.purchase.subtitle}
            steps={proposal.flows.purchase.steps}
            accent="blue"
          />
          <FlowColumn
            title={proposal.flows.booking.title}
            subtitle={proposal.flows.booking.subtitle}
            steps={proposal.flows.booking.steps}
            accent="teal"
          />
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            {
              icon: Mail,
              title: "Confirmación a ambas partes",
              detail: "Cliente y Paola reciben el detalle de la asesoría.",
            },
            {
              icon: ShieldCheck,
              title: "Reserva sin duplicados",
              detail: "Una franja por cliente y control de conflictos.",
            },
            {
              icon: ArrowRight,
              title: "Reagendamiento controlado",
              detail: "Hasta 3 horas antes, según la política aprobada.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
            >
              <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold text-white">{item.title}</p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
