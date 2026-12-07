import { useMemo, useState } from "react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Challenge } from "@/components/sections/Challenge";
import { Benefits } from "@/components/sections/Benefits";
import { Closing } from "@/components/sections/Closing";
import { FinanceShowcase } from "@/components/sections/FinanceShowcase";
import { Hero } from "@/components/sections/Hero";
import { Investment } from "@/components/sections/Investment";
import { Journey } from "@/components/sections/Journey";
import { KommoTransformation } from "@/components/sections/KommoTransformation";
import { NewWay } from "@/components/sections/NewWay";
import { PortalShowcase } from "@/components/sections/PortalShowcase";
import { QuotesShowcase } from "@/components/sections/QuotesShowcase";
import { Roadmap } from "@/components/sections/Roadmap";
import { Solutions } from "@/components/sections/Solutions";
import { TechDepartment } from "@/components/sections/TechDepartment";
import { TravelSuite } from "@/components/sections/TravelSuite";
import { SummaryModal } from "@/components/investment/SummaryModal";
import type { ServiceId, ServiceSelection } from "@/types";
import { INITIAL_SELECTION, computeInvestment } from "@/utils/investment";

export default function App() {
  const [selection, setSelection] = useState<ServiceSelection>(INITIAL_SELECTION);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const totals = useMemo(() => computeInvestment(selection), [selection]);

  const toggleService = (id: ServiceId) => {
    setSelection((current) => ({ ...current, [id]: !current[id] }));
  };

  return (
    <>
      <a
        href="#contenido"
        className="fixed left-2 top-2 z-[100] -translate-y-24 rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white transition-transform focus:translate-y-0"
      >
        Saltar al contenido
      </a>

      <Header />

      <main id="contenido">
        <Hero />
        <Challenge />
        <Journey />
        <Solutions />
        <KommoTransformation />
        <NewWay />
        <TechDepartment />
        <section id="travel">
          <TravelSuite />
          <FinanceShowcase />
          <PortalShowcase />
          <QuotesShowcase />
        </section>
        <Benefits />
        <Roadmap />
        <Investment
          selection={selection}
          totals={totals}
          onToggleService={toggleService}
          onOpenSummary={() => setSummaryOpen(true)}
        />
        <Closing selection={selection} onOpenSummary={() => setSummaryOpen(true)} />
      </main>

      <Footer />

      <SummaryModal
        open={summaryOpen}
        onClose={() => setSummaryOpen(false)}
        selection={selection}
        totals={totals}
      />
    </>
  );
}
