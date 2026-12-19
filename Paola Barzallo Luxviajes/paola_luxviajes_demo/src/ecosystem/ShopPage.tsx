import { useState } from "react";

import type { Advisory } from "./data";
import {
  products,
  shopCategories,
  visaAdvisories,
  type ProductCategory,
  type ShopCategoryId,
} from "./data";
import { BookingModal } from "./BookingModal";
import {
  ArrowLink,
  EmptyState,
  PageIntro,
  ProductCard,
} from "./ui";
import { VisaAdvisoryCard } from "./VisaAdvisoryCard";

type ShopPageProps = {
  category?: string;
};

export function ShopPage({ category = "todos" }: ShopPageProps) {
  const [selectedVisa, setSelectedVisa] = useState<Advisory | null>(null);

  const activeCategory = shopCategories.find(
    (entry) => entry.id === category
  )?.id as ShopCategoryId | undefined;
  const current: ShopCategoryId = activeCategory ?? "todos";
  const availableVisaServices = visaAdvisories
    .filter(
      (advisory) =>
        advisory.active && advisory.availability === "available"
    )
    .sort((a, b) => a.order - b.order);
  const visibleProducts =
    current === "todos"
      ? products
      : current === "visas"
        ? []
        : products.filter(
            (product) => product.category === (current as ProductCategory)
          );
  const visibleVisaServices =
    current === "todos" || current === "visas" ? availableVisaServices : [];
  const selectionCount = visibleProducts.length + visibleVisaServices.length;
  const emptySelection = selectionCount === 0;

  return (
    <>
      <div className="px-6 py-14 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-7xl">
          <div className="pao-reveal-group flex flex-col justify-between gap-8 border-b border-pao-wine/15 pb-8 md:flex-row md:items-end">
            <PageIntro
              label="The Pao Shop"
              title="Para tu próxima aventura."
              description="Guías, recursos y esenciales elegidos para acompañarte a descubrir el mundo a tu manera. Los productos físicos llegarán en una próxima etapa."
            />
            <ArrowLink href="/asesorias" className="self-start md:self-auto">
              ¿Necesitas una asesoría?
            </ArrowLink>
          </div>

          <div className="pao-reveal mt-6 flex gap-2 overflow-x-auto pb-2">
            {shopCategories.map((entry) => {
              const active = entry.id === current;
              const href =
                entry.id === "todos"
                  ? "/shop"
                  : `/shop?categoria=${entry.id}`;

              return (
                <a
                  key={entry.id}
                  href={href}
                  className={`shrink-0 rounded-full border px-4 py-2 font-pao-body text-xs font-semibold transition-colors ${
                    active
                      ? "border-pao-wine bg-pao-wine text-white"
                      : "border-pao-wine/20 text-pao-wine hover:border-pao-wine/55 hover:bg-pao-butter/35"
                  }`}
                >
                  {entry.label}
                  {entry.status && (
                    <span className="ml-2 opacity-60">· {entry.status}</span>
                  )}
                </a>
              );
            })}
          </div>

          <div className="pao-reveal mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="font-pao-body text-xs text-pao-muted">
              {selectionCount} productos y servicios en esta selección
            </p>
            <p className="font-pao-body text-xs text-pao-muted/75">
              Precios y productos de demostración · Sujetos a confirmación
            </p>
          </div>

          <div className="mt-8">
            <div
              key={current}
              className="pao-shop-results grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
            >
              {!emptySelection ? (
                <>
                  {visibleProducts.map((product) => (
                    <ProductCard key={product.slug} product={product} />
                  ))}
                  {visibleVisaServices.map((advisory) => (
                    <VisaAdvisoryCard
                      key={advisory.id}
                      advisory={advisory}
                      variant="catalog"
                      onBook={setSelectedVisa}
                    />
                  ))}
                </>
              ) : (
                <div className="sm:col-span-2 lg:col-span-3">
                  <EmptyState
                    title="Estamos preparando nuevos recursos para ti."
                    description="Esta categoría todavía no tiene productos disponibles. Mientras tanto, puedes explorar las guías de viaje o conocer las asesorías personalizadas."
                    href="/shop?categoria=guias"
                    label="Explorar guías"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="pao-reveal-group mt-16 grid grid-cols-12 items-end gap-8 border-t border-pao-wine/15 pt-8">
            <div className="col-span-12 md:col-span-8">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-pao-wine">
                Nota de la tienda
              </span>
              <p className="mt-3 max-w-2xl font-pao-display text-2xl leading-snug text-pao-wine sm:text-3xl">
                Cada producto nace de una mirada editorial y personal. No
                encontrarás un catálogo infinito, sino una selección cuidada.
              </p>
            </div>
            <div className="col-span-12 flex md:col-span-4 md:justify-end">
              <ArrowLink href="/asesorias">Conoce las asesorías</ArrowLink>
            </div>
          </div>
        </div>
      </div>

      {selectedVisa && (
        <BookingModal
          advisory={selectedVisa}
          open
          onClose={() => setSelectedVisa(null)}
        />
      )}
    </>
  );
}
