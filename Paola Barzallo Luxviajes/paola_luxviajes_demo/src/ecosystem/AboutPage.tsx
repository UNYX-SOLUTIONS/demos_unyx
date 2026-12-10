import { PaoImage } from "@/components/PaoImage";

import { ArrowLink, PrimaryLink, SectionLabel } from "./ui";

const facets = [
  {
    title: "La viajera",
    text: "Le gusta descubrir destinos, culturas y detalles que no aparecen en las guías. Viajar es, para ella, una forma de ampliar la mirada y volver con nuevas preguntas.",
    image: "/pao/about-dunes.jpg",
    aspect: "aspect-[4/5]",
    offset: "",
    alt: "Paola Barzallo en las dunas al atardecer",
  },
  {
    title: "La emprendedora",
    text: "Su formación en gestión empresarial y marketing se encuentra con una manera cercana de construir: observar, probar, ordenar ideas y convertir oportunidades en proyectos.",
    image: "/pao/advisory-laptop.jpg",
    aspect: "aspect-[4/3]",
    offset: "md:pt-12",
    alt: "Paola Barzallo trabajando en su laptop",
  },
  {
    title: "La mujer detrás de la marca",
    text: "Una vida hecha de aprendizajes, vínculos, rutinas y libertad. La marca también es un espacio para compartir lo cotidiano y recordar que la vida sucede en el camino.",
    image: "/pao/journal-03-matcha.jpg",
    aspect: "aspect-square",
    offset: "md:pt-4",
    alt: "Escritorio creativo con libreta y matcha",
  },
];

export function AboutPage() {
  return (
    <div>
      <section className="px-6 py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-12 items-center gap-10">
          <div className="pao-reveal-group col-span-12 lg:col-span-7">
            <SectionLabel>Mi historia</SectionLabel>
            <h1 className="mt-5 max-w-4xl font-pao-display text-5xl leading-[0.98] text-pao-wine sm:text-6xl lg:text-[5.2rem]">
              Una vida llena de posibilidades.
            </h1>
            <p className="mt-6 max-w-xl font-pao-body text-base leading-7 text-pao-muted sm:text-lg">
              Soy Paola Barzallo: ingeniera, magíster en marketing y negocios,
              emprendedora y fundadora de Luxviajes. Este es un espacio para
              compartir lo que aprendo mientras viajo, construyo y vivo.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <PrimaryLink href="/asesorias">Explora mis asesorías</PrimaryLink>
              <ArrowLink href="/shop">Descubre la tienda</ArrowLink>
            </div>
            <p className="mt-8 max-w-md font-pao-body text-xs leading-5 text-pao-muted/75">
              Texto de demostración. La biografía extensa será incorporada y
              aprobada antes de la publicación.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <div className="pao-reveal pao-reveal--right relative mx-auto max-w-md lg:ml-auto">
              <div className="bg-pao-surface p-2 shadow-[0_20px_50px_-24px_rgba(57,12,14,0.35)]">
                <PaoImage
                  src="/pao/about-newyork.jpg"
                  alt="Paola Barzallo frente a The Vessel en Nueva York"
                  className="aspect-[4/5] w-full object-cover"
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute -right-4 -top-5 font-pao-display text-4xl text-pao-wine/65"
              >
                ✦
              </span>
              <p className="mt-3 text-right font-pao-body text-[11px] uppercase tracking-[0.16em] text-pao-muted">
                Nueva York · Mirada personal
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-pao-wine/15 bg-pao-surface-low px-6 py-14 sm:py-18 lg:py-20">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-12 items-start gap-10">
          <div className="col-span-12 lg:col-span-5">
            <div className="pao-reveal pao-reveal--left relative">
              <PaoImage
                src="/pao/about-dunes.jpg"
                alt="Paola Barzallo sentada en las dunas del desierto"
                className="aspect-[3/4] w-full max-w-md object-cover"
                sizes="(min-width: 1024px) 32vw, 100vw"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -right-3 hidden max-w-[13rem] bg-pao-butter p-5 sm:block lg:-right-8">
                <span className="font-pao-display text-xl leading-tight text-pao-wine">
                  “Viajar también es una manera de volver a una misma.”
                </span>
              </div>
            </div>
          </div>
          <div className="pao-reveal-group col-span-12 lg:col-span-6 lg:col-start-7">
            <SectionLabel>Un camino que se construye</SectionLabel>
            <h2 className="mt-4 font-pao-display text-4xl leading-tight text-pao-wine sm:text-5xl">
              La persona detrás de las historias.
            </h2>
            <div className="mt-6 space-y-5 font-pao-body text-base leading-7 text-pao-muted">
              <p>
                Mi historia se mueve entre los viajes, los negocios y las
                pequeñas cosas que hacen que una vida se sienta propia. Me
                interesa descubrir lugares, pero también las ideas, las personas
                y los procesos que nos transforman.
              </p>
              <p>
                Durante los últimos años he aprendido que emprender no es solo
                tener una idea: es ordenarla, darle tiempo y animarse a
                compartirla. Esa mirada acompaña también mis asesorías y los
                recursos que comparto.
              </p>
              <p>
                Aquí encontrarás una versión cercana de ese recorrido: destinos,
                aprendizajes, recomendaciones y herramientas para que tú también
                puedas construir tu próximo paso.
              </p>
            </div>
            <p className="mt-7 border-l border-pao-wine/25 pl-4 font-pao-body text-xs leading-5 text-pao-muted/80">
              Texto provisional de demostración. No incluye fechas,
              certificaciones ni reconocimientos hasta contar con la información
              verificada.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-14 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-7xl">
          <div className="pao-reveal max-w-2xl">
            <SectionLabel>Las distintas facetas de Pao</SectionLabel>
            <h2 className="mt-4 font-pao-display text-4xl leading-tight text-pao-wine sm:text-5xl">
              Tres maneras de mirar el mismo camino.
            </h2>
          </div>

          <div className="pao-reveal-group mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
            {facets.map((facet, index) => (
              <article key={facet.title} className={facet.offset}>
                <div className="overflow-hidden bg-pao-surface-low">
                  <PaoImage
                    src={facet.image}
                    alt={facet.alt}
                    className={`${facet.aspect} w-full object-cover`}
                    sizes="(min-width: 768px) 30vw, 100vw"
                    loading="lazy"
                  />
                </div>
                <div className="mt-5 flex items-start gap-4 border-t border-pao-wine/15 pt-4">
                  <span className="font-pao-body text-xs font-semibold text-pao-muted">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-pao-display text-3xl leading-tight text-pao-wine">
                      {facet.title}
                    </h3>
                    <p className="mt-3 font-pao-body text-sm leading-6 text-pao-muted">
                      {facet.text}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-pao-wine px-6 py-14 text-pao-ivory sm:py-20">
        <div className="pao-reveal-group mx-auto grid w-full max-w-7xl grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-5">
            <SectionLabel tone="butter">Trayectoria</SectionLabel>
            <h2 className="mt-4 font-pao-display text-4xl leading-tight text-pao-butter sm:text-5xl">
              Formación y experiencia, sin perder la cercanía.
            </h2>
            <p className="mt-5 max-w-md font-pao-body text-sm leading-6 text-pao-ivory/75">
              La autoridad también puede ser amable. Esta trayectoria es parte
              del punto de vista que comparto, no una hoja de vida.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <ul className="pao-reveal-group divide-y divide-pao-ivory/15 border-y border-pao-ivory/15">
              {[
                ["Ingeniería en Gestión Empresarial", "Base estratégica y de gestión."],
                ["Magíster en Marketing y Negocios", "Mirada de marca, mercado y crecimiento."],
                ["Emprendedora", "Aprender haciendo, con curiosidad y constancia."],
                ["Fundadora de Luxviajes", "Viajes como punto de encuentro y posibilidad."],
              ].map(([title, detail], index) => (
                <li key={title} className="grid grid-cols-[2rem_1fr] gap-4 py-5">
                  <span className="font-pao-body text-xs text-pao-butter/60">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-pao-display text-2xl leading-tight text-pao-butter">
                      {title}
                    </h3>
                    <p className="mt-1 font-pao-body text-sm text-pao-ivory/70">
                      {detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-pao-butter px-6 py-14 text-pao-wine sm:py-20">
        <div className="pao-reveal-group mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionLabel>Sigamos conversando</SectionLabel>
            <h2 className="mt-4 font-pao-display text-4xl leading-tight sm:text-5xl">
              Tu próxima posibilidad también puede empezar con una conversación.
            </h2>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <PrimaryLink href="/asesorias">Explora mis asesorías</PrimaryLink>
            <ArrowLink href="/shop">Descubre la tienda</ArrowLink>
          </div>
        </div>
      </section>
    </div>
  );
}
