import { Clock3, Flag, ShieldCheck } from "lucide-react";

import { proposal } from "@/data/proposal";

import { Badge, Eyebrow, Stat } from "./ui";

export function Timeline() {
  return (
    <section
      id="cronograma"
      className="scroll-mt-24 bg-paper py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>El cronograma</Eyebrow>
            <h2 className="mt-3 max-w-[18ch] font-display text-3xl font-bold leading-[1.06] tracking-tight text-slate-950 sm:text-4xl lg:text-[2.85rem]">
              De la idea a la publicación
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Cinco semanas de trabajo con hitos claros. El plazo comienza con el
              anticipo y la disponibilidad de insumos y accesos.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            <Stat label="Plazo" value="25" hint="días laborables" />
            <Stat label="Duración" value="5" hint="semanas" />
            <Stat label="Garantía" value="30" hint="días" />
          </div>
        </div>

        <div className="mt-10 hidden lg:block">
          <div className="relative">
            <div
              className="absolute left-0 right-0 top-5 h-px bg-gradient-to-r from-blue-200 via-blue-400 to-teal-400"
              aria-hidden="true"
            />
            <ol className="relative grid grid-cols-5 gap-4">
              {proposal.timeline.map((item) => (
                <li key={item.week} className="relative">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border-4 border-paper bg-ink text-[11px] font-bold text-white shadow-sm">
                    S{item.week}
                  </span>
                  <h3 className="mt-4 font-display text-sm font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <ol className="mt-8 space-y-3 lg:hidden">
          {proposal.timeline.map((item) => (
            <li
              key={item.week}
              className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-[11px] font-bold text-white">
                S{item.week}
              </span>
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {item.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-4">
            <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
            <p className="text-[11px] leading-relaxed text-slate-600">
              El plazo inicia con el anticipo y los accesos necesarios.
            </p>
          </div>
          <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-4">
            <Flag className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
            <p className="text-[11px] leading-relaxed text-slate-600">
              Aprobaciones de la cliente y trámites externos pueden extender la
              puesta en producción.
            </p>
          </div>
          <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-4">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
            <p className="text-[11px] leading-relaxed text-slate-600">
              El diseño se limita a dos rondas de revisión consolidadas.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Badge tone="neutral">Sin fechas absolutas</Badge>
          <Badge tone="neutral">Depende de terceros</Badge>
          <Badge tone="neutral">25 días laborables</Badge>
        </div>
      </div>
    </section>
  );
}
