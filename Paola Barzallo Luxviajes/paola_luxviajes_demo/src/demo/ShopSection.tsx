import { PaoImage } from "@/components/PaoImage";

import { useSectionReveal } from "./useSectionReveal";

export function ShopSection() {
  const reveal = useSectionReveal();

  return (
    <section
      ref={reveal.ref}
      id="shop"
      className={`pao-shop-section w-full scroll-mt-20 bg-pao-surface py-16 text-pao-ink sm:py-20 lg:py-24 ${
        reveal.revealed ? "pao-is-revealed" : ""
      } ${reveal.inView ? "pao-in-view" : ""}`}
    >
      <div className="pao-shop-shell mx-auto flex w-full max-w-7xl flex-col gap-8 px-6">
        <div className="pao-shop-head grid grid-cols-12 items-end gap-6 border-b border-pao-wine/15 pb-8">
          <div className="col-span-12 flex flex-col gap-2 lg:col-span-7">
            <div className="pao-shop-eyebrow flex items-center gap-2 text-pao-wine">
              <span aria-hidden="true">✦</span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                Shop
              </span>
            </div>
            <h2 className="pao-shop-title font-pao-display text-4xl leading-[1.05] text-pao-wine sm:text-5xl lg:text-6xl">
              Para tu próxima aventura.
            </h2>
          </div>

          <div className="col-span-12 flex flex-col gap-4 lg:col-span-5 lg:items-end lg:text-right">
            <p className="pao-shop-intro max-w-md font-pao-body text-lg text-pao-muted">
              Guías, recursos y esenciales para descubrir el mundo a tu manera
            </p>
            <a
              href="/shop"
              className="pao-shop-head-link pao-shop-link inline-flex items-center gap-2 border-b border-pao-wine pb-1 text-sm font-semibold text-pao-wine"
            >
              <span>Explora la tienda <span className="pao-shop-link-arrow">↗</span></span>
            </a>
          </div>
        </div>

        <div className="pao-shop-grid grid grid-cols-12 items-stretch gap-8">
          <a
            href="/shop?categoria=guias"
            className="pao-shop-main group col-span-12 flex flex-col overflow-hidden rounded-sm bg-pao-ivory transition-colors hover:bg-pao-butter lg:col-span-7"
          >
            <div className="pao-shop-main-media relative aspect-[4/5] w-full overflow-hidden bg-pao-surface-low">
              <PaoImage
                src="/pao/shop-travel-guides.jpg"
                alt="Travel Guides — Guías digitales de viaje"
                className="pao-shop-image h-full w-full object-cover"
                sizes="(min-width: 1024px) 45vw, (min-width: 768px) 65vw, 100vw"
                loading="lazy"
              />
              <span className="pao-shop-badge absolute right-4 top-4 rounded-sm bg-pao-wine px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-pao-butter">
                Disponible
              </span>
            </div>
            <div className="pao-shop-main-copy flex flex-1 flex-col justify-between gap-4 p-6 sm:p-8">
              <div className="flex flex-col gap-1">
                <h3 className="font-pao-display text-4xl text-pao-wine sm:text-5xl">
                  Travel Guides
                </h3>
                <p className="font-pao-body text-lg text-pao-muted">
                  Guías digitales para descubrir nuevos destinos y vivir
                  experiencias auténticas
                </p>
              </div>
              <span className="pao-shop-link inline-flex items-center gap-2 border-b border-pao-wine pb-1 text-sm font-semibold text-pao-wine">
                <span>Explorar guías <span className="pao-shop-link-arrow">↗</span></span>
              </span>
            </div>
          </a>

          <div className="pao-shop-side col-span-12 flex flex-col justify-between gap-8 lg:col-span-5">
            <article className="pao-shop-card group flex flex-1 flex-col overflow-hidden rounded-sm bg-pao-wine text-white">
              <div className="pao-shop-card-media relative aspect-[4/3] w-full overflow-hidden bg-pao-surface-low">
                <PaoImage
                  src="/pao/shop-travel-essentials.jpg"
                  alt="Travel Essentials — Bolsos y accesorios de viaje"
                  className="pao-shop-image h-full w-full object-cover"
                  sizes="(min-width: 1024px) 24vw, (min-width: 768px) 33vw, 50vw"
                  loading="lazy"
                />
                <span className="pao-shop-badge absolute right-4 top-4 rounded-sm bg-pao-wine px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-pao-butter">
                  Próximamente
                </span>
              </div>
              <div className="pao-shop-card-copy flex flex-1 flex-col justify-center gap-1 p-6">
                <h3 className="font-pao-display text-3xl text-white">
                  Travel Essentials
                </h3>
                <p className="font-pao-body text-base text-pao-ivory">
                  Bolsos y accesorios para acompañarte en cada aventura
                </p>
              </div>
            </article>

            <article className="pao-shop-card group flex flex-1 flex-col overflow-hidden rounded-sm bg-pao-butter text-pao-wine">
              <div className="pao-shop-card-media relative aspect-[4/3] w-full overflow-hidden bg-pao-surface-low">
                <PaoImage
                  src="/pao/shop-everyday-lifestyle.jpg"
                  alt="Everyday Lifestyle — Termos y productos de uso cotidiano"
                  className="pao-shop-image h-full w-full object-cover"
                  sizes="(min-width: 1024px) 24vw, (min-width: 768px) 33vw, 50vw"
                  loading="lazy"
                />
                <span className="pao-shop-badge absolute right-4 top-4 rounded-sm bg-pao-wine px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-pao-butter">
                  Próximamente
                </span>
              </div>
              <div className="pao-shop-card-copy flex flex-1 flex-col justify-center gap-1 p-6">
                <h3 className="font-pao-display text-3xl text-pao-wine">
                  Everyday Lifestyle
                </h3>
                <p className="font-pao-body text-base text-pao-wine/85">
                  Pequeños esenciales para disfrutar el día a día
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
