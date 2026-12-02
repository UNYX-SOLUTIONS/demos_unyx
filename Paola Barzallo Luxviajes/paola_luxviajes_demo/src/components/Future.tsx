import { Plus } from "lucide-react";

import { proposal } from "@/data/proposal";

import { Badge, Eyebrow } from "./ui";

export function Future() {
  return (
    <section
      id="futuro"
      className="scroll-mt-24 bg-sand-50 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>El futuro</Eyebrow>
            <h2 className="mt-3 max-w-[20ch] font-display text-3xl font-bold leading-[1.06] tracking-tight text-slate-950 sm:text-4xl lg:text-[2.85rem]">
              Una plataforma preparada para crecer
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-700 sm:text-base">
              La arquitectura será modular para facilitar ampliaciones futuras.
              Estas funcionalidades no forman parte del alcance contratado y se
              cotizarán de forma independiente.
            </p>
          </div>
          <Badge tone="warm">Fuera del alcance · Ampliaciones futuras</Badge>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {proposal.future.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 rounded-2xl border border-sand-200 bg-white/70 p-5"
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sand-100 text-clay-600">
                <Plus className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-sand-200 bg-white/60 p-5">
          <p className="text-xs leading-relaxed text-slate-700">
            La implementación de campañas de marketing no está incluida en esta
            etapa. La integración con Kommo CRM, la facturación electrónica y las
            integraciones con WhatsApp tampoco forman parte del alcance actual.
          </p>
        </div>
      </div>
    </section>
  );
}
