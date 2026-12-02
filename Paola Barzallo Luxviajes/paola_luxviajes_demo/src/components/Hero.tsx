import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  Download,
  Sparkles,
} from "lucide-react";

import { proposal } from "@/data/proposal";
import { formatUSD } from "@/lib/format";

import { Badge, PrimaryLink, Stat } from "./ui";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-ink text-white"
      aria-labelledby="hero-title"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 8%, rgba(37,99,235,0.35), transparent 42%), radial-gradient(circle at 88% 82%, rgba(20,184,166,0.2), transparent 38%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-[1240px] items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div className="animate-rise">
          <Badge tone="outline">
            <Sparkles className="h-3 w-3 text-teal-300" aria-hidden="true" />
            Propuesta comercial · UNYX Solutions
          </Badge>

          <h1
            id="hero-title"
            className="mt-6 max-w-[16ch] font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl lg:text-[4.1rem]"
          >
            Tu experiencia, tu marca,{" "}
            <span className="text-teal-300">tu propia plataforma</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Una propuesta de UNYX para convertir tu conocimiento en productos
            digitales y asesorías personalizadas, con una operación autónoma e
            independiente de Luxviajes.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <PrimaryLink href="#inversion" className="px-5 py-3">
              Ver propuesta económica
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </PrimaryLink>
            <PrimaryLink href="#vision" variant="dark" className="px-5 py-3">
              Explorar el alcance
            </PrimaryLink>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            <Stat
              tone="dark"
              label="Inversión total"
              value={formatUSD(proposal.pricing.total)}
              hint="IVA incluido"
            />
            <Stat
              tone="dark"
              label="Plazo estimado"
              value="25 días"
              hint="laborables · 5 semanas"
            />
            <Stat
              tone="dark"
              label="Implementación"
              value="9 rubros"
              hint="una sola plataforma"
            />
          </div>

          <p className="mt-5 text-[11px] leading-relaxed text-slate-400">
            Valores en USD con IVA del 15% diferenciado. Los mockups de esta
            página son conceptuales; la identidad definitiva será entregada por
            Paola.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[460px] animate-rise lg:max-w-none">
          <div
            className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-blue-500/20 via-transparent to-teal-400/10 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative">
            <div className="animate-float overflow-hidden rounded-[1.9rem] border border-white/15 bg-sand-50 text-ink shadow-2xl shadow-black/40">
              <div className="flex items-center justify-between border-b border-sand-200/80 px-5 py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-clay-500/70" />
                  <span className="h-2 w-2 rounded-full bg-sand-200" />
                  <span className="h-2 w-2 rounded-full bg-sand-200" />
                </div>
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-clay-600">
                  Vista conceptual
                </span>
              </div>

              <div className="px-5 pb-5 pt-6 sm:px-7">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-editorial text-5xl font-medium leading-none tracking-tight text-ink sm:text-6xl">
                    Paola
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-clay-600">
                    by Luxviajes
                  </p>
                </div>
                <p className="mt-3 max-w-[26ch] text-xs leading-relaxed text-slate-600">
                  Guías para viajar mejor y asesorías para decidir con
                  seguridad.
                </p>

                <div className="mockup-grain noise-edge relative mt-5 h-44 overflow-hidden rounded-2xl sm:h-52">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.35),transparent_35%)]" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
                    <span className="rounded-full bg-black/35 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wide text-white backdrop-blur">
                      Fotografía de muestra
                    </span>
                    <span className="rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-clay-600">
                      No es Paola
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-sand-200 bg-white px-3 py-1.5 text-[10px] font-semibold text-slate-700">
                    Guías digitales
                  </span>
                  <span className="rounded-full border border-sand-200 bg-white px-3 py-1.5 text-[10px] font-semibold text-slate-700">
                    Asesorías 1:1
                  </span>
                  <span className="rounded-full bg-ink px-3 py-1.5 text-[10px] font-semibold text-white">
                    Ver catálogo
                  </span>
                </div>
              </div>
            </div>

            <div className="absolute -right-3 -top-6 hidden w-48 rounded-2xl border border-white/15 bg-ink-soft/95 p-3 shadow-xl backdrop-blur sm:block">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-400/15 text-teal-300">
                  <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] font-bold text-white">
                    Asesoría confirmada
                  </p>
                  <p className="text-[9px] text-slate-400">
                    Google Meet · recordatorio 15 min
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-16 -left-2 hidden w-52 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl xl:block">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Download className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] font-bold text-slate-900">
                    Guía digital entregada
                  </p>
                  <p className="text-[9px] text-slate-500">
                    Enlace seguro por correo
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-8 right-2 flex items-center gap-1.5 rounded-full border border-white/15 bg-ink px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wide text-slate-300 shadow-lg">
              <CheckCircle2 className="h-3 w-3 text-teal-300" aria-hidden="true" />
              Mockup conceptual · No es la plataforma final
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-2 px-5 py-4 text-[11px] text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            Preparado para <span className="font-semibold text-slate-200">{proposal.project.client}</span> ·{" "}
            {proposal.project.provider}
          </p>
          <p>
            {proposal.project.date} · Moneda {proposal.project.currency}
          </p>
        </div>
      </div>
    </section>
  );
}
