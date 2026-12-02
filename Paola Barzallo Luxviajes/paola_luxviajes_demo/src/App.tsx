import { Cms } from "@/components/Cms";
import { Closing, Footer } from "@/components/Closing";
import { Conditions } from "@/components/Conditions";
import { Experience } from "@/components/Experience";
import { Flows } from "@/components/Flows";
import { Future } from "@/components/Future";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Integrations } from "@/components/Integrations";
import { Investment } from "@/components/Investment";
import { Maintenance } from "@/components/Maintenance";
import { Modules } from "@/components/Modules";
import { Timeline } from "@/components/Timeline";
import { Vision } from "@/components/Vision";

export default function App() {
  return (
    <div className="min-h-screen bg-paper">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-ink focus:shadow-lg"
      >
        Saltar al contenido
      </a>

      <Header />

      <main id="contenido">
        <Hero />
        <Vision />
        <Experience />
        <Modules />
        <Flows />
        <Cms />
        <Integrations />
        <Timeline />
        <Investment />
        <Maintenance />
        <Future />
        <Conditions />
        <Closing />
      </main>

      <Footer />
    </div>
  );
}
