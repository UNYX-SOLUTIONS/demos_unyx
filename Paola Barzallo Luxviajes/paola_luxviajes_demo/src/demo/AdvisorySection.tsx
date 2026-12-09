import { PaoImage } from "@/components/PaoImage";

import { BrandStar } from "./BrandStar";
import { useSectionReveal } from "./useSectionReveal";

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
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6">
        <div className="pao-advisory-header grid grid-cols-12 items-end gap-6 border-b border-pao-ivory/20 pb-8">
          <div className="col-span-12 flex flex-col gap-2 lg:col-span-9">
            <div className="pao-advisory-eyebrow flex items-center gap-2 text-pao-butter">
              <span aria-hidden="true">✦</span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                Asesorías personalizadas
              </span>
            </div>
            <h2 className="font-pao-display text-4xl leading-[1.05] text-pao-butter sm:text-5xl lg:text-6xl">
              <span className="pao-advisory-title-mask">
                <span className="pao-advisory-title-reveal">
                  Construyamos{" "}
                  <br className="hidden sm:block" />
                  nuevas posibilidades.
                </span>
              </span>
            </h2>
          </div>
          <div className="col-span-12 flex justify-start text-pao-butter lg:col-span-3 lg:justify-end">
            <BrandStar className="pao-advisory-star h-14 w-9" />
          </div>
        </div>

        <div className="grid grid-cols-12 items-center gap-8">
          <div className="col-span-12 flex flex-col gap-6 lg:col-span-5">
            <p className="pao-advisory-lead max-w-prose font-pao-display text-2xl text-pao-butter">
              Ideas, experiencias y estrategias para dar el siguiente paso.
            </p>

            <p className="pao-advisory-description max-w-prose font-pao-body text-lg text-pao-ivory/90">
              Un espacio para compartir conocimientos, resolver tus dudas y
              acompañarte a transformar tus ideas en nuevas oportunidades.
            </p>

            <p className="pao-advisory-note font-pao-body text-xs font-semibold uppercase tracking-[0.2em] text-pao-butter/90">
              Sesiones virtuales y presenciales
            </p>

            <div className="pao-advisory-cta-entry pt-1">
              <a
                href="/asesorias"
                className="pao-advisory-cta inline-flex items-center justify-center gap-2 rounded-sm bg-pao-butter px-6 py-4 font-pao-body text-sm font-semibold text-pao-wine transition-colors hover:bg-pao-butter/90"
              >
                <span>Explora mis asesorías <span className="pao-advisory-cta-arrow">↗</span></span>
              </a>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <div className="pao-advisory-photo bg-pao-ivory p-[6px] shadow-[0_20px_44px_-12px_rgba(0,0,0,0.38),0_4px_12px_-2px_rgba(0,0,0,0.22)]">
              <div className="aspect-[16/10] w-full overflow-hidden bg-pao-ink">
                <div className="pao-advisory-photo-zoom h-full w-full">
                  <PaoImage
                    src="/pao/advisory-laptop.jpg"
                    alt="Paola Barzallo trabajando con su laptop y libreta en una terraza de café"
                    className="h-full w-full scale-110 object-cover"
                    sizes="(min-width: 1024px) 54vw, 100vw"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
