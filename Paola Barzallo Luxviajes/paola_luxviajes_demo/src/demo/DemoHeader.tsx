import { useEffect, useState } from "react";
import { Menu, ShoppingCart, User, X } from "lucide-react";

import { usePaoEcosystem } from "@/ecosystem/store";

import { demoNav } from "./demoData";

type DemoHeaderProps = {
  forceSolid?: boolean;
  navHrefPrefix?: string;
};

export function DemoHeader({
  forceSolid = false,
  navHrefPrefix = "",
}: DemoHeaderProps = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { user, openAuth, openCart } = usePaoEcosystem();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = forceSolid || scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid
          ? "border-b border-pao-wine/15 bg-pao-ivory text-pao-wine"
          : "text-pao-ivory"
      }`}
    >
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-6 px-6">
        <a
          href={`${navHrefPrefix}#inicio`}
          className={`pao-header-wordmark font-pao-display text-2xl tracking-tight transition-colors ${
            open || forceSolid ? "pao-header-wordmark--visible" : ""
          } ${solid ? "text-pao-wine" : "text-pao-butter"} ${
            open || scrolled || forceSolid
              ? "pointer-events-auto"
              : "pointer-events-none"
          }`}
          aria-label="Pao Barzallo, ir al inicio"
          aria-hidden={!open && !scrolled && !forceSolid}
          tabIndex={open || scrolled || forceSolid ? 0 : -1}
        >
          Pao Barzallo.
        </a>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Navegación principal"
        >
          {demoNav.map((item) => (
            <a
              key={item.href}
              href={`${navHrefPrefix}${item.href}`}
              className={`text-sm font-semibold transition-colors ${
                solid
                  ? "text-pao-wine hover:text-pao-wine/60"
                  : "text-pao-ivory hover:text-pao-butter"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={user ? "Ir a mi cuenta" : "Iniciar sesión"}
            onClick={() => {
              if (user) {
                window.location.assign("/mi-cuenta");
              } else {
                openAuth("login");
              }
            }}
            className={`inline-flex h-10 w-10 items-center justify-center rounded transition-colors ${
              solid ? "hover:text-pao-wine/60" : "hover:text-pao-butter"
            }`}
          >
            <User className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Abrir mi carrito"
            onClick={openCart}
            className={`inline-flex h-10 w-10 items-center justify-center rounded transition-colors ${
              solid ? "hover:text-pao-wine/60" : "hover:text-pao-butter"
            }`}
          >
            <ShoppingCart className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="pao-menu-movil"
            className={`ml-1 inline-flex h-10 w-10 items-center justify-center rounded transition-colors md:hidden ${
              solid ? "hover:text-pao-wine/60" : "hover:text-pao-butter"
            }`}
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="pao-menu-movil"
          className="border-t border-pao-wine/10 bg-pao-ivory px-6 py-4 text-pao-wine md:hidden"
        >
          <nav className="grid gap-1" aria-label="Navegación móvil">
            {demoNav.map((item) => (
              <a
                key={item.href}
                href={`${navHrefPrefix}${item.href}`}
                onClick={() => setOpen(false)}
                className="rounded px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-pao-butter/60"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
