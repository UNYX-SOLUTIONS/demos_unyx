import { ArrowUpRight } from "lucide-react";

import { proposal } from "@/data/proposal";

import { Badge, CheckItem, Eyebrow, ProposalIcon, SectionHeading } from "./ui";

export function Modules() {
  return (
    <section id="modulos" className="scroll-mt-24 bg-paper py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="El alcance"
            title="Todo lo que incluye tu plataforma"
            subtitle="Nueve rubros que se integran en una sola experiencia para ti y tus clientes."
          />
          <Badge tone="blue">9 rubros · una sola plataforma</Badge>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {proposal.pricingItems.map((item, index) => (
            <article
              key={item.concept}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
            >
              <div className="relative h-32 overflow-hidden bg-slate-900">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${item.image}')` }}
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-4 top-3 flex items-start justify-between gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur">
                    <ProposalIcon name={item.icon} className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-[10px] font-bold text-white/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-base font-bold leading-snug text-slate-900">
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

                <a
                  href="#inversion"
                  className="mt-auto inline-flex items-center gap-1 pt-3.5 text-[11px] font-bold text-blue-600 hover:text-blue-700"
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
            Todo se integra en una sola plataforma. La inversión se detalla al
            final de la propuesta.
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge tone="blue">React · Node.js · PostgreSQL</Badge>
            <Badge tone="blue">Arquitectura modular</Badge>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-500">
          <Eyebrow>Nota</Eyebrow>
          <p>No incluye logotipo ni identidad gráfica.</p>
        </div>
      </div>
    </section>
  );
}
