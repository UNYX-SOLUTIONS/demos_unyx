import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

import { PaoImage } from "@/components/PaoImage";

import { formatPrice, type Advisory, type Product } from "./data";

export function SectionLabel({
  children,
  tone = "wine",
}: {
  children: ReactNode;
  tone?: "wine" | "butter";
}) {
  return (
    <div
      className={`flex items-center gap-2 ${
        tone === "butter" ? "text-pao-butter" : "text-pao-wine"
      }`}
    >
      <span
        aria-hidden="true"
        className={tone === "butter" ? "text-pao-butter" : "text-pao-wine/70"}
      >
        ✦
      </span>
      <span className="text-xs font-semibold uppercase tracking-[0.2em]">
        {children}
      </span>
    </div>
  );
}

export function PageIntro({
  label,
  title,
  description,
  children,
}: {
  label: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="max-w-4xl">
      <SectionLabel>{label}</SectionLabel>
      <h1 className="mt-3 font-pao-display text-4xl leading-[1.02] text-pao-wine sm:text-5xl lg:text-6xl">
        {title}
      </h1>
      {description && (
        <p className="mt-5 max-w-2xl font-pao-body text-base leading-7 text-pao-muted sm:text-lg">
          {description}
        </p>
      )}
      {children}
    </header>
  );
}

export function ArrowLink({
  href,
  children,
  onClick,
  className = "",
}: {
  href: string;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`pao-eco-arrow-link inline-flex items-center gap-2 border-b border-pao-wine pb-1 font-pao-body text-sm font-semibold text-pao-wine ${className}`}
    >
      <span>{children}</span>
      <span className="pao-eco-arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}

export function PrimaryLink({
  href,
  children,
  onClick,
  className = "",
  tone = "wine",
}: {
  href: string;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  tone?: "wine" | "butter" | "outline";
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`pao-eco-button pao-eco-button--${tone} ${className}`}
    >
      {children}
    </a>
  );
}

export function PrimaryButton({
  children,
  onClick,
  type = "button",
  disabled,
  className = "",
  tone = "wine",
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  tone?: "wine" | "butter" | "outline";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`pao-eco-button pao-eco-button--${tone} ${className} disabled:cursor-not-allowed disabled:opacity-50`}
    >
      {children}
    </button>
  );
}

export function StatusBadge({
  children,
  tone = "muted",
}: {
  children: ReactNode;
  tone?: "positive" | "pending" | "muted" | "danger";
}) {
  return <span className={`pao-status pao-status--${tone}`}>{children}</span>;
}

export function ProductCard({ product }: { product: Product }) {
  const content = (
    <>
      <div className="relative overflow-hidden rounded-sm bg-pao-surface-low">
        <PaoImage
          src={product.image}
          alt={product.name}
          className="pao-eco-card-image aspect-[4/3] w-full object-cover"
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          loading="lazy"
        />
        <span className="absolute right-3 top-3">
          <StatusBadge tone={product.upcoming ? "pending" : "positive"}>
            {product.badge}
          </StatusBadge>
        </span>
      </div>
      <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
        <span className="font-pao-body text-[10px] font-semibold uppercase tracking-[0.18em] text-pao-muted">
          {product.categoryLabel}
        </span>
        <h2 className="mt-1 font-pao-display text-2xl leading-tight text-pao-wine sm:text-3xl">
          {product.name}
        </h2>
        <p className="mt-2 font-pao-body text-sm leading-6 text-pao-muted">
          {product.description}
        </p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-5">
          <div>
            <span className="block font-pao-body text-sm font-semibold text-pao-wine">
              {product.price ? formatPrice(product.price) : product.priceLabel}
            </span>
            <span className="font-pao-body text-xs text-pao-muted">
              {product.format}
            </span>
          </div>
          {product.available ? (
            <span className="font-pao-body text-sm font-semibold text-pao-wine">
              Ver detalle ↗
            </span>
          ) : (
            <span className="font-pao-body text-xs text-pao-muted">
              Próximamente
            </span>
          )}
        </div>
      </div>
    </>
  );

  if (!product.available) {
    return (
      <article className="pao-eco-product-card pao-eco-product-card--unavailable flex flex-col">
        {content}
      </article>
    );
  }

  return (
    <a
      href={`/shop/${product.slug}`}
      className="pao-eco-product-card group flex flex-col"
    >
      {content}
    </a>
  );
}

export function AdvisoryCard({ advisory }: { advisory: Advisory }) {
  const href = advisory.ctaHref ?? `/asesorias/${advisory.slug}`;
  const meta = advisory.cardMeta ?? advisory.duration;

  return (
    <article className="pao-eco-advisory-card flex flex-col">
      <a
        href={href}
        className="group flex flex-1 flex-col"
      >
        <div className="overflow-hidden rounded-sm bg-pao-surface-low">
          <PaoImage
            src={advisory.image}
            alt={advisory.name}
            className="pao-eco-card-image aspect-[4/3] w-full object-cover"
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
            loading="lazy"
          />
        </div>
        <div className="flex flex-1 flex-col pt-5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-pao-muted">
              Asesoría personalizada
            </span>
            <StatusBadge tone="pending">Demo</StatusBadge>
          </div>
          <h2 className="mt-2 font-pao-display text-2xl leading-tight text-pao-wine sm:text-3xl">
            {advisory.name}
          </h2>
          <p className="mt-2 font-pao-body text-sm leading-6 text-pao-muted">
            {advisory.shortDescription}
          </p>
          <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-5">
            <div>
              <span className="font-pao-body text-sm font-semibold text-pao-wine">
                {advisory.modalities.join(" · ")}
              </span>
              {meta && (
                <span className="ml-2 font-pao-body text-xs text-pao-muted">
                  {meta}
                </span>
              )}
            </div>
            <span className="font-pao-body text-sm font-semibold text-pao-wine">
              {advisory.price !== null
                ? formatPrice(advisory.price, advisory.currency)
                : advisory.priceLabel ?? "Precio por confirmar"}{" "}
              · {advisory.ctaLabel ?? "Conoce más"} ↗
            </span>
          </div>
        </div>
      </a>
    </article>
  );
}

export function EmptyState({
  title,
  description,
  href,
  label,
}: {
  title: string;
  description: string;
  href: string;
  label: string;
}) {
  return (
    <div className="rounded-sm border border-pao-wine/15 bg-pao-surface-low/60 px-6 py-12 text-center sm:px-10 sm:py-16">
      <span aria-hidden="true" className="text-2xl text-pao-butter">
        ✦
      </span>
      <h2 className="mx-auto mt-3 max-w-md font-pao-display text-3xl leading-tight text-pao-wine">
        {title}
      </h2>
      <p className="mx-auto mt-3 max-w-md font-pao-body text-sm leading-6 text-pao-muted">
        {description}
      </p>
      <PrimaryLink href={href} className="mt-6">
        {label}
      </PrimaryLink>
    </div>
  );
}

export function EcoField({
  label,
  htmlFor,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label htmlFor={htmlFor} className={`block space-y-2 ${className}`}>
      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-pao-muted">
        {label}
      </span>
      {children}
    </label>
  );
}

export function EcoInput({
  id,
  type = "text",
  placeholder,
  defaultValue,
  value,
  onChange,
  required,
  autoComplete,
}: {
  id: string;
  type?: string;
  placeholder?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      defaultValue={defaultValue}
      value={value}
      onChange={onChange ? (event) => onChange(event.target.value) : undefined}
      required={required}
      autoComplete={autoComplete}
      className="w-full rounded-sm border border-pao-wine/20 bg-pao-surface px-4 py-3 font-pao-body text-sm text-pao-ink outline-none transition-colors placeholder:text-pao-muted/55 focus:border-pao-wine"
    />
  );
}

export function EcoModal({
  open,
  onClose,
  eyebrow,
  title,
  children,
  footer,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  eyebrow?: string;
  title: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, open]);

  if (!open) return null;

  return createPortal(
    <div
      className="pao-demo fixed inset-0 z-[115] flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pao-eco-modal-title"
    >
      <button
        type="button"
        aria-label="Cerrar"
        onClick={onClose}
        className="pao-eco-overlay absolute inset-0 bg-pao-wine/50 backdrop-blur-[2px]"
      />
      <div
        className={`pao-modal-panel relative flex max-h-[100dvh] w-full flex-col overflow-hidden rounded-t-sm bg-pao-ivory text-pao-ink shadow-[0_24px_80px_-30px_rgba(57,12,14,0.5)] sm:max-h-[calc(100dvh-3rem)] sm:rounded-sm ${
          wide ? "max-w-5xl" : "max-w-3xl"
        }`}
      >
        <header className="flex items-start justify-between gap-4 border-b border-pao-wine/15 px-5 pb-5 pt-6 sm:px-8">
          <div>
            {eyebrow && (
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-pao-wine">
                {eyebrow}
              </span>
            )}
            <h2
              id="pao-eco-modal-title"
              className="mt-1 font-pao-display text-3xl leading-tight text-pao-wine"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-pao-wine/20 text-pao-wine transition-colors hover:bg-pao-butter"
          >
            <X className="h-4 w-4" />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          {children}
        </div>
        {footer && (
          <footer className="border-t border-pao-wine/15 bg-pao-surface-low px-5 py-4 sm:px-8">
            {footer}
          </footer>
        )}
      </div>
    </div>,
    document.body
  );
}
