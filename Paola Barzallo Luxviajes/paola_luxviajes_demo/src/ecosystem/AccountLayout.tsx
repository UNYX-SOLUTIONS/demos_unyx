import type { ReactNode } from "react";

import { demoUser } from "./data";
import { usePaoEcosystem } from "./store";
import { SectionLabel } from "./ui";

const accountNav = [
  { href: "/mi-cuenta", label: "Resumen", key: "overview" },
  { href: "/mi-cuenta/guias", label: "Mis guías", key: "guias" },
  { href: "/mi-cuenta/asesorias", label: "Mis asesorías", key: "asesorias" },
  { href: "/mi-cuenta/pedidos", label: "Mis pedidos", key: "pedidos" },
  { href: "/mi-cuenta/perfil", label: "Mi perfil", key: "perfil" },
];

export function AccountLayout({
  active,
  children,
  title,
  description,
}: {
  active: string;
  children: ReactNode;
  title?: string;
  description?: string;
}) {
  const { user, logout } = usePaoEcosystem();
  const accountUser = user ?? demoUser;

  return (
    <div className="px-6 py-10 sm:py-14">
      <div className="mx-auto w-full max-w-7xl">
        <header className="pao-reveal-group border-b border-pao-wine/15 pb-8">
          <SectionLabel>Mi cuenta</SectionLabel>
          <h1 className="mt-3 font-pao-display text-4xl leading-tight text-pao-wine sm:text-5xl">
            ¡Hola, {accountUser.firstName}!
          </h1>
          <p className="mt-3 max-w-xl font-pao-body text-sm leading-6 text-pao-muted sm:text-base">
            Un espacio para tus aventuras y nuevas posibilidades.
          </p>
        </header>

        <div className="mt-8 grid grid-cols-12 gap-8 lg:gap-12">
          <aside className="pao-reveal col-span-12 lg:col-span-3">
            <nav
              aria-label="Navegación de mi cuenta"
              className="flex gap-2 overflow-x-auto border-b border-pao-wine/15 pb-3 lg:flex-col lg:border-b-0 lg:pb-0"
            >
              {accountNav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`shrink-0 border-b px-3 py-2 font-pao-body text-sm font-semibold transition-colors lg:border-b-0 lg:border-l lg:px-4 ${
                    active === item.key
                      ? "border-pao-wine text-pao-wine lg:border-l-pao-wine"
                      : "border-transparent text-pao-muted hover:text-pao-wine lg:border-l-transparent"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  logout();
                  window.location.assign("/demo#inicio");
                }}
                className="shrink-0 px-3 py-2 text-left font-pao-body text-sm font-semibold text-pao-muted transition-colors hover:text-pao-wine lg:px-4"
              >
                Cerrar sesión
              </button>
            </nav>
            <p className="mt-6 hidden font-pao-body text-[11px] leading-5 text-pao-muted/65 lg:block">
              Vista de demostración con datos provisionales.
            </p>
          </aside>

          <div className="pao-reveal-group col-span-12 lg:col-span-8 lg:col-start-5">
            {title && (
              <div className="border-b border-pao-wine/15 pb-5">
                <h2 className="font-pao-display text-2xl text-pao-wine sm:text-3xl">
                  {title}
                </h2>
                {description && (
                  <p className="mt-2 font-pao-body text-sm leading-6 text-pao-muted">
                    {description}
                  </p>
                )}
              </div>
            )}
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
