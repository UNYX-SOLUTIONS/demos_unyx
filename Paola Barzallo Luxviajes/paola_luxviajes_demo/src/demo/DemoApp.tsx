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

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".pao-demo");
    if (!root) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const hero = document.getElementById("inicio");
      const heroHeight = hero?.offsetHeight ?? window.innerHeight;
      const progress = Math.min(
        1,
        Math.max(0, window.scrollY / Math.max(heroHeight * 0.85, 1))
      );
      root.style.setProperty("--pao-hero-progress", progress.toFixed(3));
    };

    const onScroll = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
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
      </main>

      <div id="contacto" className="pao-endcap">
        <NewsletterSection />
        <DemoFooter animate />
      </div>

      <DemoBackLink />
    </div>
  );
}
