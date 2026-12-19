import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";

import { EcosystemPageSkeleton } from "@/components/EcosystemPageSkeleton";
import { DemoFooter } from "@/demo/DemoFooter";
import { DemoHeader } from "@/demo/DemoHeader";

import { EmptyState } from "./ui";
import { useEcosystemReveal } from "./useEcosystemReveal";

import "@/styles/demo.css";

const AboutPage = lazy(() =>
  import("./AboutPage").then((module) => ({ default: module.AboutPage }))
);
const ShopPage = lazy(() =>
  import("./ShopPage").then((module) => ({ default: module.ShopPage }))
);
const ProductPage = lazy(() =>
  import("./ProductPage").then((module) => ({ default: module.ProductPage }))
);
const AdvisoryPage = lazy(() =>
  import("./AdvisoryPage").then((module) => ({ default: module.AdvisoryPage }))
);
const AdvisoryDetailPage = lazy(() =>
  import("./AdvisoryDetailPage").then((module) => ({
    default: module.AdvisoryDetailPage,
  }))
);
const VisaAdvisoriesPage = lazy(() =>
  import("./VisaAdvisoriesPage").then((module) => ({
    default: module.VisaAdvisoriesPage,
  }))
);
const CheckoutPage = lazy(() =>
  import("./CheckoutPage").then((module) => ({ default: module.CheckoutPage }))
);
const ConfirmationPage = lazy(() =>
  import("./ConfirmationPage").then((module) => ({
    default: module.ConfirmationPage,
  }))
);
const AccountOverviewPage = lazy(() =>
  import("./AccountOverviewPage").then((module) => ({
    default: module.AccountOverviewPage,
  }))
);
const AccountGuidesPage = lazy(() =>
  import("./AccountGuidesPage").then((module) => ({
    default: module.AccountGuidesPage,
  }))
);
const AccountAdvisoriesPage = lazy(() =>
  import("./AccountAdvisoriesPage").then((module) => ({
    default: module.AccountAdvisoriesPage,
  }))
);
const AccountProfilePage = lazy(() =>
  import("./AccountProfilePage").then((module) => ({
    default: module.AccountProfilePage,
  }))
);
const AccountOrdersPage = lazy(() =>
  import("./AccountOrdersPage").then((module) => ({
    default: module.AccountOrdersPage,
  }))
);

const routeLoaders: Record<string, () => Promise<unknown>> = {
  about: () => import("./AboutPage"),
  shop: () => import("./ShopPage"),
  product: () => import("./ProductPage"),
  advisory: () => import("./AdvisoryPage"),
  advisoryDetail: () => import("./AdvisoryDetailPage"),
  visaAdvisories: () => import("./VisaAdvisoriesPage"),
  checkout: () => import("./CheckoutPage"),
  confirmation: () => import("./ConfirmationPage"),
  account: () => import("./AccountOverviewPage"),
  accountGuides: () => import("./AccountGuidesPage"),
  accountAdvisories: () => import("./AccountAdvisoriesPage"),
  accountProfile: () => import("./AccountProfilePage"),
  accountOrders: () => import("./AccountOrdersPage"),
};

function isInternalEcosystemPath(path: string) {
  return /^\/(sobre-mi|shop|asesorias|checkout|mi-cuenta)(\/|$)/.test(path);
}

function getRouteLoader(path: string) {
  if (path === "/sobre-mi") return routeLoaders.about;
  if (path === "/shop") return routeLoaders.shop;
  if (path.startsWith("/shop/")) return routeLoaders.product;
  if (path === "/asesorias") return routeLoaders.advisory;
  if (path === "/asesorias/visas") return routeLoaders.visaAdvisories;
  if (path.startsWith("/asesorias/")) return routeLoaders.advisoryDetail;
  if (path === "/checkout") return routeLoaders.checkout;
  if (path === "/checkout/confirmacion") return routeLoaders.confirmation;
  if (path === "/mi-cuenta") return routeLoaders.account;
  if (path === "/mi-cuenta/guias") return routeLoaders.accountGuides;
  if (path === "/mi-cuenta/asesorias") return routeLoaders.accountAdvisories;
  if (path === "/mi-cuenta/perfil") return routeLoaders.accountProfile;
  if (path === "/mi-cuenta/pedidos") return routeLoaders.accountOrders;
  return undefined;
}

type EcosystemAppProps = {
  pathname: string;
  search: string;
};

function scrollToHashTarget(hash: string) {
  let id: string;
  try {
    id = decodeURIComponent(hash.replace(/^#/, ""));
  } catch {
    id = hash.replace(/^#/, "");
  }
  if (!id) return false;

  const target = document.getElementById(id);
  if (!target) return false;

  const header = document.querySelector("header");
  const headerHeight = header?.getBoundingClientRect().height ?? 0;
  const top =
    target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

  window.scrollTo({ top: Math.max(0, top), left: 0, behavior: "instant" });
  return true;
}

export function EcosystemApp({ pathname, search }: EcosystemAppProps) {
  const prefetched = useRef(new Set<string>());
  const pageRef = useRef<HTMLDivElement>(null);
  useEcosystemReveal(pageRef);
  const [currentLocation, setCurrentLocation] = useState(() => ({
    pathname: pathname.replace(/\/+$/, "") || "/",
    search,
    hash: window.location.hash,
  }));
  const cleanPath = currentLocation.pathname;
  const parts = cleanPath.split("/").filter(Boolean);
  const params = new URLSearchParams(currentLocation.search);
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
  } else if (
    parts.length === 2 &&
    parts[0] === "asesorias" &&
    parts[1] === "visas"
  ) {
    page = <VisaAdvisoriesPage />;
    title = "Asesorías de visas";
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

    if (!currentLocation.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return;
    }

    const hash = currentLocation.hash;
    let cancelled = false;
    let frame = 0;
    const deadline = window.setTimeout(() => {
      cancelled = true;
      if (frame) window.cancelAnimationFrame(frame);
    }, 4000);

    const tryScroll = () => {
      if (cancelled) return;
      if (scrollToHashTarget(hash)) {
        cancelled = true;
        window.clearTimeout(deadline);
        return;
      }
      frame = window.requestAnimationFrame(tryScroll);
    };

    frame = window.requestAnimationFrame(tryScroll);

    return () => {
      cancelled = true;
      window.clearTimeout(deadline);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [cleanPath, currentLocation.hash, title]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentLocation({
        pathname: window.location.pathname.replace(/\/+$/, "") || "/",
        search: window.location.search,
        hash: window.location.hash,
      });
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const handleInternalNavigation = (
    event: ReactMouseEvent<HTMLDivElement>
  ) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const target = event.target;
    if (!(target instanceof Element)) return;

    const anchor = target.closest("a");
    if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) {
      return;
    }

    const url = new URL(anchor.href, window.location.href);
    if (!isInternalEcosystemPath(url.pathname)) return;
    if (url.hash && url.pathname === window.location.pathname) return;
    if (
      url.pathname.replace(/\/+$/, "") === cleanPath &&
      url.search === currentLocation.search
    ) {
      return;
    }

    event.preventDefault();
    const nextPath = url.pathname.replace(/\/+$/, "") || "/";
    window.history.pushState(null, "", `${nextPath}${url.search}${url.hash}`);
    setCurrentLocation({
      pathname: nextPath,
      search: url.search,
      hash: url.hash,
    });
  };

  const prefetchRoute = (target: EventTarget | null) => {
    if (!(target instanceof Element)) return;

    const anchor = target.closest("a");
    if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) {
      return;
    }

    const url = new URL(anchor.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    if (url.hash && url.pathname === window.location.pathname) return;

    const path = url.pathname.replace(/\/+$/, "") || "/";
    const loader = getRouteLoader(path);
    if (!loader || prefetched.current.has(path)) return;

    prefetched.current.add(path);
    void loader().catch(() => prefetched.current.delete(path));
  };

  return (
    <div
      className="pao-demo min-h-screen bg-pao-ivory font-pao-body text-pao-ink antialiased"
      onClickCapture={handleInternalNavigation}
      onPointerOver={(event) => prefetchRoute(event.target)}
      onFocusCapture={(event) => prefetchRoute(event.target)}
    >
      <DemoHeader forceSolid navHrefPrefix="/demo" />
      <main className="pao-internal-main">
        <div ref={pageRef} className="pao-eco-page">
          <Suspense fallback={<EcosystemPageSkeleton />}>{page}</Suspense>
        </div>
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
