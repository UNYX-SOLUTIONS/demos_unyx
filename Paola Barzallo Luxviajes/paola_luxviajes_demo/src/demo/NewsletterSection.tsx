import { useSectionReveal } from "./useSectionReveal";

export function NewsletterSection() {
  const reveal = useSectionReveal();

  return (
    <section
      ref={reveal.ref}
      id="newsletter"
      className={`pao-newsletter-section w-full border-t border-pao-wine/15 bg-pao-butter py-16 text-pao-wine sm:py-20 lg:py-24 ${
        reveal.revealed ? "pao-is-revealed" : ""
      }`}
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-12 items-center gap-8 px-6">
        <div className="col-span-12 flex flex-col gap-4 lg:col-span-7">
          <div className="pao-newsletter-eyebrow flex items-center gap-2">
            <span aria-hidden="true">✦</span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
              Cartas desde el camino
            </span>
          </div>
          <h2 className="pao-newsletter-title font-pao-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            <span className="pao-newsletter-title-mask">
              <span className="pao-newsletter-title-reveal">
                Let&apos;s keep in touch.
              </span>
            </span>
          </h2>
          <p className="pao-newsletter-description max-w-lg font-pao-body text-lg text-pao-wine/90">
            Destinos, inspiración, recursos y novedades directamente en tu
            correo.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <form
            onSubmit={(event) => event.preventDefault()}
            className="pao-newsletter-form flex w-full flex-col gap-2 rounded-sm border border-pao-wine/20 bg-pao-ivory p-2 sm:flex-row sm:items-center"
          >
            <label className="sr-only" htmlFor="pao-newsletter-email">
              Correo electrónico
            </label>
            <input
              id="pao-newsletter-email"
              type="email"
              required
              placeholder="tu@correo.com"
              className="min-w-0 flex-1 bg-transparent px-4 py-4 font-pao-body text-base text-pao-ink outline-none placeholder:text-pao-muted/60"
            />
            <button
              type="submit"
              className="pao-newsletter-submit inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-pao-wine px-6 py-4 font-pao-body text-sm font-semibold text-white transition-colors hover:bg-pao-wine/90"
            >
              <span>Suscribirme <span className="pao-newsletter-submit-arrow">↗</span></span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
