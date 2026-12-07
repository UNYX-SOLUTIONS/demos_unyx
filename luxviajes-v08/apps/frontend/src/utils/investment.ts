import type { InvestmentComputation, ServiceId, ServiceSelection } from "@/types";
import { formatUsd } from "@/utils/format";

export const SERVICE_PRICES = {
  kommo: 600,
  support: 250,
  travel: 300,
  installment: 200,
} as const;

export const INITIAL_SELECTION: ServiceSelection = {
  kommo: true,
  support: true,
  travel: true,
};

export const SERVICE_LABELS: Record<ServiceId, string> = {
  kommo: "Optimización Kommo",
  support: "Departamento Tecnológico Externo",
  travel: "UNYX TRAVEL",
};

export function selectedServiceIds(selection: ServiceSelection): ServiceId[] {
  return (Object.keys(selection) as ServiceId[]).filter((id) => selection[id]);
}

export function computeInvestment(selection: ServiceSelection): InvestmentComputation {
  const recurring =
    (selection.support ? SERVICE_PRICES.support : 0) +
    (selection.travel ? SERVICE_PRICES.travel : 0);
  const project = selection.kommo ? SERVICE_PRICES.kommo : 0;
  const installment = selection.kommo ? SERVICE_PRICES.installment : 0;

  return {
    recurring,
    project,
    installment,
    first3: recurring + installment,
    from4: recurring,
    firstYear: project + recurring * 12,
    nextYear: recurring * 12,
  };
}

export function buildSummaryText(selection: ServiceSelection, totals: InvestmentComputation): string {
  const ids = selectedServiceIds(selection);
  const lines = ids.length
    ? ids.map((id) => `- ${SERVICE_LABELS[id]}`)
    : ["- Sin servicios seleccionados"];

  return [
    "UNYX × Luxviajes · Resumen de la propuesta",
    "",
    "Servicios seleccionados:",
    ...lines,
    "",
    `Primeros 3 meses: ${formatUsd(totals.first3)}/mes + IVA`,
    `Desde el 4.º mes: ${formatUsd(totals.from4)}/mes + IVA`,
    `Primer año: ${formatUsd(totals.firstYear)} + IVA`,
    `Anual recurrente posterior: ${formatUsd(totals.nextYear)} + IVA`,
    "",
    "Condiciones pendientes: horario, SLA y capacidad de atención; alcance y prioridad de módulos; vigencia de tarifas e inicio; licencias de terceros; IVA y condiciones comerciales.",
    "",
    "Resumen local. No constituye aceptación contractual ni envía información.",
  ].join("\n");
}
