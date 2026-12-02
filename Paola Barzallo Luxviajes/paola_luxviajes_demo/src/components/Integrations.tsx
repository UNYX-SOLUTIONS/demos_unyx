import { AlertCircle } from "lucide-react";

import { proposal } from "@/data/proposal";
import type { Integration } from "@/data/proposal";

import { Badge, Eyebrow, ProposalIcon } from "./ui";

const accents: Record<
  Integration["accent"],
  { bubble: string; label: string }
> = {
  blue: { bubble: "bg-blue-50 text-blue-600 ring-blue-100", label: "text-blue-600" },
  teal: { bubble: "bg-teal-50 text-teal-700 ring-teal-100", label: "text-teal-700" },
  amber: { bubble: "bg-amber-50 text-amber-700 ring-amber-100", label: "text-amber-700" },
  clay: { bubble: "bg-sand-100 text-clay-600 ring-sand-200", label: "text-clay-600" },
};

export function Integrations() {
  return (
    <section
      id="integraciones"
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Las integraciones</Eyebrow>
            <h2 className="mt-3 max-w-[18ch] font-display text-3xl font-bold leading-[1.06] tracking-tight text-slate-950 sm:text-4xl lg:text-[2.85rem]">
              Tecnología conectada
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Pagos, agenda, videoconferencia y correo trabajando juntos. La
              integración técnica está incluida; los servicios y tarifas de
              terceros se detallan aparte.
            </p>
          </div>
          <Badge tone="neutral">Sujeto a credenciales y permisos externos</Badge>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {proposal.integrations.map((integration) => {
            const accent = accents[integration.accent];
            return (
              <article
                key={integration.name}
                className="rounded-2xl border border-slate-200 bg-paper p-5 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ring-1 ${accent.bubble}`}
                  >
                    <ProposalIcon name={integration.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <p className={`text-[10px] font-bold uppercase tracking-wide ${accent.label}`}>
                      Integración
                    </p>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {integration.name}
                    </h3>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-600">
                  {integration.objective}
                </p>

                <dl className="mt-4 space-y-2.5 border-t border-slate-200 pt-3">
                  <div>
                    <dt className="text-[9px] font-bold uppercase tracking-wide text-slate-400">
                      Dependencia
                    </dt>
                    <dd className="mt-0.5 text-[11px] leading-relaxed text-slate-600">
                      {integration.dependency}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[9px] font-bold uppercase tracking-wide text-emerald-600">
                      Incluido
                    </dt>
                    <dd className="mt-0.5 text-[11px] leading-relaxed text-slate-600">
                      {integration.included}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wide text-amber-600">
                      <AlertCircle className="h-2.5 w-2.5" aria-hidden="true" />
                      No incluido
                    </dt>
                    <dd className="mt-0.5 text-[11px] leading-relaxed text-slate-600">
                      {integration.excluded}
                    </dd>
                  </div>
                </dl>
              </article>
            );
          })}
        </div>

        <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <p className="text-xs leading-relaxed text-amber-900">
            <span className="font-bold">Importante:</span> la integración técnica
            de Datafast está incluida en la inversión. Los costos de afiliación,
            habilitación, certificación y comisiones del proveedor, así como el
            hosting, dominio, correo y servicios de Google, son asumidos por la
            cliente según las condiciones de cada proveedor. No se almacenan
            datos completos de tarjetas en la plataforma.
          </p>
        </div>
      </div>
    </section>
  );
}
