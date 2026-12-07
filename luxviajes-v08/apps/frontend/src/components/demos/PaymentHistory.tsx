import type { Payment, PaymentStatus } from "@/types";
import { formatUsd } from "@/utils/format";

const labelByStatus: Record<PaymentStatus, string> = {
  approved: "Aprobado",
  pending: "Pendiente",
  rejected: "Rechazado",
};

const toneByStatus: Record<PaymentStatus, string> = {
  approved: "text-emerald-700",
  pending: "text-amber-700",
  rejected: "text-red-700",
};

export function PaymentHistory({
  payments,
  compact = false,
}: {
  payments: Payment[];
  compact?: boolean;
}) {
  return (
    <div className={compact ? "space-y-1" : "space-y-1"}>
      {payments.map((payment) => {
        const pending = payment.status === "pending";
        const rejected = payment.status === "rejected";
        return (
          <div
            key={payment.id}
            className={`flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 ${
              pending ? "bg-warning-soft" : rejected ? "bg-danger-soft" : ""
            }`}
          >
            <div className="min-w-0">
              <p className="font-mono text-[8px] text-muted-2">
                {payment.date} · {payment.label}
              </p>
              <p className="mt-0.5 truncate text-[10px] font-medium text-brand">
                {pending
                  ? "Comprobante en revisión"
                  : rejected
                    ? "Comprobante rechazado"
                    : "Transferencia"}
              </p>
            </div>
            <span
              className={`shrink-0 font-mono text-[9px] font-semibold ${toneByStatus[payment.status]}`}
            >
              {formatUsd(payment.amount)} {labelByStatus[payment.status]}
            </span>
          </div>
        );
      })}
    </div>
  );
}
