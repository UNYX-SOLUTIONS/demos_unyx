import { useState } from "react";
import { Check } from "lucide-react";

import { PaoImage } from "@/components/PaoImage";

import { advisoryFaqs, findAdvisory, formatPrice } from "./data";
import { BookingModal } from "./BookingModal";
import {
  ArrowLink,
  EmptyState,
  PrimaryButton,
  PrimaryLink,
  SectionLabel,
  StatusBadge,
} from "./ui";

export function AdvisoryDetailPage({ slug }: { slug: string }) {
  const advisory = findAdvisory(slug);
  const [bookingOpen, setBookingOpen] = useState(
    () => new URLSearchParams(window.location.search).get("reservar") === "1"
  );

  const closeBooking = () => {
    setBookingOpen(false);
    const url = new URL(window.location.href);
    if (url.searchParams.has("reservar")) {
      url.searchParams.delete("reservar");
      window.history.replaceState(
        null,
        "",
        `${url.pathname}${url.search}${url.hash}`
      );
    }
  };

  if (!advisory) {
    return (
      <div className="px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <EmptyState
            title="No encontramos esta asesoría."
            description="Puede que el servicio haya cambiado de nombre o todavía no esté disponible. Explora las demás opciones."
            href="/asesorias"
            label="Volver a asesorías"
          />
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="px-6 py-10 sm:py-14">
        <div className="mx-auto w-full max-w-7xl">
          <div className="pao-reveal flex flex-wrap items-center gap-2 font-pao-body text-xs text-pao-muted">
            <a href="/asesorias" className="transition-colors hover:text-pao-wine">
              Asesorías
            </a>
            <span>/</span>
            <span className="text-pao-wine">{advisory.name}</span>
          </div>

          <div className="pao-reveal-group mt-8 grid grid-cols-12 items-start gap-8 lg:gap-12">
            <div className="col-span-12 lg:col-span-6">
              <div className="bg-pao-surface p-2 shadow-[0_20px_50px_-24px_rgba(57,12,14,0.35)]">
                <PaoImage
                  src={advisory.image}
                  alt={advisory.name}
                  className="aspect-[4/5] w-full object-cover"
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {advisory.modalities.map((modality) => (
                  <span
                    key={modality}
                    className="rounded-full border border-pao-wine/20 px-3 py-1 font-pao-body text-xs text-pao-wine"
                  >
                    {modality}
                  </span>
                ))}
              </div>
            </div>

            <div className="col-span-12 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <SectionLabel>Asesoría personalizada</SectionLabel>
                <StatusBadge tone="pending">Demo</StatusBadge>
              </div>
              <h1 className="mt-3 font-pao-display text-4xl leading-[1.02] text-pao-wine sm:text-5xl lg:text-6xl">
                {advisory.name}
              </h1>
              <p className="mt-4 font-pao-body text-base leading-7 text-pao-muted">
                {advisory.description}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 border-y border-pao-wine/15 py-4">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-pao-muted">
                    Duración
                  </span>
                  <p className="mt-1 font-pao-body text-sm font-semibold text-pao-wine">
                    {advisory.duration ?? "Por confirmar"}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-pao-muted">
                    Modalidades
                  </span>
                  <p className="mt-1 font-pao-body text-sm font-semibold text-pao-wine">
                    {advisory.modalities.join(" / ")}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-pao-muted">
                    {advisory.price !== null ? "Precio demostrativo" : "Precio"}
                  </span>
                  <p className="mt-1 font-pao-body text-sm font-semibold text-pao-wine">
                    {advisory.price !== null
                      ? formatPrice(advisory.price, advisory.currency)
                      : advisory.priceLabel ?? "Precio por confirmar"}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-pao-muted">
                    Reserva
                  </span>
                  <p className="mt-1 font-pao-body text-sm font-semibold text-pao-wine">
                    Sujeta a disponibilidad
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <PrimaryButton className="w-full sm:w-auto" onClick={() => setBookingOpen(true)}>
                  Reservar mi sesión
                </PrimaryButton>
                <p className="mt-3 font-pao-body text-xs leading-5 text-pao-muted">
                  {advisory.conditions}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="border-y border-pao-wine/15 bg-pao-surface-low px-6 py-14 sm:py-18">
        <div className="pao-reveal-group mx-auto grid w-full max-w-7xl grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-6">
            <SectionLabel>A quién acompaña</SectionLabel>
            <h2 className="mt-3 font-pao-display text-3xl leading-tight text-pao-wine sm:text-4xl">
              Un espacio para avanzar con claridad.
            </h2>
            <ul className="mt-5 space-y-3 font-pao-body text-sm leading-6 text-pao-muted">
              {advisory.audience.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-pao-wine" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <SectionLabel>Temas posibles</SectionLabel>
                <ul className="mt-4 space-y-2 font-pao-body text-sm leading-6 text-pao-muted">
                  {advisory.topics.map((topic) => (
                    <li key={topic} className="border-b border-pao-wine/10 pb-2">
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <SectionLabel>Qué puedes esperar</SectionLabel>
                <ul className="mt-4 space-y-2 font-pao-body text-sm leading-6 text-pao-muted">
                  {advisory.benefits.map((benefit) => (
                    <li key={benefit} className="border-b border-pao-wine/10 pb-2">
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-14 sm:py-20">
        <div className="pao-reveal-group mx-auto grid w-full max-w-7xl grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-4">
            <SectionLabel>Cómo funciona</SectionLabel>
            <h2 className="mt-3 font-pao-display text-4xl leading-tight text-pao-wine">
              De la reserva al encuentro.
            </h2>
            <p className="mt-4 font-pao-body text-sm leading-6 text-pao-muted">
              El proceso es demostrativo en esta etapa. La disponibilidad y los
              enlaces de acceso se confirmarán al completar la reserva.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <ol className="pao-reveal-group divide-y divide-pao-wine/15 border-y border-pao-wine/15">
              {[
                ["Elige tu modalidad", "Virtual o presencial, según disponibilidad."],
                ["Selecciona fecha y hora", "Consulta el calendario en zona horaria de Ecuador."],
                ["Confirma tu reserva", "El horario se reserva temporalmente durante el checkout."],
                ["Nos encontramos", "Recibirás los detalles de acceso o ubicación por correo."],
              ].map(([title, text], index) => (
                <li key={title} className="grid grid-cols-[2rem_1fr] gap-4 py-5">
                  <span className="font-pao-body text-xs text-pao-muted">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-pao-display text-2xl leading-tight text-pao-wine">
                      {title}
                    </h3>
                    <p className="mt-1 font-pao-body text-sm leading-6 text-pao-muted">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-pao-wine px-6 py-14 text-pao-ivory sm:py-18">
        <div className="pao-reveal-group mx-auto grid w-full max-w-7xl grid-cols-12 items-center gap-8">
          <div className="col-span-12 md:col-span-8">
            <SectionLabel tone="butter">Un detalle importante</SectionLabel>
            <p className="mt-4 max-w-3xl font-pao-display text-3xl leading-tight text-pao-butter sm:text-4xl">
              Esta asesoría es un espacio de orientación. No garantiza resultados
              específicos ni sustituye servicios profesionales especializados.
            </p>
          </div>
          <div className="col-span-12 md:col-span-4 md:justify-self-end">
            <PrimaryLink href="/asesorias" tone="butter">
              Ver todas las asesorías
            </PrimaryLink>
          </div>
        </div>
      </section>

      <section className="px-6 py-14 sm:py-20">
        <div className="pao-reveal-group mx-auto grid w-full max-w-7xl grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-4">
            <SectionLabel>Preguntas frecuentes</SectionLabel>
            <h2 className="mt-3 font-pao-display text-4xl leading-tight text-pao-wine">
              Antes de reservar.
            </h2>
            <ArrowLink href="/demo#contacto" className="mt-5">
              Escríbenos
            </ArrowLink>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <div className="pao-reveal-group divide-y divide-pao-wine/15 border-y border-pao-wine/15">
              {advisoryFaqs.map((faq) => (
                <details key={faq.question} className="group py-4">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-pao-body text-sm font-semibold text-pao-wine">
                    {faq.question}
                    <span className="text-pao-muted transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl font-pao-body text-sm leading-6 text-pao-muted">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BookingModal
        advisory={advisory}
        open={bookingOpen}
        onClose={closeBooking}
      />
    </>
  );
}
