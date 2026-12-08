import { useEffect } from "react";

import { AboutSection } from "./AboutSection";
import { AdvisorySection } from "./AdvisorySection";
import { DemoBackLink } from "./DemoBackLink";
import { DemoFooter } from "./DemoFooter";
import { DemoHeader } from "./DemoHeader";
import { DemoHero } from "./DemoHero";
import { FeaturedGuideSection } from "./FeaturedGuideSection";
import { IdentityStrip } from "./IdentityStrip";
import { JournalSection } from "./JournalSection";
import { NewsletterSection } from "./NewsletterSection";
import { ShopSection } from "./ShopSection";

import "@/styles/demo.css";

export default function DemoApp() {
  useEffect(() => {
    document.title = "Pao Barzallo · Demo preliminar";

    if (window.location.hash) {
      const id = window.location.hash;
      requestAnimationFrame(() => {
        try {
          document.querySelector(id)?.scrollIntoView();
        } catch {
          /* hash inválido: se ignora */
        }
      });
    }
  }, []);

  return (
    <div className="pao-demo min-h-screen bg-pao-ivory font-pao-body text-pao-ink antialiased">
      <DemoHeader />

      <main>
        <DemoHero />
        <IdentityStrip />
        <AboutSection />
        <ShopSection />
        <FeaturedGuideSection />
        <AdvisorySection />
        <JournalSection />
        <NewsletterSection />
      </main>

      <DemoFooter />
      <DemoBackLink />
    </div>
  );
}
