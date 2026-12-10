import { PaoImage } from "@/components/PaoImage";

import { advisories, advisoryFaqs } from "./data";
import {
  AdvisoryCard,
  ArrowLink,
  PrimaryLink,
  SectionLabel,
} from "./ui";

const steps = [
  {
    title: "Elige tu asesoría",
    text: "Encuentra el espacio que mejor se adapte a lo que quieres trabajar.",
  },
  {
    title: "Selecciona fecha y horario",
    text: "Revisa la disponibilidad y elige el momento que funcione para ti.",
  },
  {
    title: "Confirma tu reserva",
    text: "Completa tus datos y el pago para dejar tu sesión reservada.",
  },
  {
    title: "Nos encontramos",
    text: "Recibirás la información de acceso o ubicación antes de la sesión.",
  },
];

export function AdvisoryPage() {
  return (
    <div>
      <section className="bg-pao-wine px-6 py-14 text-pao-ivory sm:py-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-12 items-center gap-10">
          <div className="pao-reveal-group col-span-12 lg:col-span-7">
            <SectionLabel tone="butter">Asesorías personalizadas</SectionLabel>
            <h1 className="mt-5 max-w-4xl font-pao-display text-5xl leading-[0.98] text-pao-butter sm:text-6xl lg:text-[5.2rem]">
              Construyamos nuevas posibilidades.
            </h1>
            <p className="mt-6 max-w-xl font-pao-body text-base leading-7 text-pao-ivory/80 sm:text-lg">
              Conversaciones cercanas para ordenar ideas, tomar decisiones y
              avanzar con más claridad. Un espacio para tu negocio, tu marca
              personal o tu próximo viaje.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <PrimaryLink href="#asesorias-disponibles" tone="butter">
                Ver asesorías
              </PrimaryLink>
              <span className="font-pao-body text-xs text-pao-ivory/65">
                Sesiones virtuales y presenciales · Cupos demostrativos
              </span>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <div className="pao-reveal pao-reveal--right relative mx-auto max-w-md p-2 lg:ml-auto">
              <div className="border border-pao-butter/30 p-2">
                <PaoImage
                  src="/pao/advisory-laptop.jpg"
                  alt="Paola Barzallo trabajando con su laptop"
                  className="aspect-[4/5] w-full object-cover"
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute -right-4 -top-6 font-pao-display text-4xl text-pao-butter"
              >
                ✦
              </span>
            </div>
          </div>
        </div>
      </section>

      <section
        id="asesorias-disponibles"
        className="scroll-mt-24 px-6 py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="pao-reveal-group flex flex-col justify-between gap-6 border-b border-pao-wine/15 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <SectionLabel>Formas de acompañarte</SectionLabel>
              <h2 className="mt-4 font-pao-display text-4xl leading-tight text-pao-wine sm:text-5xl">
                Una conversación puede abrir un camino.
              </h2>
            </div>
            <p className="max-w-sm font-pao-body text-xs leading-5 text-pao-muted">
              Los servicios y precios que ves son ejemplos de demostración. Cada
              detalle final será confirmado antes de habilitar las reservas.
            </p>
          </div>

          <div className="pao-reveal-group mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
            {advisories.map((advisory) => (
              <AdvisoryCard key={advisory.slug} advisory={advisory} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-pao-wine/15 bg-pao-surface-low px-6 py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl">
          <div className="pao-reveal-group grid grid-cols-12 items-end gap-6">
            <div className="col-span-12 md:col-span-7">
              <SectionLabel>Cómo funciona</SectionLabel>
              <h2 className="mt-4 font-pao-display text-4xl leading-tight text-pao-wine sm:text-5xl">
                Un proceso simple, de la idea a la sesión.
              </h2>
            </div>
            <p className="col-span-12 max-w-sm font-pao-body text-sm leading-6 text-pao-muted md:col-span-4 md:col-start-9">
              Queremos que reservar sea tan fácil como elegir un buen café. Sin
              vueltas innecesarias.
            </p>
          </div>

          <ol className="pao-reveal-group mt-10 grid grid-cols-1 gap-0 border-t border-pao-wine/15 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="border-b border-pao-wine/15 py-6 sm:px-5 sm:odd:border-r lg:border-r lg:border-b-0 lg:last:border-r-0"
              >
                <span className="font-pao-body text-xs font-semibold text-pao-muted">
                  0{index + 1}
                </span>
                <h3 className="mt-3 font-pao-display text-2xl leading-tight text-pao-wine">
                  {step.title}
                </h3>
                <p className="mt-2 font-pao-body text-sm leading-6 text-pao-muted">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 py-14 sm:py-20">
        <div className="pao-reveal-group mx-auto grid w-full max-w-7xl grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-4">
            <SectionLabel>Preguntas frecuentes</SectionLabel>
            <h2 className="mt-4 font-pao-display text-4xl leading-tight text-pao-wine">
              Lo que suele surgir antes de reservar.
            </h2>
            <p className="mt-4 font-pao-body text-sm leading-6 text-pao-muted">
              Si tu pregunta no aparece aquí, escríbenos a{" "}
              <a
                href="mailto:info@paobarzallo.com"
                className="underline underline-offset-4"
              >
                info@paobarzallo.com
              </a>
              .
            </p>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <div className="pao-reveal-group divide-y divide-pao-wine/15 border-y border-pao-wine/15">
              {advisoryFaqs.map((faq) => (
                <details key={faq.question} className="group py-4">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-pao-body text-sm font-semibold text-pao-wine">
                    {faq.question}
                    <span className="text-pao-muted transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl font-pao-body text-sm leading-6 text-pao-muted">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
            <div className="pao-reveal mt-8 flex flex-wrap gap-x-6 gap-y-3">
              <ArrowLink href="/demo#contacto">Hablemos</ArrowLink>
              <ArrowLink href="/shop">Descubre la tienda</ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
