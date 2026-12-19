import { useEffect } from "react";
import { X } from "lucide-react";

import { PaoImage } from "@/components/PaoImage";

import { formatPrice } from "./data";
import { usePaoEcosystem } from "./store";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartOpen,
    closeCart,
    removeCartItem,
  } = usePaoEcosystem();

  useEffect(() => {
    if (!cartOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [cartOpen, closeCart]);

  if (!cartOpen) return null;

  const hasPendingPrice = cart.some((item) => item.price === null);

  return (
    <div
      className="pao-demo fixed inset-0 z-[110]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pao-cart-title"
    >
      <button
        type="button"
        aria-label="Cerrar carrito"
        className="pao-eco-overlay absolute inset-0 bg-pao-wine/45 backdrop-blur-[1px]"
        onClick={closeCart}
      />

      <aside className="pao-cart-drawer absolute inset-y-0 right-0 flex w-full max-w-[28rem] flex-col bg-pao-ivory text-pao-ink shadow-[-20px_0_60px_-30px_rgba(57,12,14,0.45)]">
        <header className="flex items-start justify-between gap-4 border-b border-pao-wine/15 px-6 pb-5 pt-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-pao-wine">
              Tu selección
            </span>
            <h2
              id="pao-cart-title"
              className="mt-1 font-pao-display text-3xl text-pao-wine"
            >
              Mi carrito
            </h2>
            <p className="mt-1 font-pao-body text-xs text-pao-muted">
              {cartCount} {cartCount === 1 ? "artículo" : "artículos"}
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Cerrar carrito"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-pao-wine/20 text-pao-wine transition-colors hover:bg-pao-butter"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span aria-hidden="true" className="text-3xl text-pao-butter">
              ✦
            </span>
            <h3 className="mt-4 max-w-xs font-pao-display text-3xl leading-tight text-pao-wine">
              Tu próxima aventura comienza aquí.
            </h3>
            <p className="mt-3 max-w-xs font-pao-body text-sm leading-6 text-pao-muted">
              Aún no hay productos en tu carrito. Explora las guías y descubre
              el siguiente recurso para tu camino.
            </p>
            <a
              href="/shop"
              onClick={closeCart}
              className="pao-eco-button pao-eco-button--wine mt-6"
            >
              Explorar la tienda
            </a>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <ul className="space-y-5">
                {cart.map((item) => (
                  <li
                    key={`${item.kind}-${item.id}`}
                    className="border-b border-pao-wine/10 pb-5 last:border-b-0 last:pb-0"
                  >
                    <div className="flex gap-4">
                      {item.image && (
                        <PaoImage
                          src={item.image}
                          alt=""
                          className="h-24 w-20 shrink-0 rounded-sm object-cover"
                          sizes="80px"
                          loading="lazy"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-pao-muted">
                          {item.kind === "advisory" ? "Asesoría" : "Producto digital"}
                        </span>
                        <h3 className="mt-1 font-pao-display text-xl leading-tight text-pao-wine">
                          {item.title}
                        </h3>
                        <p className="mt-1 font-pao-body text-xs leading-5 text-pao-muted">
                          {item.subtitle}
                        </p>
                        {item.meta?.modality && (
                          <p className="mt-2 font-pao-body text-xs text-pao-muted">
                            {item.meta.modality}
                            {item.meta.date ? ` · ${item.meta.date}` : ""}
                            {item.meta.time ? ` · ${item.meta.time}` : ""}
                            {item.meta.duration ? ` · ${item.meta.duration}` : ""}
                          </p>
                        )}
                        <div className="mt-3 flex items-center justify-between gap-3">
                          <span className="font-pao-body text-sm font-semibold text-pao-wine">
                            {item.price !== null
                              ? formatPrice(item.price, item.meta?.currency)
                              : "Precio por confirmar"}
                          </span>
                          <div className="flex items-center gap-3">
                            {item.kind === "advisory" && item.meta?.advisorySlug && (
                              <a
                                href={`/asesorias/${item.meta.advisorySlug}`}
                                onClick={closeCart}
                                className="font-pao-body text-xs font-semibold text-pao-wine underline underline-offset-4"
                              >
                                Modificar
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => removeCartItem(item.id)}
                              className="font-pao-body text-xs text-pao-muted transition-colors hover:text-pao-wine"
                            >
                              Eliminar
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <footer className="border-t border-pao-wine/15 bg-pao-surface-low px-6 py-5">
              <div className="space-y-2 font-pao-body text-sm">
                <div className="flex items-center justify-between text-pao-muted">
                  <span>Subtotal</span>
                  <span>
                    {hasPendingPrice
                      ? "Por confirmar"
                      : formatPrice(cartSubtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-pao-muted">
                  <span>Impuestos</span>
                  <span>Calculado en checkout</span>
                </div>
                <div className="flex items-center justify-between border-t border-pao-wine/15 pt-3 font-semibold text-pao-wine">
                  <span>Total</span>
                  <span>
                    {hasPendingPrice
                      ? "Por confirmar"
                      : formatPrice(cartSubtotal)}
                  </span>
                </div>
              </div>
              <a
                href="/checkout"
                className="pao-eco-button pao-eco-button--wine mt-5 w-full"
              >
                Continuar al pago
              </a>
              <button
                type="button"
                onClick={closeCart}
                className="mt-3 w-full text-center font-pao-body text-xs text-pao-muted transition-colors hover:text-pao-wine"
              >
                Seguir explorando
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
