import { useState } from "react";

import { PaoImage } from "@/components/PaoImage";

import { formatPrice } from "./data";
import { usePaoEcosystem } from "./store";
import {
  EmptyState,
  EcoField,
  EcoInput,
  PrimaryButton,
  PrimaryLink,
  SectionLabel,
  StatusBadge,
} from "./ui";

type DemoState =
  | "preparado"
  | "slot"
  | "procesando"
  | "pendiente"
  | "rechazado"
  | "no-completado"
  | "reintentar"
  | "confirmado";

const stateCopy: Record<DemoState, { title: string; text: string; tone: "positive" | "pending" | "muted" | "danger" }> = {
  preparado: {
    title: "Pedido preparado",
    text: "Tus datos y la selección están listos para continuar.",
    tone: "muted",
  },
  slot: {
    title: "Horario no disponible",
    text: "La franja elegida dejó de estar disponible. Vuelve a seleccionar una fecha y hora.",
    tone: "pending",
  },
  procesando: {
    title: "Pago en procesamiento",
    text: "Estamos esperando la respuesta del medio de pago. No cierres esta ventana.",
    tone: "pending",
  },
  pendiente: {
    title: "Pago pendiente de confirmación",
    text: "La operación aún no ha sido confirmada. Te avisaremos cuando recibamos la respuesta.",
    tone: "pending",
  },
  rechazado: {
    title: "Pago rechazado",
    text: "El medio de pago no autorizó la operación. Puedes intentarlo nuevamente.",
    tone: "danger",
  },
  "no-completado": {
    title: "Pago no completado",
    text: "No recibimos una confirmación válida. Ningún acceso fue habilitado todavía.",
    tone: "danger",
  },
  reintentar: {
    title: "Reintento de pago",
    text: "Puedes volver a intentar con el mismo pedido sin duplicar tu selección.",
    tone: "pending",
  },
  confirmado: {
    title: "Compra confirmada",
    text: "El pago fue validado. Tu compra ya está lista para la confirmación final.",
    tone: "positive",
  },
};

export function CheckoutPage() {
  const { cart, cartSubtotal, user } = usePaoEcosystem();
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);
  const [demoState, setDemoState] = useState<DemoState>("preparado");

  const hasAdvisory = cart.some((item) => item.kind === "advisory");
  const hasProduct = cart.some((item) => item.kind === "product");
  const hasPendingPrice = cart.some((item) => item.price === null);
  const confirmationType = hasAdvisory && hasProduct ? "mixta" : hasAdvisory ? "asesoria" : "digital";

  if (cart.length === 0) {
    return (
      <div className="px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <EmptyState
            title="Tu carrito está esperando una aventura."
            description="Agrega una guía o una asesoría para ver el resumen de tu pedido y continuar al pago."
            href="/shop"
            label="Explorar la tienda"
          />
        </div>
      </div>
    );
  }

  const pay = () => {
    if (hasPendingPrice) {
      setError(
        "El precio de esta asesoría está por confirmar. El pago se habilitará cuando esté configurado."
      );
      return;
    }
    if (!accepted) {
      setError("Acepta los términos y la política de privacidad para continuar.");
      return;
    }
    setError("");
    setProcessing(true);
    window.setTimeout(() => {
      window.location.assign(`/checkout/confirmacion?tipo=${confirmationType}`);
    }, 900);
  };

  return (
    <div className="px-6 py-10 sm:py-14">
      <div className="mx-auto w-full max-w-7xl">
        <div className="pao-reveal-group flex flex-wrap items-end justify-between gap-4 border-b border-pao-wine/15 pb-6">
          <div>
            <SectionLabel>Compra segura</SectionLabel>
            <h1 className="mt-3 font-pao-display text-4xl leading-tight text-pao-wine sm:text-5xl">
              Un último paso para comenzar.
            </h1>
          </div>
          <a
            href="/shop"
            className="font-pao-body text-sm text-pao-muted transition-colors hover:text-pao-wine"
          >
            ← Seguir explorando
          </a>
        </div>

        <div className="mt-8 grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-7">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                pay();
              }}
              className="pao-reveal-group space-y-8"
              noValidate
            >
              <section>
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-pao-display text-2xl text-pao-wine">
                    Tus datos
                  </h2>
                  {user ? (
                    <StatusBadge tone="positive">Datos reutilizados</StatusBadge>
                  ) : (
                    <StatusBadge tone="muted">Compra como invitada</StatusBadge>
                  )}
                </div>
                <p className="mt-2 font-pao-body text-sm leading-6 text-pao-muted">
                  No necesitas crear una contraseña para comprar. Después de tu
                  primera compra podrás activar tu cuenta desde el correo.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <EcoField label="Nombres" htmlFor="checkout-first-name">
                    <EcoInput
                      id="checkout-first-name"
                      defaultValue={user?.firstName ?? ""}
                      autoComplete="given-name"
                      required
                    />
                  </EcoField>
                  <EcoField label="Apellidos" htmlFor="checkout-last-name">
                    <EcoInput
                      id="checkout-last-name"
                      defaultValue={user?.lastName ?? ""}
                      autoComplete="family-name"
                      required
                    />
                  </EcoField>
                  <EcoField label="Correo electrónico" htmlFor="checkout-email">
                    <EcoInput
                      id="checkout-email"
                      type="email"
                      defaultValue={user?.email ?? ""}
                      autoComplete="email"
                      required
                    />
                  </EcoField>
                  <EcoField label="Teléfono" htmlFor="checkout-phone">
                    <EcoInput
                      id="checkout-phone"
                      type="tel"
                      defaultValue={user?.phone ?? ""}
                      autoComplete="tel"
                    />
                  </EcoField>
                  <EcoField label="Identificación" htmlFor="checkout-id">
                    <EcoInput
                      id="checkout-id"
                      defaultValue={user?.idNumber ?? ""}
                      placeholder="Cédula o RUC"
                    />
                  </EcoField>
                  <EcoField label="Nombre de facturación" htmlFor="checkout-billing">
                    <EcoInput
                      id="checkout-billing"
                      defaultValue={user?.billingName ?? ""}
                      placeholder="Nombre o razón social"
                    />
                  </EcoField>
                </div>
              </section>

              <section className="border-t border-pao-wine/15 pt-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-pao-display text-2xl text-pao-wine">
                    Pago
                  </h2>
                  <span className="font-pao-body text-xs text-pao-muted">
                    Procesado por DATAFAST · demostración
                  </span>
                </div>
                <div className="mt-4 rounded-sm border border-pao-wine/20 bg-pao-surface p-5">
                  <p className="font-pao-body text-sm font-semibold text-pao-wine">
                    Pago con tarjeta
                  </p>
                  <p className="mt-2 max-w-xl font-pao-body text-xs leading-5 text-pao-muted">
                    La captura de los datos de tarjeta se realiza en el entorno
                    seguro de Datafast. Este prototipo no solicita números de
                    tarjeta, CVV ni credenciales bancarias.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <StatusBadge tone="muted">Datafast</StatusBadge>
                    <StatusBadge tone="muted">Pago seguro</StatusBadge>
                  </div>
                </div>

                <label className="mt-5 flex items-start gap-3 font-pao-body text-xs leading-5 text-pao-muted">
                  <input
                    type="checkbox"
                    checked={accepted}
                    onChange={(event) => setAccepted(event.target.checked)}
                    className="mt-0.5 accent-pao-wine"
                  />
                  <span>
                    Acepto los{" "}
                    <a
                      href="/terminos-y-condiciones"
                      className="underline underline-offset-2"
                    >
                      Términos y condiciones
                    </a>{" "}
                    y la{" "}
                    <a
                      href="/politica-de-privacidad"
                      className="underline underline-offset-2"
                    >
                      Política de privacidad
                    </a>
                    .
                  </span>
                </label>
                {error && (
                  <p role="alert" className="mt-3 font-pao-body text-sm text-[#9e3a32]">
                    {error}
                  </p>
                )}

                {hasPendingPrice && (
                  <p
                    role="status"
                    className="mt-4 font-pao-body text-xs leading-5 text-pao-muted"
                  >
                    El precio de esta asesoría está por confirmar. No se
                    habilitará ningún cobro hasta que se configure.
                  </p>
                )}

                <PrimaryButton
                  type="submit"
                  className="mt-5 w-full"
                  disabled={processing || hasPendingPrice}
                >
                  {hasPendingPrice
                    ? "Precio por confirmar"
                    : processing
                      ? "Procesando..."
                      : "Continuar al pago seguro"}
                </PrimaryButton>

                <p className="mt-3 font-pao-body text-[11px] leading-5 text-pao-muted/75">
                  Si tu pedido incluye una asesoría, el horario queda reservado
                  temporalmente hasta que el pago sea confirmado.
                </p>
              </section>

              <details className="border-t border-pao-wine/15 pt-5">
                <summary className="cursor-pointer font-pao-body text-xs font-semibold uppercase tracking-[0.16em] text-pao-muted">
                  Estados de demostración del checkout
                </summary>
                <p className="mt-3 font-pao-body text-xs leading-5 text-pao-muted/75">
                  Herramienta de prototipo para visualizar los estados de pago y
                  disponibilidad. No ejecuta operaciones reales.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(Object.keys(stateCopy) as DemoState[]).map((state) => (
                    <button
                      key={state}
                      type="button"
                      onClick={() => setDemoState(state)}
                      className={`rounded-full border px-3 py-1.5 font-pao-body text-[11px] font-semibold transition-colors ${
                        demoState === state
                          ? "border-pao-wine bg-pao-wine text-white"
                          : "border-pao-wine/20 text-pao-wine hover:bg-pao-butter/40"
                      }`}
                    >
                      {stateCopy[state].title}
                    </button>
                  ))}
                </div>
                <div className="mt-4 rounded-sm border border-pao-wine/15 bg-pao-surface-low p-4">
                  <StatusBadge tone={stateCopy[demoState].tone}>
                    {stateCopy[demoState].title}
                  </StatusBadge>
                  <p className="mt-2 font-pao-body text-sm leading-6 text-pao-muted">
                    {stateCopy[demoState].text}
                  </p>
                </div>
              </details>
            </form>
          </div>

          <aside className="pao-reveal pao-reveal--right col-span-12 lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="border border-pao-wine/15 bg-pao-surface-low/55 p-5 sm:p-6">
                <h2 className="font-pao-display text-2xl text-pao-wine">
                  Resumen del pedido
                </h2>
                <ul className="pao-reveal-group mt-5 divide-y divide-pao-wine/15">
                  {cart.map((item) => (
                    <li key={`${item.kind}-${item.id}`} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                      {item.image && (
                        <PaoImage
                          src={item.image}
                          alt=""
                          className="h-16 w-14 shrink-0 object-cover"
                          sizes="56px"
                          loading="lazy"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="font-pao-body text-sm font-semibold text-pao-wine">
                          {item.title}
                        </p>
                        <p className="mt-1 font-pao-body text-xs leading-5 text-pao-muted">
                          {item.subtitle}
                        </p>
                        {item.meta?.modality && (
                          <p className="mt-1 font-pao-body text-xs text-pao-muted">
                            {item.meta.modality} · {item.meta.date} · {item.meta.time}
                          </p>
                        )}
                      </div>
                      <span className="font-pao-body text-sm font-semibold text-pao-wine">
                        {item.price !== null
                          ? formatPrice(item.price, item.meta?.currency)
                          : "Precio por confirmar"}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 space-y-2 border-t border-pao-wine/15 pt-4 font-pao-body text-sm">
                  <div className="flex justify-between text-pao-muted">
                    <span>Subtotal</span>
                    <span>
                      {hasPendingPrice
                        ? "Por confirmar"
                        : formatPrice(cartSubtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-pao-muted">
                    <span>Impuestos</span>
                    <span>Incluidos</span>
                  </div>
                  <div className="flex justify-between border-t border-pao-wine/15 pt-3 text-base font-semibold text-pao-wine">
                    <span>Total</span>
                    <span>
                      {hasPendingPrice
                        ? "Por confirmar"
                        : formatPrice(cartSubtotal)}
                    </span>
                  </div>
                </div>
                <p className="mt-4 font-pao-body text-[11px] leading-5 text-pao-muted/75">
                  Recibirás la confirmación y las instrucciones de entrega en el
                  correo indicado.
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 border-t border-pao-wine/15 pt-4">
                <span className="font-pao-body text-xs text-pao-muted">
                  ¿Ya tienes una cuenta?
                </span>
                <PrimaryLink href="/mi-cuenta" tone="outline" className="!px-4 !py-2 !text-xs">
                  Mi cuenta
                </PrimaryLink>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
