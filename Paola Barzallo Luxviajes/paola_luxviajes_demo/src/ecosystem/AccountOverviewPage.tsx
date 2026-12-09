import { PaoImage } from "@/components/PaoImage";

import {
  demoGuides,
  demoOrders,
  demoReservations,
  formatPrice,
} from "./data";
import { AccountLayout } from "./AccountLayout";
import { ArrowLink, PrimaryLink, StatusBadge } from "./ui";

export function AccountOverviewPage() {
  const empty =
    new URLSearchParams(window.location.search).get("vacio") === "1";
  const nextReservation = demoReservations.find(
    (reservation) => reservation.status === "Confirmada"
  );

  return (
    <AccountLayout active="overview">
      <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-pao-muted">
        Tu espacio de demostración
      </p>

      <div className="grid gap-5 md:grid-cols-2">
        <section className="border-t border-pao-wine/15 pt-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-pao-muted">
              Últimas guías
            </span>
            <ArrowLink href="/mi-cuenta/guias">Ver todas</ArrowLink>
          </div>
          {empty ? (
            <p className="mt-5 font-pao-body text-sm leading-6 text-pao-muted">
              Aún no tienes guías. Explora la tienda para encontrar tu próximo
              destino.
            </p>
          ) : (
            <div className="mt-4 flex gap-4">
              <PaoImage
                src={demoGuides[0].image}
                alt=""
                className="h-24 w-20 object-cover"
                sizes="80px"
                loading="lazy"
              />
              <div>
                <p className="font-pao-display text-xl leading-tight text-pao-wine">
                  {demoGuides[0].name}
                </p>
                <p className="mt-1 font-pao-body text-xs text-pao-muted">
                  Comprada el {demoGuides[0].purchasedAt}
                </p>
                <PrimaryLink
                  href="/mi-cuenta/guias"
                  tone="outline"
                  className="mt-3 !px-3 !py-2 !text-[11px]"
                >
                  Abrir biblioteca
                </PrimaryLink>
              </div>
            </div>
          )}
        </section>

        <section className="border-t border-pao-wine/15 pt-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-pao-muted">
              Próxima asesoría
            </span>
            <ArrowLink href="/mi-cuenta/asesorias">Ver todas</ArrowLink>
          </div>
          {empty || !nextReservation ? (
            <p className="mt-5 font-pao-body text-sm leading-6 text-pao-muted">
              No tienes asesorías próximas. Cuando reserves, tu próxima
              conversación aparecerá aquí.
            </p>
          ) : (
            <div className="mt-4">
              <p className="font-pao-display text-xl leading-tight text-pao-wine">
                {nextReservation.name}
              </p>
              <p className="mt-1 font-pao-body text-xs text-pao-muted">
                {nextReservation.date} · {nextReservation.time} ·{" "}
                {nextReservation.modality}
              </p>
              <div className="mt-3">
                <StatusBadge tone="positive">{nextReservation.status}</StatusBadge>
              </div>
            </div>
          )}
        </section>
      </div>

      <section className="mt-10 border-t border-pao-wine/15 pt-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-pao-muted">
            Últimos pedidos
          </span>
          <ArrowLink href="/mi-cuenta/pedidos">Ver historial</ArrowLink>
        </div>
        {empty ? (
          <p className="mt-5 font-pao-body text-sm leading-6 text-pao-muted">
            Todavía no hay pedidos en esta cuenta.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-pao-wine/15 border-y border-pao-wine/15">
            {demoOrders.slice(0, 2).map((order) => (
              <a
                key={order.id}
                href="/mi-cuenta/pedidos"
                className="flex flex-wrap items-center justify-between gap-3 py-4 transition-colors hover:bg-pao-butter/20"
              >
                <span>
                  <span className="block font-pao-body text-sm font-semibold text-pao-wine">
                    {order.id}
                  </span>
                  <span className="font-pao-body text-xs text-pao-muted">
                    {order.date} · {order.items[0]?.name}
                  </span>
                </span>
                <span className="flex items-center gap-4">
                  <StatusBadge
                    tone={order.status === "Pagado" ? "positive" : "muted"}
                  >
                    {order.status}
                  </StatusBadge>
                  <span className="font-pao-body text-sm font-semibold text-pao-wine">
                    {formatPrice(order.total)}
                  </span>
                </span>
              </a>
            ))}
          </div>
        )}
      </section>

      <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-pao-wine/15 pt-5">
        <ArrowLink href="/shop">Explorar la tienda</ArrowLink>
        <ArrowLink href="/asesorias">Explorar asesorías</ArrowLink>
      </div>
    </AccountLayout>
  );
}
