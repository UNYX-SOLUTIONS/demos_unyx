import { useEffect, useState } from "react";
import { Check, Copy, Info } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { PENDING_CONDITIONS } from "@/data/conditions";
import { SERVICES } from "@/data/pricing";
import type { InvestmentComputation, ServiceSelection } from "@/types";
import { buildSummaryText } from "@/utils/investment";
import { formatUsd } from "@/utils/format";
import { copyText } from "@/utils/clipboard";

export function SummaryModal({
  open,
  onClose,
  selection,
  totals,
}: {
  open: boolean;
  onClose: () => void;
  selection: ServiceSelection;
  totals: InvestmentComputation;
}) {
  const [feedback, setFeedback] = useState("");
  const [feedbackTone, setFeedbackTone] = useState<"positive" | "negative" | "neutral">("neutral");
  const selected = SERVICES.filter((service) => selection[service.id]);

  useEffect(() => {
    if (!open) {
      setFeedback("");
      setFeedbackTone("neutral");
    }
  }, [open]);

  const handleCopy = async () => {
    try {
      await copyText(buildSummaryText(selection, totals));
      setFeedbackTone("positive");
      setFeedback("Resumen copiado al portapapeles.");
    } catch {
      setFeedbackTone("negative");
      setFeedback(
        "No se pudo copiar automáticamente. Puedes seleccionar el contenido del resumen."
      );
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow="Resumen local · no envía datos"
      title="Resumen de la propuesta"
      className="max-w-[680px]"
    >
      <div className="rounded-xl border border-line bg-mist p-3.5">
        <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted-2">
          Servicios seleccionados
        </p>
        {selected.length ? (
          <ul className="mt-2 space-y-1">
            {selected.map((service) => (
              <li
                key={service.id}
                className="flex items-center justify-between gap-3 border-b border-line py-1.5 text-[11px] last:border-0"
              >
                <span className="flex items-center gap-1.5 text-brand">
                  <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  {service.name}
                </span>
                <span className="shrink-0 font-mono text-[10px] font-semibold text-brand">
                  {service.priceLabel}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[11px] text-muted">No hay servicios seleccionados.</p>
        )}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-blue-200 bg-primary-soft p-3">
          <p className="text-[8px] font-semibold uppercase tracking-wide text-blue-900/70">
            Primeros 3 meses
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-blue-950" data-testid="summary-first3">
            {formatUsd(totals.first3)}
            <span className="ml-1 font-sans text-[10px] font-medium text-blue-900/60">/mes + IVA</span>
          </p>
        </div>
        <div className="rounded-xl border border-line bg-mist p-3">
          <p className="text-[8px] font-semibold uppercase tracking-wide text-muted-2">
            Desde el 4.º mes
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-brand" data-testid="summary-from4">
            {formatUsd(totals.from4)}
            <span className="ml-1 font-sans text-[10px] font-medium text-muted">/mes + IVA</span>
          </p>
        </div>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-line bg-white p-2.5">
          <p className="text-[8px] uppercase tracking-wide text-muted-2">Primer año</p>
          <p className="mt-0.5 font-mono text-xs font-semibold text-brand">
            {formatUsd(totals.firstYear)} + IVA
          </p>
        </div>
        <div className="rounded-lg border border-line bg-white p-2.5">
          <p className="text-[8px] uppercase tracking-wide text-muted-2">Anual posterior</p>
          <p className="mt-0.5 font-mono text-xs font-semibold text-brand">
            {formatUsd(totals.nextYear)} + IVA
          </p>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-line bg-white p-3">
        <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted-2">
          Condiciones pendientes
        </p>
        <ul className="mt-1.5 grid gap-1 sm:grid-cols-2">
          {PENDING_CONDITIONS.map((condition) => (
            <li key={condition} className="flex items-start gap-1.5 text-[9px] leading-relaxed text-muted">
              <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              {condition}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-3 flex items-start gap-1.5 rounded-lg bg-mist p-2.5 text-[9px] leading-relaxed text-muted-2">
        <Info className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
        Valores en USD + IVA. Las cuotas del proyecto no determinan su duración. Las licencias de
        terceros mantienen sus propias condiciones. Este resumen no constituye aceptación
        contractual.
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" onClick={handleCopy}>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          Copiar resumen
        </Button>
        <Button type="button" size="sm" variant="secondary" onClick={onClose}>
          Cerrar
        </Button>
        <p
          className={`text-[9px] font-semibold ${
            feedbackTone === "positive"
              ? "text-emerald-700"
              : feedbackTone === "negative"
                ? "text-red-700"
                : "text-muted"
          }`}
          role="status"
          aria-live="polite"
        >
          {feedback}
        </p>
      </div>
    </Modal>
  );
}
