import { Monitor } from "lucide-react";

import { PaoImage } from "@/components/PaoImage";

import { formatPrice, type Advisory } from "./data";
import { PrimaryButton, StatusBadge } from "./ui";

type VisaAdvisoryCardProps = {
  advisory: Advisory;
  onBook: (advisory: Advisory) => void;
  variant?: "editorial" | "catalog";
};

const imagePositions: Record<string, string> = {
  "visa-estados-unidos": "50% 55%",
  "visa-schengen": "50% 42%",
  "visa-canada": "50% 42%",
  "visa-mexico": "50% 50%",
};

function getPriceLabel(advisory: Advisory) {
  return advisory.price !== null
    ? formatPrice(advisory.price, advisory.currency)
    : advisory.priceLabel ?? "Precio por confirmar";
}

function getImagePosition(advisory: Advisory) {
  return imagePositions[advisory.slug] ?? "50% 50%";
}

export function VisaAdvisoryCard({
  advisory,
  onBook,
  variant = "editorial",
}: VisaAdvisoryCardProps) {
  if (variant === "catalog") {
    const meta = [advisory.modality ?? advisory.modalities[0], advisory.duration]
      .filter(Boolean)
      .join(" · ");

    return (
      <article id={advisory.slug} className="pao-eco-product-card flex flex-col">
        <div className="relative overflow-hidden rounded-sm bg-pao-surface-low">
          <PaoImage
            src={advisory.image}
            alt={advisory.name}
            className="pao-eco-card-image aspect-[4/3] w-full object-cover"
            style={{ objectPosition: getImagePosition(advisory) }}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
            loading="lazy"
          />
          <span className="absolute right-3 top-3">
            <StatusBadge tone="pending">Servicio virtual</StatusBadge>
          </span>
        </div>
        <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
          <span className="font-pao-body text-[10px] font-semibold uppercase tracking-[0.18em] text-pao-muted">
            {advisory.categoryLabel}
          </span>
          <h2 className="mt-1 font-pao-display text-2xl leading-tight text-pao-wine sm:text-3xl">
            {advisory.name}
          </h2>
          <p className="mt-2 font-pao-body text-sm leading-6 text-pao-muted">
            {advisory.cardDescription}
          </p>
          <div className="mt-auto flex items-end justify-between gap-4 pt-5">
            <div>
              <span className="block font-pao-body text-sm font-semibold text-pao-wine">
                {getPriceLabel(advisory)}
              </span>
              <span className="font-pao-body text-xs text-pao-muted">
                {meta}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onBook(advisory)}
              className="pao-visa-shop-cta inline-flex shrink-0 items-center gap-1 font-pao-body text-sm font-semibold text-pao-wine transition-colors hover:text-pao-wine/75"
            >
              <span>Agenda ya</span>
              <span className="pao-eco-arrow" aria-hidden="true">
                ↗
              </span>
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      id={advisory.slug}
      className="pao-eco-advisory-card flex flex-col rounded-xl bg-pao-ivory p-3 text-pao-wine sm:p-3.5"
    >
      <div className="overflow-hidden rounded-lg bg-pao-surface-low">
        <PaoImage
          src={advisory.image}
          alt={advisory.name}
          className="pao-eco-card-image aspect-[16/10] w-full object-cover"
          style={{ objectPosition: getImagePosition(advisory) }}
          sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw"
          loading="lazy"
        />
      </div>

      <div className="flex flex-1 flex-col px-1 pb-1 pt-4 sm:px-2">
        <h2 className="font-pao-display text-2xl leading-[1.12] text-pao-wine">
          {advisory.name}
        </h2>
        <p className="mt-2 font-pao-body text-sm leading-6 text-pao-muted">
          {advisory.cardDescription}
        </p>

        <div className="mt-auto pt-5">
          <div className="flex items-center gap-3 border-b border-pao-wine/10 pb-3 font-pao-body text-sm font-semibold text-pao-wine">
            <span className="inline-flex items-center gap-2">
              <Monitor
                className="h-4 w-4 shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              {advisory.modality ?? advisory.modalities[0]}
            </span>
            {advisory.duration && (
              <>
                <span
                  className="h-4 w-px bg-pao-wine/20"
                  aria-hidden="true"
                />
                <span>{advisory.duration}</span>
              </>
            )}
          </div>

          {advisory.price !== null && (
            <p className="mt-3 font-pao-display text-3xl leading-none text-pao-wine">
              {getPriceLabel(advisory)}
            </p>
          )}

          <PrimaryButton
            className="pao-visa-agenda mt-4 w-full"
            onClick={() => onBook(advisory)}
          >
            <span>
              Agenda ya{" "}
              <span className="pao-eco-arrow" aria-hidden="true">
                ↗
              </span>
            </span>
          </PrimaryButton>
        </div>
      </div>
    </article>
  );
}
