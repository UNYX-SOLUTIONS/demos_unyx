import { Check, Wrench } from "lucide-react";

import { proposal } from "@/data/proposal";
import { formatUSD } from "@/lib/format";

import { Badge, Eyebrow } from "./ui";

export function Maintenance() {
  const { maintenance } = proposal;

  return (
    <section
      id="mantenimiento"
      className="scroll-mt-24 bg-ink py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-[1240px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          <Eyebrow tone="dark">Acompañamiento</Eyebrow>
          <h2 className="mt-3 max-w-[16ch] font-display text-3xl font-bold leading-[1.06] tracking-tight sm:text-4xl lg:text-[2.85rem]">
            Acompañamiento opcional
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
            Un plan mensual para mantener la plataforma actualizada y resolver
            incidencias dentro del alcance original. No es una licencia
            obligatoria.
          </p>

          <div className="mt-7 rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-400/15 text-teal-300">
                  <Wrench className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="font-display text-sm font-bold text-white">
                  Plan mensual
                </p>
              </div>
              <Badge tone="outline">Opcional</Badge>
            </div>

            <div className="mt-4 border-t border-white/10 pt-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wide text-slate-500 line-through">
                  {formatUSD(maintenance.listMonthlyWithoutIva)}
                </span>
                <span className="rounded-full bg-teal-400/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-teal-300">
                  Cliente frecuente −20%
                </span>
                <span className="text-[10px] text-slate-400">
                  ahorras {formatUSD(maintenance.discount)}
                </span>
              </div>
              <div className="mt-3 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                    Sin IVA
                  </p>
                  <p className="font-display text-2xl font-bold text-white">
                    {formatUSD(maintenance.monthlyWithoutIva)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                    IVA 15%
                  </p>
                  <p className="text-lg font-semibold text-slate-200">
                    {formatUSD(maintenance.iva)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold uppercase tracking-wide text-teal-300">
                    Total mensual
                  </p>
                  <p className="font-display text-3xl font-bold text-teal-300">
                    {formatUSD(maintenance.monthlyWithIva)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
            La contratación es opcional y no condiciona la propiedad o el uso del
            software. La garantía inicial de 30 días es independiente de este
            plan.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
          <h3 className="font-display text-sm font-bold text-white">
            Qué contempla el servicio
          </h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {maintenance.includes.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-teal-400/15 text-teal-300">
                  <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="text-slate-300">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 border-t border-white/10 pt-4">
            <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
              Condiciones y exclusiones
            </p>
            <ul className="mt-2 space-y-1.5">
              {maintenance.notes.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-2 text-[11px] leading-relaxed text-slate-400"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-500" aria-hidden="true" />
                  {note}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/10 px-3 py-2 text-[11px] leading-relaxed text-amber-200">
            Las condiciones definitivas del mantenimiento están sujetas a
            aprobación antes de contratarlo.
          </p>
        </div>
      </div>
    </section>
  );
}
