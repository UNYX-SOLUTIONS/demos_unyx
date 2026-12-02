import { Badge, Eyebrow } from "./ui";
import { BookingMockup, BrandHomeMockup, StoreMockup } from "./Mockups";

const pillars = [
  {
    title: "Inicio editorial",
    detail: "Tu historia y tu propuesta de valor como eje de la marca.",
  },
  {
    title: "Catálogo integrado",
    detail: "Guías en PDF con fichas, carrito y pago electrónico.",
  },
  {
    title: "Reserva guiada",
    detail: "Servicio, modalidad y horario disponible antes de pagar.",
  },
];

export function Experience() {
  return (
    <section
      id="experiencia"
      className="relative scroll-mt-24 overflow-hidden bg-sand-100 py-16 sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-clay-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>La experiencia</Eyebrow>
            <h2 className="mt-3 max-w-[18ch] font-display text-3xl font-bold leading-[1.06] tracking-tight text-slate-950 sm:text-4xl lg:text-[2.85rem]">
              Así podría verse tu marca
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-700 sm:text-base">
              Una vista conceptual de la experiencia editorial, el catálogo y la
              reserva de asesorías. La identidad definitiva y los colores los
              entrega Paola.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <Badge tone="warm">Mockups conceptuales</Badge>
            <p className="max-w-xs text-[11px] leading-relaxed text-slate-600 lg:text-right">
              Paleta provisional solo para ilustración. Fotografías de Paola;
              la identidad definitiva se ajustará a su marca. No se diseña
              logotipo.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <BrandHomeMockup />
          </div>
          <div className="grid gap-5 lg:col-span-5">
            <StoreMockup />
            <BookingMockup />
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {pillars.map((pillar, index) => (
            <div
              key={pillar.title}
              className="rounded-xl border border-clay-500/15 bg-white/60 p-4 backdrop-blur"
            >
              <span className="font-editorial text-lg text-clay-600">
                0{index + 1}
              </span>
              <p className="mt-1 font-display text-sm font-bold text-slate-900">
                {pillar.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
