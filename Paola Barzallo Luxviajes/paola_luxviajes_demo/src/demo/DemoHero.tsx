import { PaoImage } from "@/components/PaoImage";

import { BrandStar } from "./BrandStar";

export function DemoHero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] w-full flex-col justify-start overflow-hidden bg-pao-wine pb-8 pt-24 lg:justify-center"
    >
      <PaoImage
        src="/pao/hero-cafe.jpg"
        alt="Paola Barzallo en un retrato cálido de cafetería"
        className="pao-hero-photo pointer-events-none select-none"
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        fade={false}
      />

      <div className="relative z-10 w-full px-6 lg:px-0">
        <div className="pao-hero-content flex flex-col items-start gap-6">
          <div className="pao-hero-wordmark relative w-full">
            <h1 className="pao-hero-title font-pao-display text-pao-butter">
              <span className="pao-title-line">
                <span className="pao-title-mask">
                  <span className="pao-title-reveal pao-title-reveal--first">Pao</span>
                </span>
              </span>
              <span className="pao-title-line">
                <span className="pao-title-mask">
                  <span className="pao-title-reveal pao-title-reveal--second">Barzall</span>
                </span><span className="pao-final-o"><span className="pao-title-mask"><span className="pao-title-reveal pao-title-reveal--second">o</span></span><span className="pao-hero-star"><span className="pao-hero-star-motion"><BrandStar className="h-14 w-9 text-pao-butter" /></span></span></span><span className="pao-title-mask"><span className="pao-title-reveal pao-title-reveal--second">.</span></span>
              </span>
            </h1>
          </div>

          <p className="pao-hero-description max-w-md font-pao-body text-2xl font-normal text-pao-ivory">
            Viajes, negocios y una vida llena de posibilidades.
          </p>

          <div className="pao-hero-cta-entry pt-1">
            <a
              href="#sobre-mi"
              className="pao-hero-cta inline-flex items-center justify-center gap-2 rounded-sm bg-pao-butter px-8 py-4 font-pao-body text-base font-semibold text-pao-wine hover:bg-pao-ivory"
            >
              <span>Descubre mi mundo <span className="pao-hero-cta-arrow">↗</span></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
