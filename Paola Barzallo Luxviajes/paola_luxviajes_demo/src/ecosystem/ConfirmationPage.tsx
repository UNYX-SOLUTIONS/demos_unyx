import { Check } from "lucide-react";

import { demoReservations, demoUser, formatPrice } from "./data";
import { usePaoEcosystem } from "./store";
import {
  ArrowLink,
  PrimaryButton,
  PrimaryLink,
  SectionLabel,
  StatusBadge,
} from "./ui";

export function ConfirmationPage({ type = "digital" }: { type?: string }) {
  const { user } = usePaoEcosystem();
  const kind = type === "asesoria" || type === "mixta" ? type : "digital";
  const showDigital = kind === "digital" || kind === "mixta";
  const showAdvisory = kind === "asesoria" || kind === "mixta";
  const reservation = demoReservations[0];
  const email = user?.email ?? demoUser.email;

  return (
    <div className="px-6 py-14 sm:py-20">
      <div className="mx-auto w-full max-w-5xl">
        <div className="pao-reveal-group border-b border-pao-wine/15 pb-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-pao-wine/25 text-pao-wine">
            <Check className="h-4 w-4" />
          </div>
          <SectionLabel>
            {showAdvisory && !showDigital
              ? "Reserva registrada"
              : "Compra registrada"}
          </SectionLabel>
          <h1 className="mt-3 max-w-3xl font-pao-display text-4xl leading-[1.02] text-pao-wine sm:text-5xl lg:text-6xl">
            {showAdvisory && !showDigital
              ? "¡Nos vemos pronto!"
              : "¡Tu próxima aventura comienza aquí!"}
          </h1>
          <p className="mt-4 max-w-2xl font-pao-body text-sm leading-6 text-pao-muted">
            Este es un estado de demostración. En la experiencia final, la
            confirmación se mostrará cuando el pago haya sido validado.
          </p>
        </div>

        <div className="pao-reveal-group mt-8 grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-7">
            {showDigital && (
              <section className="rounded-sm border border-pao-wine/15 bg-pao-surface-low/55 p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-pao-muted">
                      Pedido digital
                    </span>
                    <h2 className="mt-2 font-pao-display text-3xl text-pao-wine">
                      New York Travel Guide
                    </h2>
                  </div>
                  <StatusBadge tone="positive">Pagado · Demo</StatusBadge>
                </div>
                <dl className="mt-6 grid gap-4 border-t border-pao-wine/15 pt-4 font-pao-body text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.12em] text-pao-muted">
                      Número de pedido
                    </dt>
                    <dd className="mt-1 text-pao-wine">PAO-2026-014</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.12em] text-pao-muted">
                      Total pagado
                    </dt>
                    <dd className="mt-1 text-pao-wine">{formatPrice(24)}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.12em] text-pao-muted">
                      Correo asociado
                    </dt>
                    <dd className="mt-1 break-all text-pao-wine">{email}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.12em] text-pao-muted">
                      Entrega
                    </dt>
                    <dd className="mt-1 text-pao-wine">PDF por correo</dd>
                  </div>
                </dl>
                <p className="mt-5 font-pao-body text-xs leading-5 text-pao-muted">
                  Recibirás las instrucciones de acceso en el correo indicado. Si
                  es tu primera compra, también recibirás una invitación segura
                  para activar tu cuenta.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <PrimaryLink href="/mi-cuenta/guias">Ver mis guías</PrimaryLink>
                  <ArrowLink href="/shop">Seguir explorando</ArrowLink>
                </div>
              </section>
            )}

            {showAdvisory && (
              <section
                className={`${showDigital ? "mt-8" : ""} rounded-sm border border-pao-wine/15 bg-pao-surface-low/55 p-6`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-pao-muted">
                      Asesoría reservada
                    </span>
                    <h2 className="mt-2 font-pao-display text-3xl text-pao-wine">
                      {reservation.name}
                    </h2>
                  </div>
                  <StatusBadge tone="positive">Confirmada · Demo</StatusBadge>
                </div>
                <dl className="mt-6 grid gap-4 border-t border-pao-wine/15 pt-4 font-pao-body text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.12em] text-pao-muted">
                      Fecha y hora
                    </dt>
                    <dd className="mt-1 text-pao-wine">
                      {reservation.date} · {reservation.time} · UTC-5
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.12em] text-pao-muted">
                      Modalidad
                    </dt>
                    <dd className="mt-1 text-pao-wine">{reservation.modality}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.12em] text-pao-muted">
                      Duración
                    </dt>
                    <dd className="mt-1 text-pao-wine">{reservation.duration}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.12em] text-pao-muted">
                      Número de reserva
                    </dt>
                    <dd className="mt-1 text-pao-wine">{reservation.id}</dd>
                  </div>
                </dl>
                <p className="mt-5 font-pao-body text-xs leading-5 text-pao-muted">
                  {reservation.modality === "Virtual"
                    ? "El enlace de la reunión aparecerá cuando esté disponible."
                    : reservation.location}{" "}
                  Recibirás un recordatorio 15 minutos antes de la sesión.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <PrimaryButton
                    tone="outline"
                    onClick={() =>
                      window.alert(
                        "Demostración: el evento de calendario no se genera en este prototipo."
                      )
                    }
                  >
                    Añadir a mi calendario
                  </PrimaryButton>
                  <PrimaryLink href="/mi-cuenta/asesorias">
                    Ver mis asesorías
                  </PrimaryLink>
                  {!showDigital && (
                    <ArrowLink href="/demo#inicio">Volver al inicio</ArrowLink>
                  )}
                </div>
              </section>
            )}
          </div>

          <aside className="col-span-12 lg:col-span-4 lg:col-start-9">
            <div className="border-t border-pao-wine/15 pt-5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-pao-muted">
                Siguiente paso
              </span>
              <p className="mt-3 font-pao-display text-2xl leading-tight text-pao-wine">
                Todo lo que sigue también forma parte del viaje.
              </p>
              <p className="mt-3 font-pao-body text-sm leading-6 text-pao-muted">
                Revisa tus productos y reservas desde tu cuenta, o continúa
                explorando el universo de Pao Barzallo.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <PrimaryLink href="/mi-cuenta">Ir a mi cuenta</PrimaryLink>
                <ArrowLink href="/demo#inicio">Volver al inicio</ArrowLink>
              </div>
            </div>
          </aside>
        </div>

        <p className="pao-reveal mt-10 border-t border-pao-wine/15 pt-4 font-pao-body text-xs leading-5 text-pao-muted/75">
          Demostración de confirmación. Los datos de pedido, pago y reserva son
          provisionales y no corresponden a una operación real.
        </p>
      </div>
    </div>
  );
}
