import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

import { proposal } from "@/data/proposal";

import { LogoLockup } from "./ui";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/95 text-white backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#inicio"
          aria-label="Ir al inicio de la propuesta"
          className="flex min-w-0 items-center"
        >
          <span className="hidden sm:block">
            <LogoLockup tone="dark" />
          </span>
          <span className="sm:hidden">
            <LogoLockup tone="dark" compact />
          </span>
        </a>

        <nav
          className="hidden items-center gap-0.5 lg:flex"
          aria-label="Secciones de la propuesta"
        >
          {proposal.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-2.5 py-2 text-[11px] font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <span className="hidden whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-300 xl:inline-flex">
            Propuesta · Paola Barzallo
          </span>
          <a
            href="#inversion"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-blue-600 px-3.5 py-2 text-[11px] font-bold text-white transition-colors hover:bg-blue-500"
          >
            Ver inversión
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="rounded-lg p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="menu-movil"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <div
          id="menu-movil"
          className="border-t border-white/10 bg-ink px-5 py-3 lg:hidden"
        >
          <nav
            className="mx-auto grid max-w-[1240px] gap-1"
            aria-label="Secciones móviles"
          >
            {proposal.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#inversion"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-between rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white"
            >
              Ver propuesta económica
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
