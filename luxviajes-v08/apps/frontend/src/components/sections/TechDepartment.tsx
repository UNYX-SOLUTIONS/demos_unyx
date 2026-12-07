import {
  BookOpenCheck,
  Bot,
  Check,
  GraduationCap,
  Handshake,
  Headset,
  Info,
  LifeBuoy,
  Settings2,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

import { TECH_CONDITIONS } from "@/data/conditions";
import { Accordion } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { IconBubble } from "@/components/ui/IconBubble";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const SPECIALTIES = [
  {
    title: "CRM y automatización",
    text: "Kommo, flujos, automatizaciones e integraciones existentes.",
    icon: Bot,
  },
  {
    title: "Soporte y asistencia",
    text: "Soporte informático remoto y asistencia tecnológica al equipo.",
    icon: Headset,
  },
  {
    title: "Conocimiento y continuidad",
    text: "Documentación, mantenimiento, mejoras menores y continuidad operativa.",
    icon: BookOpenCheck,
  },
  {
    title: "Acompañamiento estratégico",
    text: "Capacitación, seguimiento y acompañamiento al crecimiento.",
    icon: GraduationCap,
  },
];

const CAPABILITIES = [
  { label: "Administración de Kommo", icon: Settings2 },
  { label: "Automatizaciones", icon: Bot },
  { label: "Integraciones", icon: Sparkles },
  { label: "Soporte informático remoto", icon: LifeBuoy },
  { label: "Asistencia tecnológica", icon: Wrench },
  { label: "Capacitación", icon: GraduationCap },
  { label: "Documentación", icon: BookOpenCheck },
  { label: "Mejoras menores", icon: Check },
  { label: "Continuidad operativa", icon: ShieldCheck },
  { label: "Acompañamiento estratégico", icon: Handshake },
];

export function TechDepartment() {
  return (
    <section id="tecnologia" className="bg-white py-16 sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="07 · Departamento Tecnológico Externo"
            title="No depender de una sola persona. Contar con todo un equipo."
            description="El equipo interno de Luxviajes conoce el negocio. UNYX complementa con especialidades coordinadas, documentación y respaldo para que el conocimiento no dependa de una sola persona."
          />
        </Reveal>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1.02fr_.98fr] lg:items-center">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-ink p-5 text-white sm:p-6">
              <div className="hero-grid-texture pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-accent">
                      Una coordinación, varias especialidades
                    </p>
                    <p className="mt-1 font-display text-xl font-semibold">Equipo UNYX</p>
                  </div>
                  <Badge tone="dark">Acceso multidisciplinario</Badge>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2">
                  {SPECIALTIES.map((specialty) => {
                    const Icon = specialty.icon;
                    return (
                      <div
                        key={specialty.title}
                        className="rounded-2xl border border-white/10 bg-white/5 p-3.5"
                      >
                        <IconBubble icon={Icon} tone="dark" size="sm" />
                        <p className="mt-2.5 text-[11px] font-semibold text-white">
                          {specialty.title}
                        </p>
                        <p className="mt-1 text-[9px] leading-relaxed text-slate-400">
                          {specialty.text}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <p className="text-[9px] leading-relaxed text-slate-300">
                    Respaldo ante ausencias, rotación o vacaciones. El conocimiento se documenta y
                    se comparte.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div>
              <div className="grid gap-2 sm:grid-cols-2">
                {[
                  {
                    title: "Continuidad del conocimiento",
                    text: "Procesos documentados para que la operación no dependa de una persona.",
                  },
                  {
                    title: "Especialización",
                    text: "CRM, soporte, automatización y estrategia bajo una misma coordinación.",
                  },
                  {
                    title: "Acompañamiento",
                    text: "Un equipo que crece con Luxviajes y entiende su operación.",
                  },
                  {
                    title: "Prevención",
                    text: "Mantenimiento, documentación y gestión de incidencias.",
                  },
                ].map((item) => (
                  <div key={item.title} className="rounded-xl border border-line bg-mist p-3.5">
                    <p className="text-[11px] font-semibold text-brand">{item.title}</p>
                    <p className="mt-1 text-[10px] leading-relaxed text-muted">{item.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-3 rounded-xl border border-blue-200 bg-primary-soft p-3.5">
                <p className="text-[10px] font-semibold text-blue-900">
                  Un equipo no reemplaza al talento interno.
                </p>
                <p className="mt-1 text-[9px] leading-relaxed text-blue-900/70">
                  Lo complementa con especialidades que sería costoso mantener de forma aislada.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {CAPABILITIES.map((capability) => {
            const Icon = capability.icon;
            return (
              <div
                key={capability.label}
                className="flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2.5"
              >
                <Icon className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                <p className="text-[9px] font-semibold leading-tight text-brand">
                  {capability.label}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-4">
          <Accordion
            title="Ver alcance y condiciones del acompañamiento"
            description="Especialidades, límites y supuestos del servicio."
          >
            <p className="text-[11px] leading-relaxed text-muted">{TECH_CONDITIONS}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {[
                "Administración de CRM, automatizaciones e integraciones.",
                "Soporte informático remoto y asistencia tecnológica.",
                "Capacitación, documentación y mejoras menores.",
                "Continuidad operativa y acompañamiento estratégico.",
              ].map((item) => (
                <p key={item} className="flex items-start gap-1.5 rounded-lg bg-mist p-2.5 text-[10px] leading-relaxed text-muted">
                  <Check className="mt-0.5 h-3 w-3 shrink-0 text-primary" aria-hidden="true" />
                  {item}
                </p>
              ))}
            </div>
            <p className="mt-3 flex items-start gap-1.5 text-[9px] leading-relaxed text-muted-2">
              <Info className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
              Horario, SLA y capacidad de atención quedan pendientes de definición. No se promete
              personal dedicado exclusivo, disponibilidad 24/7, desarrollo ilimitado ni tiempos de
              respuesta no acordados.
            </p>
          </Accordion>
        </div>
      </Container>
    </section>
  );
}
