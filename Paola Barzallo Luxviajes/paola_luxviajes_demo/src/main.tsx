import React from "react";
import ReactDOM from "react-dom/client";

import App from "@/App";
import { BrandLoader } from "@/components/BrandLoader";
import DemoApp from "@/demo/DemoApp";
import { DemoLegalPage } from "@/demo/DemoLegalPage";
import { paoLegal } from "@/demo/legalData";
import { EcosystemApp } from "@/ecosystem/EcosystemApp";
import { PaoEcosystemProvider } from "@/ecosystem/PaoEcosystemProvider";

import "@/styles/index.css";
import "@/styles/performance.css";

const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
const isEcosystem = /^\/(sobre-mi|shop|asesorias|checkout|mi-cuenta)(\/|$)/.test(
  pathname
);

let page: React.ReactNode = <App />;

if (pathname === "/demo") {
  page = <DemoApp />;
} else if (pathname === paoLegal.privacy.path) {
  page = <DemoLegalPage page="privacy" />;
} else if (pathname === paoLegal.terms.path) {
  page = <DemoLegalPage page="terms" />;
} else if (isEcosystem) {
  page = (
    <EcosystemApp
      pathname={pathname}
      search={window.location.search}
    />
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <PaoEcosystemProvider>{page}</PaoEcosystemProvider>
    <BrandLoader />
  </React.StrictMode>
);
