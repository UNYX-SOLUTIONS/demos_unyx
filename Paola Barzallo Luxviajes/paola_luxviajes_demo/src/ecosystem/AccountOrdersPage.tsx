import { useState } from "react";

import { demoOrders, formatPrice, type DemoOrder } from "./data";
import { AccountLayout } from "./AccountLayout";
import { OrderDetailModal } from "./OrderDetailModal";
import { ArrowLink, EmptyState, PrimaryButton, StatusBadge } from "./ui";

export function AccountOrdersPage() {
  const empty =
    new URLSearchParams(window.location.search).get("vacio") === "1";
  const [selected, setSelected] = useState<DemoOrder | null>(null);

  const tone = (status: DemoOrder["status"]) => {
    if (status === "Pagado") return "positive" as const;
    if (status === "Pendiente") return "pending" as const;
    if (status === "Rechazado" || status === "Cancelado") return "danger" as const;
    return "muted" as const;
  };

  return (
    <AccountLayout
      active="pedidos"
      title="Mis pedidos"
      description="Un historial sencillo de tus compras y reservas."
    >
      {empty ? (
        <div className="mt-8">
          <EmptyState
            title="Todavía no hay pedidos en tu cuenta."
            description="Cuando compres una guía o reserves una asesoría, encontrarás aquí todos los detalles."
            href="/shop"
            label="Explorar la tienda"
          />
        </div>
      ) : (
        <div className="mt-6 divide-y divide-pao-wine/15 border-y border-pao-wine/15">
          {demoOrders.map((order) => (
            <article key={order.id} className="py-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-pao-body text-sm font-semibold text-pao-wine">
                      {order.id}
                    </span>
                    <StatusBadge tone={tone(order.status)}>{order.status}</StatusBadge>
                  </div>
                  <p className="mt-1 font-pao-body text-xs text-pao-muted">
                    {order.date} · {order.items.length}{" "}
                    {order.items.length === 1 ? "concepto" : "conceptos"}
                  </p>
                  <p className="mt-2 font-pao-body text-sm text-pao-muted">
                    {order.items.map((item) => item.name).join(" · ")}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-pao-body text-sm font-semibold text-pao-wine">
                    {formatPrice(order.total)}
                  </span>
                  <PrimaryButton
                    tone="outline"
                    onClick={() => setSelected(order)}
                  >
                    Ver detalles
                  </PrimaryButton>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-8">
        <ArrowLink href="/shop">Seguir explorando</ArrowLink>
      </div>

      {selected && (
        <OrderDetailModal
          order={selected}
          open
          onClose={() => setSelected(null)}
        />
      )}
    </AccountLayout>
  );
}
