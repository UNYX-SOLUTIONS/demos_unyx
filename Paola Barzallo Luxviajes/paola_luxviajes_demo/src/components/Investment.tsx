import { CheckCircle2, Info, Percent, ReceiptText, Sparkles } from "lucide-react";

import { proposal } from "@/data/proposal";
import { formatPercent, formatUSD } from "@/lib/format";

import { Badge, Eyebrow } from "./ui";

export function Investment() {
  const { pricing } = proposal;

  return (
    <section
      id="inversion"
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>La inversión</Eyebrow>
            <h2 className="mt-3 max-w-[16ch] font-display text-3xl font-bold leading-[1.06] tracking-tight text-slate-950 sm:text-4xl lg:text-[2.85rem]">
              Tu inversión final
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Precio de lista con un 20% de descuento por ser cliente frecuente.
              Un pago único por los nueve rubros.
            </p>
          </div>
          <Badge tone="teal">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Cliente frecuente · 20% OFF
          </Badge>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-paper p-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Precio de lista
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-slate-400 line-through">
              {formatUSD(pricing.listSubtotal)}
            </p>
            <p className="mt-1 text-[11px] text-slate-500">Valor sin IVA</p>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">
              <Percent className="h-3 w-3" aria-hidden="true" />
              Descuento cliente frecuente
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-emerald-700">
              −{formatUSD(pricing.discount)}
            </p>
            <p className="mt-1 text-[11px] text-emerald-800/80">
              −{formatPercent(pricing.discountRate * 100)} sobre el precio de lista
            </p>
          </div>
          <div className="rounded-2xl border border-ink bg-ink p-5 text-white">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-300">
              Total con IVA
            </p>
            <p className="mt-2 font-display text-3xl font-bold">
              {formatUSD(pricing.total)}
            </p>
            <p className="mt-1 text-[11px] text-slate-400">IVA incluido</p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
              <ReceiptText className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <h3 className="font-display text-sm font-bold text-slate-900">
                Desglose de la propuesta
              </h3>
            </div>
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Detalle de los nueve rubros con precio de lista, descuento, IVA y
                total
              </caption>
              <thead>
                <tr className="border-b border-slate-200 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  <th scope="col" className="px-4 py-3 sm:px-5">
                    Concepto
                  </th>
                  <th scope="col" className="px-4 py-3 text-right sm:px-5">
                    Precio de lista
                  </th>
                </tr>
              </thead>
              <tbody>
                {proposal.pricingItems.map((item) => (
                  <tr
                    key={item.concept}
                    className="border-b border-slate-100 text-sm last:border-0"
                  >
                    <td className="px-4 py-3 align-top text-slate-700 sm:px-5">
                      {item.concept}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right align-top font-semibold text-slate-900 sm:px-5">
                      {formatUSD(item.value)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-slate-200 bg-slate-50">
                  <td className="px-4 py-3 text-sm font-bold text-slate-900 sm:px-5">
                    Precio de lista
                  </td>
                  <td className="px-4 py-3 text-right text-sm font-bold text-slate-900 sm:px-5">
                    {formatUSD(pricing.listSubtotal)}
                  </td>
                </tr>
                <tr className="bg-emerald-50">
                  <td className="px-4 py-2 text-xs font-semibold text-emerald-800 sm:px-5">
                    Descuento cliente frecuente (−
                    {formatPercent(pricing.discountRate * 100)})
                  </td>
                  <td className="px-4 py-2 text-right text-xs font-bold text-emerald-700 sm:px-5">
                    −{formatUSD(pricing.discount)}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2 text-xs text-slate-600 sm:px-5">
                    Subtotal con descuento
                  </td>
                  <td className="px-4 py-2 text-right text-xs font-semibold text-slate-800 sm:px-5">
                    {formatUSD(pricing.subtotal)}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 pb-1 text-xs text-slate-600 sm:px-5">
                    IVA ({formatPercent(pricing.ivaRate * 100)})
                  </td>
                  <td className="px-4 pb-1 text-right text-xs font-semibold text-slate-700 sm:px-5">
                    {formatUSD(pricing.iva)}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 pb-4 pt-1 font-display text-sm font-bold text-slate-950 sm:px-5">
                    Inversión total
                  </td>
                  <td className="px-4 pb-4 pt-1 text-right font-display text-base font-bold text-slate-950 sm:px-5">
                    {formatUSD(pricing.total)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="flex flex-col gap-3">
            <div className="rounded-2xl border border-slate-200 bg-paper p-5">
              <div className="flex items-center gap-2">
                <Info className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Forma de pago
                </h3>
              </div>
              <div className="mt-4 space-y-3">
                {pricing.installments.map((item) => (
                  <div key={item.milestone} className="rounded-xl border border-slate-200 bg-white p-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-bold text-slate-800">
                        {item.milestone}
                      </p>
                      <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-bold text-white">
                        {item.percentage}%
                      </span>
                    </div>
                    <div className="mt-2 flex items-end justify-between gap-3">
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-wide text-slate-400">
                          Sin IVA
                        </p>
                        <p className="text-sm font-semibold text-slate-800">
                          {formatUSD(item.withoutIva)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[9px] font-bold uppercase tracking-wide text-slate-400">
                          Con IVA
                        </p>
                        <p className="text-sm font-semibold text-slate-800">
                          {formatUSD(item.withIva)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-xs font-bold text-slate-900">
                <span>Total</span>
                <span>
                  {formatUSD(pricing.subtotal)} / {formatUSD(pricing.total)}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <p className="text-[11px] leading-relaxed text-emerald-900">
                  El descuento de cliente frecuente ya está aplicado. El plazo
                  comienza con el anticipo y la disponibilidad de accesos.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Badge tone="teal">Precio de lista: {formatUSD(pricing.listSubtotal)}</Badge>
          <Badge tone="teal">Descuento: −{formatUSD(pricing.discount)}</Badge>
          <Badge tone="teal">Total: {formatUSD(pricing.total)}</Badge>
          <Badge tone="neutral">Moneda: USD</Badge>
        </div>
      </div>
    </section>
  );
}
