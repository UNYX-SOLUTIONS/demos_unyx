import { useState } from "react";
import { Download } from "lucide-react";

import { PaoImage } from "@/components/PaoImage";

import { demoGuides } from "./data";
import { AccountLayout } from "./AccountLayout";
import { ArrowLink, EmptyState, PrimaryButton, StatusBadge } from "./ui";

export function AccountGuidesPage() {
  const empty =
    new URLSearchParams(window.location.search).get("vacio") === "1";
  const demoError =
    new URLSearchParams(window.location.search).get("descarga") === "error";
  const [state, setState] = useState<Record<string, "idle" | "loading" | "ready">>({});

  const download = (slug: string) => {
    setState((current) => ({ ...current, [slug]: "loading" }));
    window.setTimeout(() => {
      setState((current) => ({ ...current, [slug]: "ready" }));
    }, 700);
  };

  return (
    <AccountLayout
      active="guias"
      title="Mis guías"
      description="Tus productos digitales, siempre a mano para volver a ellos cuando quieras."
    >
      {empty ? (
        <div className="mt-8">
          <EmptyState
            title="Todavía tienes muchas aventuras por descubrir."
            description="Cuando adquieras una guía, aparecerá aquí lista para descargar."
            href="/shop"
            label="Explorar guías"
          />
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {demoGuides.map((guide) => (
            <article key={guide.slug} className="flex flex-col">
              <PaoImage
                src={guide.image}
                alt={guide.name}
                className="aspect-[4/3] w-full object-cover"
                sizes="(min-width: 640px) 46vw, 100vw"
                loading="lazy"
              />
              <div className="mt-4 flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-pao-muted">
                    {guide.format}
                  </span>
                  <StatusBadge tone={demoError ? "danger" : "positive"}>
                    {demoError ? "Error temporal" : "Descarga disponible"}
                  </StatusBadge>
                </div>
                <h2 className="mt-2 font-pao-display text-2xl text-pao-wine">
                  {guide.name}
                </h2>
                <p className="mt-1 font-pao-body text-xs text-pao-muted">
                  Comprada el {guide.purchasedAt}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <PrimaryButton
                    tone="outline"
                    disabled={state[guide.slug] === "loading"}
                    onClick={() => download(guide.slug)}
                  >
                    <Download className="h-4 w-4" />
                    {demoError
                      ? "Reintentar descarga"
                      : state[guide.slug] === "loading"
                        ? "Preparando descarga..."
                        : "Descargar guía"}
                  </PrimaryButton>
                  {state[guide.slug] === "ready" && (
                    <span className="font-pao-body text-xs text-[#5d6b45]">
                      Descarga lista (demo).
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-pao-wine/15 pt-5">
        <ArrowLink href="/shop">Explorar más guías</ArrowLink>
        <p className="font-pao-body text-[11px] text-pao-muted/70">
          La descarga real se habilitará al conectar el almacenamiento de
          productos.
        </p>
      </div>
    </AccountLayout>
  );
}
