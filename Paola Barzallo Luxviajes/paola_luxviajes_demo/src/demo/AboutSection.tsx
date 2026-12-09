import { PaoImage } from "@/components/PaoImage";

import { useSectionReveal } from "./useSectionReveal";

export function AboutSection() {
  const reveal = useSectionReveal();

  return (
    <section
      ref={reveal.ref}
      id="sobre-mi"
      className={`pao-about-section w-full scroll-mt-20 bg-pao-ivory py-16 text-pao-ink sm:py-20 lg:py-24 ${
        reveal.revealed ? "pao-is-revealed" : ""
      } ${reveal.inView ? "pao-in-view" : ""}`}
    >
      <div className="pao-about-grid mx-auto grid w-full max-w-7xl grid-cols-12 items-center gap-6 px-6">
        <div className="pao-about-media relative col-span-12 pb-8 pr-8 lg:col-span-6">
          <div className="pao-about-photo aspect-[3/4] w-full overflow-hidden bg-pao-surface-low">
            <PaoImage
              src="/pao/about-newyork.jpg"
              alt="Paola Barzallo frente a The Vessel en Nueva York"
              className="h-full w-full scale-105 object-cover object-center"
              style={{ filter: "saturate(0.84) sepia(0.08)" }}
              sizes="(min-width: 1024px) 42vw, 100vw"
              loading="lazy"
            />
          </div>

          <div className="pao-about-secondary absolute bottom-0 right-0 h-56 w-44 overflow-hidden border-4 border-pao-ivory bg-pao-surface sm:h-72 sm:w-56 md:-right-7 md:h-80 md:w-64">
            <PaoImage
              src="/pao/about-dunes.jpg"
              alt="Paola Barzallo sentada en las dunas del desierto al atardecer"
              className="h-full w-full object-cover object-center"
              sizes="(min-width: 1024px) 20vw, 38vw"
              loading="lazy"
            />
          </div>

          <div
            className="pao-about-stamp absolute -left-6 -top-6 hidden h-28 w-28 items-center justify-center rounded-full border border-pao-wine/20 bg-pao-butter text-pao-wine sm:flex"
            aria-hidden="true"
          >
            <svg viewBox="0 0 120 120" className="h-full w-full p-1">
              <defs>
                <path
                  id="pao-about-stamp"
                  d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                />
              </defs>
              <g className="pao-about-stamp-ring">
                <text
                  fill="#390C0E"
                  fontSize="8.5"
                  fontWeight="600"
                  letterSpacing="1.2"
                  fontFamily="Manrope, sans-serif"
                >
                  <textPath href="#pao-about-stamp">
                    VIAJES · HISTORIAS · RECOMENDACIONES
                  </textPath>
                </text>
              </g>
              <text
                x="60"
                y="66"
                textAnchor="middle"
                fill="#390C0E"
                fontSize="18"
                fontFamily="Fraunces, serif"
              >
                ✳
              </text>
            </svg>
          </div>
        </div>

        <div className="pao-about-copy col-span-12 flex flex-col gap-6 lg:col-span-6 lg:col-start-7 lg:pl-6">
          <div className="pao-about-label flex items-center gap-2 border-b border-pao-wine/20 pb-2 text-pao-wine">
            <span aria-hidden="true">✦</span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
              Sobre mí
            </span>
          </div>

          <h2 className="pao-about-title font-pao-display text-5xl leading-[1.05] text-pao-wine sm:text-6xl lg:text-[4.4rem]">
            ¡Hola, soy Pao!
          </h2>

          <p className="pao-about-description max-w-prose font-pao-body text-lg leading-7 text-pao-ink">
            Soy emprendedora, viajera y curiosa por naturaleza. Creo en las
            experiencias que nos transforman, en las ideas que se convierten en
            oportunidades y en disfrutar cada paso del camino.
          </p>

          <div className="pt-1">
            <a
              href="/sobre-mi"
              className="pao-about-link inline-flex items-center gap-2 border-b border-pao-wine pb-1 text-sm font-semibold text-pao-wine"
            >
              <span>Conoce un poquito más de mí <span className="pao-about-link-arrow">↗</span></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
