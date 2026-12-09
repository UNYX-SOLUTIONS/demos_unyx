import { useEffect } from "react";

import { DemoFooter } from "@/demo/DemoFooter";
import { DemoHeader } from "@/demo/DemoHeader";

import { AboutPage } from "./AboutPage";
import { AccountAdvisoriesPage } from "./AccountAdvisoriesPage";
import { AccountGuidesPage } from "./AccountGuidesPage";
import { AccountOrdersPage } from "./AccountOrdersPage";
import { AccountOverviewPage } from "./AccountOverviewPage";
import { AccountProfilePage } from "./AccountProfilePage";
import { AdvisoryDetailPage } from "./AdvisoryDetailPage";
import { AdvisoryPage } from "./AdvisoryPage";
import { CheckoutPage } from "./CheckoutPage";
import { ConfirmationPage } from "./ConfirmationPage";
import { ProductPage } from "./ProductPage";
import { ShopPage } from "./ShopPage";
import { EmptyState } from "./ui";

import "@/styles/demo.css";

type EcosystemAppProps = {
  pathname: string;
  search: string;
};

export function EcosystemApp({ pathname, search }: EcosystemAppProps) {
  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  const parts = cleanPath.split("/").filter(Boolean);
  const params = new URLSearchParams(search);
  let page = <NotFoundPage />;
  let title = "Pao Barzallo";

  if (parts.length === 1 && parts[0] === "sobre-mi") {
    page = <AboutPage />;
    title = "Sobre mí";
  } else if (parts.length === 1 && parts[0] === "shop") {
    page = <ShopPage category={params.get("categoria") ?? "todos"} />;
    title = "Shop";
  } else if (parts.length === 2 && parts[0] === "shop") {
    page = <ProductPage slug={parts[1]} />;
    title = "Detalle de producto";
  } else if (parts.length === 1 && parts[0] === "asesorias") {
    page = <AdvisoryPage />;
    title = "Asesorías";
  } else if (parts.length === 2 && parts[0] === "asesorias") {
    page = <AdvisoryDetailPage slug={parts[1]} />;
    title = "Detalle de asesoría";
  } else if (parts.length === 1 && parts[0] === "checkout") {
    page = <CheckoutPage />;
    title = "Checkout";
  } else if (
    parts.length === 2 &&
    parts[0] === "checkout" &&
    parts[1] === "confirmacion"
  ) {
    page = <ConfirmationPage type={params.get("tipo") ?? "digital"} />;
    title = "Confirmación";
  } else if (parts.length === 1 && parts[0] === "mi-cuenta") {
    page = <AccountOverviewPage />;
    title = "Mi cuenta";
  } else if (
    parts.length === 2 &&
    parts[0] === "mi-cuenta" &&
    parts[1] === "guias"
  ) {
    page = <AccountGuidesPage />;
    title = "Mis guías";
  } else if (
    parts.length === 2 &&
    parts[0] === "mi-cuenta" &&
    parts[1] === "asesorias"
  ) {
    page = <AccountAdvisoriesPage />;
    title = "Mis asesorías";
  } else if (
    parts.length === 2 &&
    parts[0] === "mi-cuenta" &&
    parts[1] === "perfil"
  ) {
    page = <AccountProfilePage />;
    title = "Mi perfil";
  } else if (
    parts.length === 2 &&
    parts[0] === "mi-cuenta" &&
    parts[1] === "pedidos"
  ) {
    page = <AccountOrdersPage />;
    title = "Mis pedidos";
  }

  useEffect(() => {
    document.title = `${title} · Pao Barzallo`;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [cleanPath, title]);

  return (
    <div className="pao-demo min-h-screen bg-pao-ivory font-pao-body text-pao-ink antialiased">
      <DemoHeader forceSolid navHrefPrefix="/demo" />
      <main className="pao-internal-main">
        <div className="pao-eco-page">{page}</div>
      </main>
      <div className="pao-internal-footer">
        <DemoFooter navHrefPrefix="/demo" />
      </div>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <EmptyState
          title="Esta página todavía no existe."
          description="Puede que el enlace haya cambiado o que esta parte del universo esté en preparación."
          href="/shop"
          label="Volver a la tienda"
        />
      </div>
    </div>
  );
}
