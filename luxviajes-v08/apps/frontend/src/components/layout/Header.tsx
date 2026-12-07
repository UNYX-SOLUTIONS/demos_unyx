import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

import { BRAND, NAV_ITEMS, SECTION_IDS } from "@/config/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/utils/cn";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

function Brand() {
  return (
    <a
      href="#inicio"
      className="flex min-w-0 items-center gap-2.5"
      aria-label="UNYX Solutions × Luxviajes, ir al inicio"
    >
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-ink font-mono text-[10px] font-semibold tracking-tight text-white">
        UX
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span className="font-display text-[15px] font-bold tracking-tight text-brand">UNYX</span>
        <span className="mt-0.5 text-[8px] font-semibold uppercase tracking-[0.18em] text-muted-2">
          Solutions
        </span>
      </span>
      <span className="text-lg text-line-strong" aria-hidden="true">
        ×
      </span>
      <span className="truncate font-display text-[15px] font-bold text-primary">Luxviajes</span>
    </a>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95">
      <Container className="flex h-16 items-center justify-between gap-3">
        <Brand />

        <nav className="desktop-nav hidden items-center gap-6 lg:flex" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => {
            const selected = active === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={selected ? "location" : undefined}
                className={cn(
                  "relative py-2 text-sm font-medium transition-colors",
                  selected ? "text-brand" : "text-muted hover:text-brand"
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-0.5 origin-left rounded-full bg-primary transition-transform",
                    selected ? "scale-x-100" : "scale-x-0"
                  )}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>

        <div className="header-actions flex items-center gap-2">
          <div className="hidden sm:block">
            <ButtonLink href={BRAND.ctaHref} size="sm">
              {BRAND.ctaLabel}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
          </div>

          <button
            type="button"
            id="menu-toggle"
            className="grid h-10 w-10 place-items-center rounded-lg border border-line-strong text-brand transition-colors hover:border-primary/50 hover:text-primary lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      <div
        id="mobile-navigation"
        hidden={!menuOpen}
        className="border-t border-line bg-white lg:hidden"
      >
          <Container className="py-2">
            <nav className="flex flex-col" aria-label="Navegación móvil">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active === item.id ? "location" : undefined}
                  className={cn(
                    "flex items-center justify-between border-b border-line py-3 text-sm font-medium last:border-0",
                    active === item.id ? "text-primary" : "text-brand"
                  )}
                >
                  {item.label}
                  <ArrowRight className="h-4 w-4 text-muted-2" aria-hidden="true" />
                </a>
              ))}
              <ButtonLink
                href={BRAND.ctaHref}
                onClick={() => setMenuOpen(false)}
                className="mt-3 w-full"
              >
                {BRAND.ctaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </nav>
          </Container>
      </div>
    </header>
  );
}
