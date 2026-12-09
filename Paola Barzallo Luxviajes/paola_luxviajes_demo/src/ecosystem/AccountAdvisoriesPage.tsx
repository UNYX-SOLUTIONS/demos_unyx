import { useState } from "react";

import { demoReservations, type DemoReservation } from "./data";
import { AccountLayout } from "./AccountLayout";
import { ReservationManageModal } from "./ReservationManageModal";
import { ArrowLink, EmptyState, PrimaryButton, StatusBadge } from "./ui";

type Tab = "proximas" | "historial";

export function AccountAdvisoriesPage() {
  const empty =
    new URLSearchParams(window.location.search).get("vacio") === "1";
  const [tab, setTab] = useState<Tab>("proximas");
  const [selected, setSelected] = useState<DemoReservation | null>(null);

  const future = demoReservations.filter(
    (reservation) =>
      reservation.status !== "Completada" && reservation.status !== "Cancelada"
  );
  const history = demoReservations.filter(
    (reservation) =>
      reservation.status === "Completada" || reservation.status === "Cancelada"
  );
  const items = tab === "proximas" ? future : history;

  const statusTone = (status: DemoReservation["status"]) => {
    if (status === "Confirmada") return "positive" as const;
    if (status === "Cancelada") return "danger" as const;
    if (status === "Pendiente" || status === "Reagendada") return "pending" as const;
    return "muted" as const;
  };

  return (
    <AccountLayout
      active="asesorias"
      title="Mis asesorías"
      description="Tus próximas conversaciones y el historial de sesiones."
    >
      <div className="mt-5 flex gap-2">
        {[
          { id: "proximas" as const, label: "Próximas" },
          { id: "historial" as const, label: "Historial" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`border-b px-3 py-2 font-pao-body text-sm font-semibold transition-colors ${
              tab === item.id
                ? "border-pao-wine text-pao-wine"
                : "border-transparent text-pao-muted hover:text-pao-wine"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {empty || items.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title={
              tab === "proximas"
                ? "Tu próxima conversación puede empezar aquí."
                : "Todavía no hay sesiones en tu historial."
            }
            description={
              tab === "proximas"
                ? "Explora las asesorías y elige el espacio que mejor se adapte a lo que quieres trabajar."
                : "Cuando completes una asesoría, aparecerá aquí."
            }
            href="/asesorias"
            label="Explorar asesorías"
          />
        </div>
      ) : (
        <div className="mt-6 divide-y divide-pao-wine/15 border-y border-pao-wine/15">
          {items.map((reservation) => (
            <article key={reservation.id} className="py-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge tone={statusTone(reservation.status)}>
                      {reservation.status}
                    </StatusBadge>
                    <span className="font-pao-body text-[11px] text-pao-muted">
                      {reservation.id}
                    </span>
                  </div>
                  <h3 className="mt-2 font-pao-display text-2xl leading-tight text-pao-wine">
                    {reservation.name}
                  </h3>
                  <p className="mt-1 font-pao-body text-sm text-pao-muted">
                    {reservation.date} · {reservation.time} ·{" "}
                    {reservation.modality} · {reservation.duration}
                  </p>
                  {reservation.modality === "Virtual" &&
                    reservation.status === "Confirmada" && (
                      <p className="mt-2 font-pao-body text-xs text-pao-muted/80">
                        {reservation.meetingUrl}
                      </p>
                    )}
                  {reservation.modality === "Presencial" && (
                    <p className="mt-2 font-pao-body text-xs text-pao-muted/80">
                      {reservation.location}
                    </p>
                  )}
                </div>
                <PrimaryButton
                  tone="outline"
                  onClick={() => setSelected(reservation)}
                >
                  Ver detalles
                </PrimaryButton>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-8">
        <ArrowLink href="/asesorias">Explorar todas las asesorías</ArrowLink>
      </div>

      {selected && (
        <ReservationManageModal
          reservation={selected}
          open
          onClose={() => setSelected(null)}
        />
      )}
    </AccountLayout>
  );
}
