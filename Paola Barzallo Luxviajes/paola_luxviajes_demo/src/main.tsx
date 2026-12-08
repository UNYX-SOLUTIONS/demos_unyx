import React from "react";
import ReactDOM from "react-dom/client";

import App from "@/App";
import DemoApp from "@/demo/DemoApp";

import "@/styles/index.css";

const isDemo = /\/demo\/?$/.test(window.location.pathname);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {isDemo ? <DemoApp /> : <App />}
  </React.StrictMode>
);
