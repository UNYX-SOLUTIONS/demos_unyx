import { demoUser, formatPrice, type DemoOrder } from "./data";
import { EcoModal, PrimaryButton, StatusBadge } from "./ui";

export function OrderDetailModal({
  order,
  open,
  onClose,
}: {
  order: DemoOrder;
  open: boolean;
  onClose: () => void;
}) {
  const tone =
    order.status === "Pagado"
      ? "positive"
      : order.status === "Rechazado" || order.status === "Cancelado"
        ? "danger"
        : "muted";

  return (
    <EcoModal
      open={open}
      onClose={onClose}
      eyebrow="Detalle del pedido"
      title={order.id}
    >
      <div className="flex flex-wrap items-center gap-3">
        <StatusBadge tone={tone}>{order.status}</StatusBadge>
        <span className="font-pao-body text-xs text-pao-muted">{order.date}</span>
      </div>

      <div className="mt-5 border-y border-pao-wine/15 py-4">
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-pao-muted">
          Datos de facturación
        </span>
        <p className="mt-2 font-pao-body text-sm text-pao-wine">
          {demoUser.billingName}
        </p>
        <p className="mt-1 font-pao-body text-xs text-pao-muted">
          {demoUser.email} · {demoUser.idNumber}
        </p>
      </div>

      <ul className="mt-5 divide-y divide-pao-wine/15 border-b border-pao-wine/15">
        {order.items.map((item) => (
          <li
            key={item.name}
            className="flex items-start justify-between gap-4 py-3 font-pao-body text-sm"
          >
            <span>
              <span className="block font-semibold text-pao-wine">{item.name}</span>
              <span className="text-xs text-pao-muted">{item.detail}</span>
            </span>
            <span className="shrink-0 text-pao-wine">{formatPrice(item.price)}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 space-y-2 font-pao-body text-sm">
        <div className="flex justify-between text-pao-muted">
          <span>Subtotal</span>
          <span>{formatPrice(order.total)}</span>
        </div>
        <div className="flex justify-between text-pao-muted">
          <span>Impuestos</span>
          <span>Incluidos</span>
        </div>
        <div className="flex justify-between border-t border-pao-wine/15 pt-3 font-semibold text-pao-wine">
          <span>Total</span>
          <span>{formatPrice(order.total)}</span>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <PrimaryButton
          tone="outline"
          onClick={() =>
            window.alert(
              "Demostración: el comprobante estará disponible cuando se habilite la facturación real."
            )
          }
        >
          Ver comprobante
        </PrimaryButton>
        <PrimaryButton onClick={onClose}>Cerrar</PrimaryButton>
      </div>
    </EcoModal>
  );
}
