import { PaoImage } from "@/components/PaoImage";

import { useSectionReveal } from "./useSectionReveal";

export function FeaturedGuideSection() {
  const reveal = useSectionReveal();

  return (
    <section
      ref={reveal.ref}
      id="producto-destacado"
      className={`pao-featured-section w-full scroll-mt-20 overflow-hidden bg-pao-butter py-16 text-pao-wine sm:py-20 lg:py-24 ${
        reveal.revealed ? "pao-is-revealed" : ""
      } ${reveal.inView ? "pao-in-view" : ""}`}
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-12 items-center gap-8 px-6">
        <div className="col-span-12 flex flex-col gap-6 lg:col-span-5">
          <div className="pao-featured-eyebrow flex items-center gap-2 border-b border-pao-wine/20 pb-2">
            <span aria-hidden="true">✦</span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
              Guía destacada
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="pao-featured-title font-pao-display text-4xl leading-[0.95] sm:text-5xl lg:text-6xl">
              <span className="pao-featured-title-line">
                <span className="pao-featured-title-mask">
                  <span className="pao-featured-title-reveal pao-featured-title-reveal--first">New York</span>
                </span>
              </span>
              <span className="pao-featured-title-line">
                <span className="pao-featured-title-mask">
                  <span className="pao-featured-title-reveal pao-featured-title-reveal--second">Travel Guide</span>
                </span>
              </span>
            </h2>
            <div className="flex max-w-prose flex-col gap-3">
              <p className="pao-featured-subtitle font-pao-display text-2xl">
                Nueva York, a tu manera.
              </p>
              <p className="pao-featured-description font-pao-body text-lg text-pao-wine/90">
                Rincones especiales, recomendaciones y experiencias para
                organizar tu viaje y disfrutar la ciudad a tu propio ritmo.
              </p>
            </div>
          </div>

          <div className="pao-featured-meta grid grid-cols-2 gap-4 border-y border-pao-wine/20 py-4">
            <div className="pao-featured-meta-item flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-wider opacity-75">
                Edición
              </span>
              <span className="font-pao-body text-base font-semibold">
                SoHo · West Village · Uptown
              </span>
            </div>
            <div className="pao-featured-meta-item flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-wider opacity-75">
                Formato
              </span>
              <span className="font-pao-body text-base font-semibold">
                Guía digital en PDF
              </span>
            </div>
          </div>

          <div className="pao-featured-cta-entry pt-1">
            <a
              href="/shop/new-york-travel-guide"
              className="pao-featured-cta inline-flex items-center justify-center gap-2 rounded-sm bg-pao-wine px-6 py-4 font-pao-body text-sm font-semibold text-white transition-colors hover:bg-pao-wine/90"
            >
              <span>Explora la guía <span className="pao-featured-cta-arrow">↗</span></span>
            </a>
          </div>
        </div>

        <div className="col-span-12 py-4 lg:col-span-6 lg:col-start-7">
          <div className="pao-featured-photo relative bg-pao-ivory p-[7px] shadow-[0_18px_42px_-12px_rgba(57,12,14,0.16),0_4px_12px_-2px_rgba(57,12,14,0.06)]">
            <div className="pao-washi-top" aria-hidden="true" />
            <div className="aspect-[4/3] w-full overflow-hidden bg-pao-ivory">
              <PaoImage
                src="/pao/featured-newyork-guide.jpg"
                alt="Tablet mostrando la portada digital de New York Travel Guide por Pao Barzallo"
                className="h-full w-full object-cover"
                sizes="(min-width: 1024px) 46vw, 100vw"
                loading="lazy"
              />
            </div>
            <div className="pao-washi-bottom" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
