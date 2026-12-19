import { useState } from "react";

import type { Advisory } from "./data";
import { formatPrice } from "./data";
import { usePaoEcosystem } from "./store";
import { EcoModal, PrimaryButton } from "./ui";

type BookingModalProps = {
  advisory: Advisory;
  open: boolean;
  onClose: () => void;
};

const TIME_SLOTS = ["09:00", "10:30", "12:00", "15:00", "16:30"];

function toDateKey(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function formatDateKey(key: string) {
  const [year, month, day] = key.split("-").map(Number);
  return new Intl.DateTimeFormat("es-EC", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
}

export function BookingModal({ advisory, open, onClose }: BookingModalProps) {
  const { addToCart } = usePaoEcosystem();
  const today = new Date();
  const [step, setStep] = useState(1);
  const [modality, setModality] = useState<string | null>(
    advisory.modalities.length === 1 ? advisory.modalities[0] : null
  );
  const [dateKey, setDateKey] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [monthCursor, setMonthCursor] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const year = monthCursor.getFullYear();
  const month = monthCursor.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const todayStart = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );
  const selectedDay = dateKey ? Number(dateKey.split("-")[2]) : null;
  const occupiedSlots = new Set(
    selectedDay !== null
      ? [
          "10:30",
          ...(selectedDay % 2 === 0 ? ["15:00"] : []),
          ...(selectedDay % 5 === 0 ? ["09:00"] : []),
        ]
      : []
  );
  const noSlots = selectedDay !== null && selectedDay % 7 === 0;
  const slots = noSlots ? [] : TIME_SLOTS;

  const next = () => setStep((current) => Math.min(3, current + 1));
  const back = () => setStep((current) => Math.max(1, current - 1));

  const durationLabel = advisory.duration ?? "Duración por confirmar";
  const priceLabel =
    advisory.price !== null
      ? formatPrice(advisory.price, advisory.currency)
      : advisory.priceLabel ?? "Precio por confirmar";

  const finish = () => {
    if (!modality || !dateKey || !time) return;

    addToCart({
      id: `${advisory.slug}-${dateKey}-${time}`,
      kind: "advisory",
      title: advisory.name,
      subtitle: `${modality} · ${
        advisory.duration ? `Sesión de ${advisory.duration}` : durationLabel
      }`,
      price: advisory.price,
      image: advisory.image,
      meta: {
        modality,
        date: formatDateKey(dateKey),
        time,
        duration: advisory.duration,
        advisorySlug: advisory.slug,
        advisoryId: advisory.id,
        destination: advisory.destination,
        currency: advisory.currency,
      },
    });
    onClose();
    window.location.assign("/checkout");
  };

  return (
    <EcoModal
      open={open}
      onClose={onClose}
      eyebrow="Reserva de asesoría"
      title={advisory.name}
      wide
    >
      <div className="flex items-center gap-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="flex flex-1 items-center gap-2">
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-pao-body text-[11px] font-semibold ${
                step >= item
                  ? "border-pao-wine bg-pao-wine text-white"
                  : "border-pao-wine/25 text-pao-muted"
              }`}
            >
              {item}
            </span>
            <span
              className={`hidden font-pao-body text-[11px] font-semibold uppercase tracking-[0.14em] sm:block ${
                step >= item ? "text-pao-wine" : "text-pao-muted/60"
              }`}
            >
              {item === 1 ? "Modalidad" : item === 2 ? "Fecha y hora" : "Confirmación"}
            </span>
            {item < 3 && (
              <span
                className={`h-px flex-1 ${
                  step > item ? "bg-pao-wine/50" : "bg-pao-wine/15"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="mt-8">
          <div className="grid gap-8 md:grid-cols-[1fr_15rem]">
            <div>
              <h3 className="font-pao-display text-3xl text-pao-wine">
                Elige la modalidad
              </h3>
              <p className="mt-2 max-w-lg font-pao-body text-sm leading-6 text-pao-muted">
                Ambos formatos buscan ofrecerte un espacio cómodo para conversar
                y trabajar en lo que necesitas.
              </p>
              <div className="mt-5 grid gap-3">
                {advisory.modalities.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setModality(option)}
                    className={`flex items-center justify-between rounded-sm border px-4 py-4 text-left transition-colors ${
                      modality === option
                        ? "border-pao-wine bg-pao-butter/45"
                        : "border-pao-wine/20 hover:border-pao-wine/45"
                    }`}
                  >
                    <span>
                      <span className="block font-pao-body text-sm font-semibold text-pao-wine">
                        {option}
                      </span>
                      <span className="mt-1 block font-pao-body text-xs text-pao-muted">
                        {option === "Virtual"
                          ? "Sesión por videollamada."
                          : "Encuentro presencial coordinado previamente."}
                      </span>
                    </span>
                    <span
                      className={`h-4 w-4 rounded-full border ${
                        modality === option
                          ? "border-pao-wine bg-pao-wine"
                          : "border-pao-wine/30"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <aside className="border-t border-pao-wine/15 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-pao-muted">
                Resumen
              </span>
              <p className="mt-2 font-pao-display text-2xl leading-tight text-pao-wine">
                {advisory.name}
              </p>
              <p className="mt-2 font-pao-body text-sm text-pao-muted">
                {durationLabel} · {advisory.modalities.join(" / ")}
              </p>
              <p className="mt-4 font-pao-body text-lg font-semibold text-pao-wine">
                {priceLabel}
              </p>
              <p className="mt-2 font-pao-body text-[11px] leading-5 text-pao-muted/75">
                {advisory.price !== null
                  ? "Precio demostrativo. Se confirma antes del pago."
                  : "Precio por confirmar. El pago se habilitará cuando esté configurado."}
              </p>
            </aside>
          </div>
          <div className="mt-8 flex justify-end">
            <PrimaryButton disabled={!modality} onClick={next}>
              Continuar
            </PrimaryButton>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="mt-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-pao-display text-3xl text-pao-wine">
                Elige fecha y horario
              </h3>
              <p className="mt-2 font-pao-body text-sm text-pao-muted">
                Zona horaria: Ecuador continental · UTC-5
              </p>
            </div>
            <span className="font-pao-body text-xs text-pao-muted">
              {modality ?? "Modalidad por confirmar"}
            </span>
          </div>

          <div className="mt-6 grid gap-8 md:grid-cols-[1.15fr_1fr]">
            <div className="rounded-sm border border-pao-wine/15 p-4">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setMonthCursor(
                      new Date(year, month - 1, 1)
                    )
                  }
                  disabled={
                    year === today.getFullYear() && month === today.getMonth()
                  }
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-pao-wine/20 text-pao-wine disabled:opacity-30"
                  aria-label="Mes anterior"
                >
                  ‹
                </button>
                <span className="font-pao-body text-sm font-semibold capitalize text-pao-wine">
                  {new Intl.DateTimeFormat("es-EC", {
                    month: "long",
                    year: "numeric",
                  }).format(monthCursor)}
                </span>
                <button
                  type="button"
                  onClick={() => setMonthCursor(new Date(year, month + 1, 1))}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-pao-wine/20 text-pao-wine"
                  aria-label="Mes siguiente"
                >
                  ›
                </button>
              </div>

              <div className="mt-4 grid grid-cols-7 gap-1 text-center font-pao-body text-[10px] uppercase tracking-[0.12em] text-pao-muted">
                {["D", "L", "M", "M", "J", "V", "S"].map((day, index) => (
                  <span key={`${day}-${index}`}>{day}</span>
                ))}
              </div>
              <div className="pao-calendar-grid mt-2">
                {Array.from({ length: firstDay }).map((_, index) => (
                  <span key={`blank-${index}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, index) => {
                  const day = index + 1;
                  const date = new Date(year, month, day);
                  const key = toDateKey(year, month, day);
                  const past = date < todayStart;
                  const unavailable = day % 6 === 0;
                  const selected = dateKey === key;

                  return (
                    <button
                      key={key}
                      type="button"
                      disabled={past || unavailable}
                      onClick={() => {
                        setDateKey(key);
                        setTime(null);
                      }}
                      className={`pao-calendar-day ${
                        selected ? "pao-calendar-day--selected" : ""
                      } ${unavailable ? "pao-calendar-day--unavailable" : ""}`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 font-pao-body text-[11px] text-pao-muted">
                Disponibilidad demostrativa. Las fechas tachadas no están
                disponibles.
              </p>
            </div>

            <div>
              {!dateKey ? (
                <div className="rounded-sm border border-pao-wine/15 bg-pao-surface-low/60 p-6">
                  <p className="font-pao-body text-sm leading-6 text-pao-muted">
                    Selecciona una fecha del calendario para ver los horarios
                    disponibles.
                  </p>
                </div>
              ) : slots.length === 0 ? (
                <div className="rounded-sm border border-pao-wine/15 bg-pao-surface-low/60 p-6">
                  <h4 className="font-pao-display text-2xl text-pao-wine">
                    No hay horarios disponibles.
                  </h4>
                  <p className="mt-2 font-pao-body text-sm leading-6 text-pao-muted">
                    Prueba con otra fecha. La disponibilidad puede cambiar antes
                    de confirmar tu reserva.
                  </p>
                </div>
              ) : (
                <>
                  <p className="font-pao-body text-sm font-semibold capitalize text-pao-wine">
                    {formatDateKey(dateKey)}
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {slots.map((slot) => {
                      const occupied = occupiedSlots.has(slot);
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={occupied}
                          onClick={() => setTime(slot)}
                          className={`pao-time-slot ${
                            time === slot ? "pao-time-slot--selected" : ""
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-3 font-pao-body text-[11px] text-pao-muted">
                    Horarios ocupados aparecen deshabilitados. Cada horario
                    corresponde a una única reserva.
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={back}
              className="font-pao-body text-sm font-semibold text-pao-wine"
            >
              Volver
            </button>
            <PrimaryButton disabled={!dateKey || !time} onClick={next}>
              Continuar
            </PrimaryButton>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_16rem]">
          <div>
            <h3 className="font-pao-display text-3xl text-pao-wine">
              Confirma tu selección
            </h3>
            <p className="mt-2 max-w-lg font-pao-body text-sm leading-6 text-pao-muted">
              La cita todavía no está confirmada. El horario quedará reservado
              temporalmente mientras completas el pago.
            </p>
            <label className="mt-6 block space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-pao-muted">
                ¿Qué te gustaría abordar? (opcional)
              </span>
              <textarea
                value={note}
                onChange={(event) => setNote(event.target.value)}
                rows={4}
                className="w-full rounded-sm border border-pao-wine/20 bg-pao-surface px-4 py-3 font-pao-body text-sm text-pao-ink outline-none transition-colors focus:border-pao-wine"
                placeholder="Cuéntame un poco sobre tu contexto."
              />
            </label>
          </div>
          <aside className="border-t border-pao-wine/15 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-pao-muted">
              Tu reserva
            </span>
            <h4 className="mt-2 font-pao-display text-2xl leading-tight text-pao-wine">
              {advisory.name}
            </h4>
            <dl className="mt-4 space-y-3 font-pao-body text-sm">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.12em] text-pao-muted">
                  Modalidad
                </dt>
                <dd className="mt-1 text-pao-wine">{modality}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.12em] text-pao-muted">
                  Fecha
                </dt>
                <dd className="mt-1 capitalize text-pao-wine">
                  {dateKey ? formatDateKey(dateKey) : "Por definir"}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.12em] text-pao-muted">
                  Hora
                </dt>
                <dd className="mt-1 text-pao-wine">
                  {time ?? "Por definir"} · UTC-5
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.12em] text-pao-muted">
                  Duración
                </dt>
                <dd className="mt-1 text-pao-wine">{durationLabel}</dd>
              </div>
              <div className="border-t border-pao-wine/15 pt-3">
                <dt className="text-[10px] uppercase tracking-[0.12em] text-pao-muted">
                  Precio
                </dt>
                <dd className="mt-1 font-semibold text-pao-wine">
                  {priceLabel}
                </dd>
              </div>
            </dl>
          </aside>

          <div className="md:col-span-2 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={back}
              className="font-pao-body text-sm font-semibold text-pao-wine"
            >
              Volver
            </button>
            <PrimaryButton onClick={finish}>
              {advisory.price !== null
                ? "Continuar al pago"
                : "Continuar con la reserva"}
            </PrimaryButton>
          </div>
        </div>
      )}

      <p className="mt-8 border-t border-pao-wine/15 pt-4 font-pao-body text-[11px] leading-5 text-pao-muted/75">
        Demostración de reserva. No se procesan pagos ni se confirman citas
        reales desde este prototipo. La disponibilidad es referencial.
      </p>
    </EcoModal>
  );
}
