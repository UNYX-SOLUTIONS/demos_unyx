import { useState } from "react";

import type { Advisory } from "./data";
import { visaAdvisories } from "./data";
import { BookingModal } from "./BookingModal";
import { getShopPath, readShopReturnState } from "./shopReturn";
import { VisaAdvisoryCard } from "./VisaAdvisoryCard";

const steps = [
  { number: "01", title: "Elige tu asesoría" },
  { number: "02", title: "Selecciona fecha y horario" },
  { number: "03", title: "Confirma tu reserva" },
  { number: "04", title: "Conéctate conmigo" },
];

export function VisaAdvisoriesPage() {
  const [selectedAdvisory, setSelectedAdvisory] = useState<Advisory | null>(
    null
  );

  const fromShop =
    new URLSearchParams(window.location.search).get("from") === "shop";
  const returnState = fromShop ? readShopReturnState() : null;
  const backHref = fromShop
    ? getShopPath(returnState?.category)
    : "/demo#asesorias";
  const backLabel = fromShop ? "← Volver a Shop" : "← Volver a asesorías";

  const available = visaAdvisories
    .filter(
      (advisory) =>
        advisory.active && advisory.availability === "available"
    )
    .sort((a, b) => a.order - b.order);

  return (
    <>
      <div className="bg-pao-wine text-pao-ivory">
        <section className="px-6 py-12 sm:py-16 lg:py-20">
          <div className="mx-auto w-full max-w-7xl">
            <div className="pao-reveal-group border-b border-pao-ivory/20 pb-7">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <a
                    href={backHref}
                    className="inline-flex items-center gap-2 font-pao-body text-sm font-semibold text-pao-butter transition-colors hover:text-pao-ivory"
                  >
                    {backLabel}
                  </a>
                  <h1 className="mt-5 font-pao-display text-4xl leading-[1.02] text-pao-butter sm:text-5xl lg:text-6xl">
                    Asesorías de visas
                  </h1>
                  <p className="mt-4 max-w-2xl font-pao-body text-base leading-7 text-pao-ivory/85 sm:text-lg">
                    Da el siguiente paso hacia tu próximo destino, con
                    orientación personalizada.
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="shrink-0 font-pao-display text-4xl text-pao-butter sm:text-5xl"
                >
                  ✦
                </span>
              </div>
            </div>

            <div className="pao-reveal-group mt-8 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {available.map((advisory) => (
                <VisaAdvisoryCard
                  key={advisory.id}
                  advisory={advisory}
                  onBook={setSelectedAdvisory}
                />
              ))}
            </div>

            <div className="pao-reveal mt-8">
              <div className="pao-advisory-steps overflow-hidden rounded-xl bg-pao-butter text-pao-wine">
                <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                  {steps.map((step) => (
                    <li
                      key={step.number}
                      className="pao-advisory-step relative flex items-center justify-center gap-3 px-4 py-5 lg:px-5"
                    >
                      <span className="pao-advisory-step-number inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pao-wine font-pao-body text-xs font-semibold text-pao-butter">
                        {step.number}
                      </span>
                      <span className="font-pao-body text-[0.95rem] font-semibold leading-snug">
                        {step.title}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <p className="mt-4 text-center font-pao-body text-xs leading-5 text-pao-ivory/70">
                La asesoría no garantiza la aprobación de la visa.
              </p>
            </div>
          </div>
        </section>
      </div>

      {selectedAdvisory && (
        <BookingModal
          advisory={selectedAdvisory}
          open
          onClose={() => setSelectedAdvisory(null)}
        />
      )}
    </>
  );
}
