import React from "react";
import ReactDOM from "react-dom/client";

import App from "@/App";
import DemoApp from "@/demo/DemoApp";
import { DemoLegalPage } from "@/demo/DemoLegalPage";
import { paoLegal } from "@/demo/legalData";

import "@/styles/index.css";

const pathname = window.location.pathname.replace(/\/+$/, "") || "/";

let page: React.ReactNode = <App />;

if (pathname === "/demo") {
  page = <DemoApp />;
} else if (pathname === paoLegal.privacy.path) {
  page = <DemoLegalPage page="privacy" />;
} else if (pathname === paoLegal.terms.path) {
  page = <DemoLegalPage page="terms" />;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>{page}</React.StrictMode>
);
