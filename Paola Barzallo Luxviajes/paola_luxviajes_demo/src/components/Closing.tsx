import { ArrowRight, Sparkles } from "lucide-react";

import { proposal } from "@/data/proposal";

import { Badge, LogoLockup, PrimaryLink } from "./ui";

export function Closing() {
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-20 lg:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(37,99,235,0.3), transparent 42%), radial-gradient(circle at 85% 75%, rgba(20,184,166,0.2), transparent 40%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 text-center sm:px-8">
        <Badge tone="outline">
          <Sparkles className="h-3 w-3 text-teal-300" aria-hidden="true" />
          Siguiente etapa
        </Badge>
        <h2 className="mx-auto mt-6 max-w-[22ch] font-display text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
          Construyamos tu próxima etapa digital
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Una plataforma propia para tu marca, tus guías y tus asesorías, con la
          autonomía para hacerla crecer.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <PrimaryLink href="/demo" variant="demo" className="px-5 py-3">
            Ver demo de mi página web ↗
          </PrimaryLink>
          <PrimaryLink href="#inversion" className="px-5 py-3">
            Revisar inversión
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </PrimaryLink>
          <PrimaryLink href="#modulos" variant="dark" className="px-5 py-3">
            Ver el alcance
          </PrimaryLink>
        </div>
        <p className="mx-auto mt-6 max-w-lg text-[10px] leading-relaxed text-slate-500">
          Esta landing es una cotización comercial. No procesa pagos, reservas
          ni autenticación reales. Los mockups son conceptuales y la identidad
          definitiva será entregada por Paola.
        </p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-5 py-10 sm:px-8">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div>
            <LogoLockup tone="light" />
            <p className="mt-3 max-w-sm text-[11px] leading-relaxed text-slate-500">
              Propuesta comercial para {proposal.project.client} ·{" "}
              {proposal.project.name} (nombre provisional). Operación
              independiente de Luxviajes.
            </p>
          </div>
          <nav
            className="grid grid-cols-2 gap-x-8 gap-y-1.5 text-[11px] font-semibold text-slate-500 sm:grid-cols-3"
            aria-label="Enlaces del pie de página"
          >
            {proposal.nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-blue-600">
                {item.label}
              </a>
            ))}
            <a href="#cms" className="hover:text-blue-600">
              CMS
            </a>
            <a href="#integraciones" className="hover:text-blue-600">
              Integraciones
            </a>
            <a href="#mantenimiento" className="hover:text-blue-600">
              Mantenimiento
            </a>
          </nav>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 pt-5 text-[10px] leading-relaxed text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {proposal.project.provider} · Propuesta
            para {proposal.project.client}.
          </p>
          <p>
            {proposal.project.date} · Valores en {proposal.project.currency}. Los
            mockups, fotografías de muestra y datos ilustrativos no representan
            la plataforma final.
          </p>
        </div>
      </div>
    </footer>
  );
}
