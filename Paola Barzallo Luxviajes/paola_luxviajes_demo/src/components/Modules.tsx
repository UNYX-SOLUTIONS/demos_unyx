import { ArrowUpRight } from "lucide-react";

import { proposal } from "@/data/proposal";
import { formatUSD } from "@/lib/format";

import { Badge, CheckItem, Eyebrow, ProposalIcon, SectionHeading } from "./ui";

export function Modules() {
  return (
    <section id="modulos" className="scroll-mt-24 bg-paper py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="El alcance"
            title="Todo lo que incluye tu plataforma"
            subtitle="Nueve rubros de implementación que se integran en una sola experiencia para ti y para tus clientes."
          />
          <div className="shrink-0 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Inversión de implementación
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-slate-950">
              {formatUSD(proposal.pricing.subtotal)}{" "}
              <span className="text-sm font-semibold text-slate-500">+ IVA</span>
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Pago único · 9 rubros
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {proposal.pricingItems.map((item, index) => (
            <article
              key={item.concept}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                  <ProposalIcon name={item.icon} className="h-5 w-5" />
                </span>
                <span className="font-mono text-[10px] font-bold text-slate-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-4 font-display text-base font-bold leading-snug text-slate-900">
                {item.short}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {item.summary}
              </p>

              <ul className="mt-3 space-y-1.5">
                {item.features.slice(0, 3).map((feature) => (
                  <CheckItem key={feature} className="text-xs">
                    {feature}
                  </CheckItem>
                ))}
              </ul>

              <div className="mt-auto flex items-end justify-between gap-3 border-t border-slate-100 pt-3.5">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-wide text-slate-400">
                    Valor sin IVA
                  </p>
                  <p className="font-display text-lg font-bold text-slate-950">
                    {formatUSD(item.value)}
                  </p>
                </div>
                <a
                  href="#inversion"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:text-blue-700"
                >
                  Ver alcance
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-blue-100 bg-blue-50/60 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-xs leading-relaxed text-blue-900">
            El desglose representa la distribución comercial del precio integral
            del proyecto. Los nueve rubros suman {formatUSD(proposal.pricing.subtotal)}{" "}
            más IVA; el total de la inversión se detalla en la sección económica.
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge tone="blue">React · Node.js · PostgreSQL</Badge>
            <Badge tone="blue">Arquitectura modular</Badge>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-500">
          <Eyebrow>Nota</Eyebrow>
          <p>
            No incluye logotipo, identidad gráfica ni los servicios externos
            detallados en las condiciones.
          </p>
        </div>
      </div>
    </section>
  );
}
