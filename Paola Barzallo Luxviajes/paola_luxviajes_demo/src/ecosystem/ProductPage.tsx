import { useState } from "react";
import { Check } from "lucide-react";

import { PaoImage } from "@/components/PaoImage";

import { findProduct, formatPrice, products, shopFaqs } from "./data";
import { usePaoEcosystem } from "./store";
import {
  ArrowLink,
  EmptyState,
  PrimaryButton,
  ProductCard,
  SectionLabel,
  StatusBadge,
} from "./ui";

type ProductPageProps = {
  slug: string;
};

export function ProductPage({ slug }: ProductPageProps) {
  const product = findProduct(slug);
  const { addToCart, openCart, user } = usePaoEcosystem();
  const [selectedImage, setSelectedImage] = useState(product?.gallery?.[0] ?? product?.image);

  if (!product || !product.available || product.price === null) {
    return (
      <div className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <EmptyState
            title="Este producto todavía no está disponible."
            description="Estamos preparando nuevos recursos. Mientras tanto, puedes explorar las guías disponibles en la tienda."
            href="/shop"
            label="Volver a la tienda"
          />
        </div>
      </div>
    );
  }

  const gallery = product.gallery ?? [product.image];
  const price = product.price ?? 0;
  const related = products.filter(
    (item) => item.slug !== product.slug && item.upcoming
  );

  const addProduct = () => {
    addToCart({
      id: product.slug,
      kind: "product",
      title: product.name,
      subtitle: `${product.format} · Entrega por correo`,
      price,
      image: product.image,
    });
  };

  const handleAdd = () => {
    addProduct();
    openCart();
  };

  const handleBuy = () => {
    addProduct();
    window.location.assign("/checkout");
  };

  return (
    <div className="px-6 py-10 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-7xl">
        <div className="pao-reveal flex flex-wrap items-center gap-2 font-pao-body text-xs text-pao-muted">
          <a href="/shop" className="transition-colors hover:text-pao-wine">
            Shop
          </a>
          <span>/</span>
          <span>{product.categoryLabel}</span>
          <span>/</span>
          <span className="text-pao-wine">{product.name}</span>
        </div>

        <div className="pao-reveal-group mt-8 grid grid-cols-12 gap-8 lg:gap-12">
          <div className="col-span-12 lg:col-span-7">
            <div className="bg-pao-surface p-2 shadow-[0_20px_50px_-24px_rgba(57,12,14,0.35)]">
              <PaoImage
                src={selectedImage ?? product.image}
                alt={product.name}
                className="aspect-[4/3] w-full object-cover"
                sizes="(min-width: 1024px) 54vw, 100vw"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {gallery.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  aria-label={`Ver imagen ${index + 1}`}
                  aria-pressed={selectedImage === image}
                  onClick={() => setSelectedImage(image)}
                  className={`overflow-hidden border transition-opacity ${
                    selectedImage === image
                      ? "border-pao-wine"
                      : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  <PaoImage
                    src={image}
                    alt=""
                    className="aspect-[4/3] w-full object-cover"
                    sizes="(min-width: 1024px) 16vw, 30vw"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="border-t border-pao-wine/15 pt-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-pao-muted">
                  Formato
                </span>
                <p className="mt-2 font-pao-body text-sm text-pao-wine">
                  PDF digital · {product.format}
                </p>
              </div>
              <div className="border-t border-pao-wine/15 pt-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-pao-muted">
                  Entrega
                </span>
                <p className="mt-2 font-pao-body text-sm text-pao-wine">
                  Enlace o archivo enviado al correo de compra.
                </p>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-pao-muted">
                {product.categoryLabel}
              </span>
              <StatusBadge tone="positive">{product.badge}</StatusBadge>
            </div>
            <h1 className="mt-3 font-pao-display text-4xl leading-[1.02] text-pao-wine sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 font-pao-body text-base leading-7 text-pao-muted">
              {product.description}
            </p>
            <div className="mt-6 border-y border-pao-wine/15 py-4">
              <span className="font-pao-display text-3xl text-pao-wine">
                {formatPrice(price)}
              </span>
              <p className="mt-1 font-pao-body text-xs text-pao-muted">
                Precio demostrativo · Producto digital
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <PrimaryButton className="w-full" onClick={handleAdd}>
                Agregar a mi bolsa
              </PrimaryButton>
              <PrimaryButton
                className="w-full"
                tone="outline"
                onClick={handleBuy}
              >
                Comprar ahora
              </PrimaryButton>
            </div>
            <p className="mt-4 font-pao-body text-xs leading-5 text-pao-muted/80">
              {user
                ? `Compra asociada a ${user.email}.`
                : "Puedes comprar como invitada. Después de tu primera compra podrás activar tu cuenta."}
            </p>

            <div className="mt-8 border-t border-pao-wine/15 pt-5">
              <h2 className="font-pao-display text-2xl text-pao-wine">
                Qué encontrarás en esta guía
              </h2>
              <ul className="mt-4 space-y-3 font-pao-body text-sm leading-6 text-pao-muted">
                {product.includes?.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-pao-wine" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pao-reveal-group mt-16 grid grid-cols-12 gap-10 border-t border-pao-wine/15 pt-10">
          <div className="col-span-12 md:col-span-4">
            <SectionLabel>Destinos</SectionLabel>
            <div className="mt-4 flex flex-wrap gap-2">
              {product.destinations?.map((destination) => (
                <span
                  key={destination}
                  className="rounded-full border border-pao-wine/20 px-3 py-1 font-pao-body text-xs text-pao-wine"
                >
                  {destination}
                </span>
              ))}
            </div>
          </div>
          <div className="col-span-12 md:col-span-4">
            <SectionLabel>Para quién es</SectionLabel>
            <ul className="mt-4 space-y-3 font-pao-body text-sm leading-6 text-pao-muted">
              {product.audience?.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 md:col-span-4">
            <SectionLabel>Cómo lo recibes</SectionLabel>
            <p className="mt-4 font-pao-body text-sm leading-6 text-pao-muted">
              Después de confirmar el pago, recibirás un correo con el acceso al
              PDF. Si tienes una cuenta, también quedará disponible en tu
              biblioteca personal.
            </p>
            <ArrowLink href="/mi-cuenta/guias" className="mt-4">
              Ver mi biblioteca
            </ArrowLink>
          </div>
        </div>

        <div className="mt-14 bg-pao-butter px-6 py-10 sm:px-10">
          <div className="pao-reveal-group grid grid-cols-12 items-center gap-6">
            <div className="col-span-12 md:col-span-8">
              <SectionLabel>Una mirada previa</SectionLabel>
              <h2 className="mt-3 max-w-2xl font-pao-display text-3xl leading-tight text-pao-wine sm:text-4xl">
                Un recorrido para volver a Nueva York con otros ojos.
              </h2>
            </div>
            <div className="col-span-12 md:col-span-4 md:justify-self-end">
              <div className="grid grid-cols-2 gap-2">
                {gallery.slice(1).map((image, index) => (
                  <PaoImage
                    key={image}
                    src={image}
                    alt={`Vista previa de la guía ${index + 1}`}
                    className="aspect-square w-full object-cover"
                    sizes="(min-width: 1024px) 12vw, 25vw"
                    loading="lazy"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pao-reveal-group mt-14 grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-5">
            <SectionLabel>Preguntas frecuentes</SectionLabel>
            <div className="mt-6 divide-y divide-pao-wine/15 border-y border-pao-wine/15">
              {shopFaqs.map((faq) => (
                <details key={faq.question} className="group py-4">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-pao-body text-sm font-semibold text-pao-wine">
                    {faq.question}
                    <span className="text-pao-muted transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 font-pao-body text-sm leading-6 text-pao-muted">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <SectionLabel>También te puede interesar</SectionLabel>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </div>

        <p className="pao-reveal mt-12 border-t border-pao-wine/15 pt-5 font-pao-body text-xs leading-5 text-pao-muted/75">
          Demostración de producto. El precio y la disponibilidad son
          provisionales. La experiencia de compra no procesa pagos reales en este
          prototipo.
        </p>
      </div>
    </div>
  );
}

