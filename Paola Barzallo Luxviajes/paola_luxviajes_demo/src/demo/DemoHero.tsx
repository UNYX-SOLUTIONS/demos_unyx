import { BrandStar } from "./BrandStar";

export function DemoHero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-pao-wine pb-8 pt-24 lg:min-h-[1024px]"
    >
      <img
        src="/pao/hero-cafe.jpg"
        alt="Paola Barzallo en un retrato cálido de cafetería"
        className="pao-hero-photo pointer-events-none absolute bottom-0 left-0 select-none"
      />

      <div
        className="absolute inset-0 z-[1] bg-gradient-to-t from-pao-wine via-pao-wine/35 to-transparent lg:hidden"
        aria-hidden="true"
      />

      <div className="absolute inset-x-0 bottom-0 z-[2] h-7 bg-pao-peach" aria-hidden="true" />

      <div className="relative z-10 w-full px-6 lg:px-0">
        <div className="pao-hero-content flex flex-col items-start gap-6">
          <div className="relative w-full">
            <h1 className="pao-hero-title font-pao-display text-pao-butter">
              Pao
              <br />
              Barzallo.
            </h1>
            <BrandStar className="absolute -top-3 right-0 h-14 w-9 text-pao-butter" />
          </div>

          <p className="max-w-md font-pao-body text-2xl font-normal text-pao-ivory">
            Viajes, negocios y una vida llena de posibilidades.
          </p>

          <div className="pt-1">
            <a
              href="#identidad"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-pao-butter px-8 py-4 font-pao-body text-base font-semibold text-pao-wine transition-colors hover:bg-pao-ivory"
            >
              Descubre mi mundo ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
