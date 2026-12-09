import { useState } from "react";

import { formatPrice, type DemoReservation } from "./data";
import { EcoModal, PrimaryButton, StatusBadge } from "./ui";

type ManageMode = "detail" | "rebook" | "cancel" | "success";

const newDates = ["19 dic 2026", "20 dic 2026", "23 dic 2026"];
const newTimes = ["09:00", "12:00", "16:30"];

export function ReservationManageModal({
  reservation,
  open,
  onClose,
}: {
  reservation: DemoReservation;
  open: boolean;
  onClose: () => void;
}) {
  const [mode, setMode] = useState<ManageMode>("detail");
  const [newDate, setNewDate] = useState<string | null>(null);
  const [newTime, setNewTime] = useState<string | null>(null);

  const close = () => {
    setMode("detail");
    setNewDate(null);
    setNewTime(null);
    onClose();
  };

  const statusTone =
    reservation.status === "Confirmada"
      ? "positive"
      : reservation.status === "Cancelada"
        ? "danger"
        : "muted";

  return (
    <EcoModal
      open={open}
      onClose={close}
      eyebrow="Detalle de reserva"
      title={reservation.name}
    >
      {mode === "success" ? (
        <div className="py-4 text-center">
          <span aria-hidden="true" className="text-2xl text-pao-butter">
            ✦
          </span>
          <h3 className="mt-3 font-pao-display text-3xl text-pao-wine">
            Solicitud registrada.
          </h3>
          <p className="mx-auto mt-3 max-w-md font-pao-body text-sm leading-6 text-pao-muted">
            En la experiencia final recibirás una confirmación por correo cuando
            el equipo valide el cambio.
          </p>
          <PrimaryButton className="mt-6" onClick={close}>
            Cerrar
          </PrimaryButton>
        </div>
      ) : mode === "rebook" ? (
        <div>
          <p className="font-pao-body text-sm leading-6 text-pao-muted">
            Reserva actual: <strong>{reservation.date}</strong> ·{" "}
            {reservation.time} · {reservation.modality}
          </p>
          <h3 className="mt-5 font-pao-display text-2xl text-pao-wine">
            Nueva fecha
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {newDates.map((date) => (
              <button
                key={date}
                type="button"
                onClick={() => setNewDate(date)}
                className={`rounded-sm border px-3 py-2 font-pao-body text-xs transition-colors ${
                  newDate === date
                    ? "border-pao-wine bg-pao-wine text-white"
                    : "border-pao-wine/20 text-pao-wine hover:bg-pao-butter/40"
                }`}
              >
                {date}
              </button>
            ))}
          </div>
          <h3 className="mt-5 font-pao-display text-2xl text-pao-wine">
            Nuevo horario
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {newTimes.map((time) => (
              <button
                key={time}
                type="button"
                onClick={() => setNewTime(time)}
                className={`pao-time-slot !min-w-[5rem] ${
                  newTime === time ? "pao-time-slot--selected" : ""
                }`}
              >
                {time}
              </button>
            ))}
          </div>
          <div className="mt-8 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setMode("detail")}
              className="font-pao-body text-sm font-semibold text-pao-wine"
            >
              Volver
            </button>
            <PrimaryButton
              disabled={!newDate || !newTime}
              onClick={() => setMode("success")}
            >
              Confirmar reagendamiento
            </PrimaryButton>
          </div>
        </div>
      ) : mode === "cancel" ? (
        <div>
          <h3 className="font-pao-display text-2xl text-pao-wine">
            Cancelar esta reserva
          </h3>
          <p className="mt-3 font-pao-body text-sm leading-6 text-pao-muted">
            La solicitud está sujeta a las condiciones comerciales y legales
            aplicables. No se garantiza automáticamente un reembolso; el equipo
            revisará el caso y comunicará el resultado.
          </p>
          <div className="mt-6 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setMode("detail")}
              className="font-pao-body text-sm font-semibold text-pao-wine"
            >
              Volver
            </button>
            <PrimaryButton tone="outline" onClick={() => setMode("success")}>
              Solicitar cancelación
            </PrimaryButton>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge tone={statusTone}>{reservation.status}</StatusBadge>
            <span className="font-pao-body text-xs text-pao-muted">
              {reservation.id}
            </span>
          </div>
          <dl className="mt-5 grid gap-4 border-y border-pao-wine/15 py-5 font-pao-body text-sm sm:grid-cols-2">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.12em] text-pao-muted">
                Fecha y hora
              </dt>
              <dd className="mt-1 capitalize text-pao-wine">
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
                Precio
              </dt>
              <dd className="mt-1 text-pao-wine">
                {formatPrice(reservation.price)}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-[10px] uppercase tracking-[0.12em] text-pao-muted">
                Acceso o ubicación
              </dt>
              <dd className="mt-1 text-pao-wine">
                {reservation.modality === "Virtual"
                  ? reservation.meetingUrl
                  : reservation.location}
              </dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-wrap gap-3">
            <PrimaryButton
              tone="outline"
              onClick={() =>
                window.alert(
                  "Demostración: el evento de calendario no se genera en este prototipo."
                )
              }
            >
              Añadir al calendario
            </PrimaryButton>
            {reservation.modality === "Virtual" && (
              <PrimaryButton
                tone="outline"
                onClick={() =>
                  window.alert(
                    "Demostración: el acceso a la reunión se habilitará cuando el enlace esté disponible."
                  )
                }
              >
                Acceder a la reunión
              </PrimaryButton>
            )}
          </div>

          <div className="mt-7 border-t border-pao-wine/15 pt-5">
            <div className="flex flex-wrap items-center gap-3">
              <PrimaryButton
                disabled={!reservation.canManage}
                onClick={() => setMode("rebook")}
              >
                Reagendar
              </PrimaryButton>
              <button
                type="button"
                disabled={!reservation.canManage}
                onClick={() => setMode("cancel")}
                className="font-pao-body text-sm font-semibold text-pao-wine underline underline-offset-4 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Cancelar reserva
              </button>
            </div>
            <p className="mt-3 font-pao-body text-xs leading-5 text-pao-muted">
              {reservation.canManage
                ? "Puedes solicitar cambios hasta 3 horas antes del inicio de la sesión, sujeto a disponibilidad."
                : "El plazo para reagendar o cancelar esta reserva ya finalizó. Escríbenos si necesitas ayuda adicional."}
            </p>
          </div>
        </div>
      )}
    </EcoModal>
  );
}
