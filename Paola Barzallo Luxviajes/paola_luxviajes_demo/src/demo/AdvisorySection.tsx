import { Monitor } from "lucide-react";

import { PaoImage } from "@/components/PaoImage";
import { advisories, formatPrice } from "@/ecosystem/data";

import { BrandStar } from "./BrandStar";
import { useSectionReveal } from "./useSectionReveal";

const steps = [
  { number: "01", title: "Elige tu asesoría" },
  { number: "02", title: "Selecciona fecha y horario" },
  { number: "03", title: "Confirma tu reserva" },
  { number: "04", title: "Conéctate conmigo" },
];

const cardImagePositions: Record<string, string> = {
  "impulsa-tu-negocio": "50% 50%",
  "estrategia-de-marca-personal": "50% 55%",
  visas: "50% 50%",
};

export function AdvisorySection() {
  const reveal = useSectionReveal();

  return (
    <section
      ref={reveal.ref}
      id="asesorias"
      className={`pao-advisory-section w-full scroll-mt-20 bg-pao-wine py-16 text-white sm:py-20 lg:py-24 ${
        reveal.revealed ? "pao-is-revealed" : ""
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-6">
        <div className="pao-advisory-header grid grid-cols-12 items-start gap-4 border-b border-pao-ivory/20 pb-4">
          <div className="col-span-10 flex flex-col gap-2 lg:col-span-9">
            <div className="pao-advisory-eyebrow flex items-center gap-2 text-pao-butter">
              <span aria-hidden="true">✦</span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                Asesorías personalizadas
              </span>
            </div>
            <h2 className="pao-advisory-heading font-pao-display text-4xl leading-[1.02] text-pao-butter sm:text-5xl lg:text-[clamp(2.75rem,3.6vw,3.75rem)]">
              <span className="pao-advisory-title-mask">
                <span className="pao-advisory-title-reveal">
                  Construyamos nuevas posibilidades.
                </span>
              </span>
            </h2>
            <p className="pao-advisory-intro max-w-2xl font-pao-body text-base leading-6 text-pao-ivory/90">
              Ideas claras, decisiones estratégicas y un plan de acción a tu
              medida.
            </p>
            <p className="pao-advisory-intro max-w-2xl font-pao-body text-base font-semibold leading-6 text-pao-butter">
              Tu asesoría personalizada al alcance de un click.
            </p>
          </div>
          <div className="col-span-2 flex justify-end text-pao-butter lg:col-span-3">
            <BrandStar className="pao-advisory-star h-14 w-9" />
          </div>
        </div>

        <div className="pao-advisory-cards grid grid-cols-1 items-stretch gap-4 md:grid-cols-3 lg:gap-5">
          {advisories.map((advisory) => {
            const isVisaCategory = advisory.category === "asesorias-de-visas";
            const detailHref = `/asesorias/${advisory.slug}`;
            const cardHref = advisory.ctaHref ?? detailHref;
            const primaryHref = isVisaCategory
              ? cardHref
              : `${detailHref}?reservar=1`;
            const cardInteraction = isVisaCategory ? "pointer-events-none" : "";
            const linkInteraction = isVisaCategory
              ? "pointer-events-auto relative z-[2]"
              : "";

            return (
              <article
                key={advisory.slug}
                className={`pao-advisory-card flex flex-col rounded-xl bg-pao-ivory p-3 text-pao-wine sm:p-3.5 ${
                  isVisaCategory ? "relative" : ""
                }`}
              >
                {isVisaCategory && (
                  <a
                    href={cardHref}
                    aria-label={`Conocer ${advisory.name}`}
                    className="absolute inset-0 z-[1] rounded-xl"
                  />
                )}
                <div
                  className={`pao-advisory-card-media relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-pao-surface-low ${cardInteraction}`}
                >
                  <div className="pao-advisory-card-image-zoom absolute inset-0">
                    <PaoImage
                      src={advisory.image}
                      alt={advisory.name}
                      className={`pao-advisory-card-image ${
                        advisory.slug === "impulsa-tu-negocio"
                          ? "pao-advisory-card-image--crop"
                          : "h-full w-full object-cover"
                      }`}
                      style={{
                        objectPosition:
                          cardImagePositions[advisory.slug] ?? "50% 50%",
                      }}
                      sizes="(min-width: 1024px) 28vw, (min-width: 768px) 29vw, 100vw"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div
                  className={`pao-advisory-card-body flex flex-1 flex-col px-2 pb-2 pt-4 sm:px-3 ${cardInteraction}`}
                >
                  <h3 className="font-pao-display text-xl leading-[1.12] text-pao-wine sm:text-2xl">
                    {advisory.name}
                  </h3>
                  <p className="mt-2 font-pao-body text-[0.95rem] leading-6 text-pao-muted">
                    {advisory.cardDescription}
                  </p>

                  <div className="mt-auto pt-4">
                    <div className="flex items-center gap-3 border-b border-pao-wine/10 pb-3 font-pao-body text-sm font-semibold text-pao-wine">
                      <span className="inline-flex items-center gap-2">
                        <Monitor
                          className="h-4 w-4 shrink-0"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        {advisory.modalities[0]}
                      </span>
                      <span
                        className="h-4 w-px bg-pao-wine/20"
                        aria-hidden="true"
                      />
                      <span>{advisory.cardMeta ?? advisory.duration}</span>
                    </div>

                    <p className="mt-3 font-pao-display text-3xl leading-none text-pao-wine">
                      {advisory.price !== null
                        ? formatPrice(advisory.price, advisory.currency)
                        : advisory.priceLabel ?? "Precio por confirmar"}
                    </p>

                    <div className="mt-4 flex flex-col gap-3">
                      <a
                        href={primaryHref}
                        className={`pao-advisory-card-cta inline-flex w-full items-center justify-center gap-2 rounded-sm bg-pao-wine px-4 py-3 font-pao-body text-[0.95rem] font-semibold text-pao-ivory transition-colors hover:bg-pao-wine/90 ${linkInteraction}`}
                      >
                        <span>
                          {advisory.ctaLabel ?? "Agenda ya"}{" "}
                          <span className="pao-advisory-card-arrow">↗</span>
                        </span>
                      </a>
                      <a
                        href={advisory.secondaryHref ?? detailHref}
                        className={`pao-advisory-more inline-flex items-center justify-center self-center font-pao-body text-[0.95rem] font-semibold text-pao-wine underline decoration-pao-wine/40 underline-offset-4 ${linkInteraction}`}
                      >
                        {advisory.secondaryLabel ?? "Conoce más"}
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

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
      </div>
    </section>
  );
}
