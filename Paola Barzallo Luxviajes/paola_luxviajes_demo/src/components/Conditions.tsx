import { FileCheck2, Scale, Users } from "lucide-react";

import { proposal } from "@/data/proposal";

import { Accordion, Badge, CheckItem, Eyebrow } from "./ui";

export function Conditions() {
  return (
    <section
      id="condiciones"
      className="scroll-mt-24 bg-paper py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Las condiciones</Eyebrow>
            <h2 className="mt-3 max-w-[18ch] font-display text-3xl font-bold leading-[1.06] tracking-tight text-slate-950 sm:text-4xl lg:text-[2.85rem]">
              Entregables y condiciones
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Lo que recibes, cómo se protege tu propiedad y qué depende de
              terceros o de definiciones pendientes.
            </p>
          </div>
          <Badge tone="neutral">Propuesta sujeta a aprobación</Badge>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Entregables
                </h3>
              </div>
              <ul className="mt-3 space-y-2">
                {proposal.conditions.deliverables.map((item) => (
                  <CheckItem key={item} className="text-xs">
                    {item}
                  </CheckItem>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2">
                <Scale className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Resumen comercial
                </h3>
              </div>
              <dl className="mt-3 divide-y divide-slate-100">
                {proposal.summary.map((item) => (
                  <div
                    key={item.indicator}
                    className="flex items-center justify-between gap-3 py-1.5"
                  >
                    <dt className="text-[11px] text-slate-500">{item.indicator}</dt>
                    <dd className="text-right text-[11px] font-bold text-slate-900">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="space-y-3">
            {proposal.conditions.groups.map((group, index) => (
              <Accordion
                key={group.id}
                title={group.title}
                summary={group.summary}
                defaultOpen={index === 0}
              >
                <ul className="space-y-2">
                  {group.body.map((item) => (
                    <CheckItem key={item} className="text-xs">
                      {item}
                    </CheckItem>
                  ))}
                </ul>
              </Accordion>
            ))}
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
            <Users className="h-4 w-4 text-slate-500" aria-hidden="true" />
            <h3 className="font-display text-sm font-bold text-slate-900">
              Responsabilidades
            </h3>
          </div>
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              Distribución de responsabilidades entre UNYX Solutions y Paola
              Barzallo
            </caption>
            <thead>
              <tr className="border-b border-slate-200 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                <th scope="col" className="px-4 py-3 sm:px-5">
                  UNYX Solutions
                </th>
                <th scope="col" className="px-4 py-3 sm:px-5">
                  Paola Barzallo
                </th>
              </tr>
            </thead>
            <tbody>
              {proposal.responsibilities.map((row) => (
                <tr
                  key={row.unyx}
                  className="border-b border-slate-100 text-xs last:border-0"
                >
                  <td className="px-4 py-3 align-top text-slate-700 sm:px-5">
                    {row.unyx}
                  </td>
                  <td className="px-4 py-3 align-top text-slate-700 sm:px-5">
                    {row.paola}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <p className="rounded-xl border border-slate-200 bg-white p-4 text-[11px] leading-relaxed text-slate-600">
            Paola deberá aprobar las políticas comerciales, condiciones de
            contratación, tratamiento de datos personales y textos legales
            aplicables antes de la publicación. No se incluye asesoría jurídica
            ni tributaria.
          </p>
          <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-[11px] leading-relaxed text-amber-900">
            Las condiciones de mantenimiento, los límites de descarga y la
            política de reagendamiento están sujetos a aprobación antes del
            inicio. Las definiciones pendientes se detallan en los acordeones.
          </p>
        </div>
      </div>
    </section>
  );
}
