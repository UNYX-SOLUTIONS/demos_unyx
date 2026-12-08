import type { InvestmentComputation, ServiceId, ServiceSelection } from "@/types";
import { formatUsd } from "@/utils/format";

export const SERVICE_PRICES = {
  kommo: 400,
  support: 300,
  travel: 300,
} as const;

export const BUNDLE_PRICE = 550;
export const BUNDLE_REGULAR_PRICE = SERVICE_PRICES.support + SERVICE_PRICES.travel;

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
  const regularRecurring =
    (selection.support ? SERVICE_PRICES.support : 0) +
    (selection.travel ? SERVICE_PRICES.travel : 0);
  const bundleActive = selection.support && selection.travel;
  const monthlyRecurring = bundleActive ? BUNDLE_PRICE : regularRecurring;
  const oneTime = selection.kommo ? SERVICE_PRICES.kommo : 0;
  const savingsMonth = regularRecurring - monthlyRecurring;

  return {
    oneTime,
    monthlyRecurring,
    regularRecurring,
    bundleActive,
    savingsMonth,
    savingsYear: savingsMonth * 12,
    initialPayment: oneTime / 2,
    deliveryPayment: oneTime / 2,
    firstYear: oneTime + monthlyRecurring * 12,
    nextYear: monthlyRecurring * 12,
  };
}

export function buildSummaryText(selection: ServiceSelection, totals: InvestmentComputation): string {
  const ids = selectedServiceIds(selection);
  const lines = ids.length
    ? ids.map((id) => `- ${SERVICE_LABELS[id]}`)
    : ["- Sin servicios seleccionados"];
  const investment: string[] = [];

  if (totals.oneTime > 0) {
    investment.push(`Inversión única: ${formatUsd(totals.oneTime)} + IVA`);
    investment.push(`Anticipo (50 %): ${formatUsd(totals.initialPayment)} + IVA`);
    investment.push(`Pago contra entrega (50 %): ${formatUsd(totals.deliveryPayment)} + IVA`);
  }
  if (totals.monthlyRecurring > 0) {
    investment.push(`Inversión mensual recurrente: ${formatUsd(totals.monthlyRecurring)} + IVA`);
  }
  if (totals.firstYear > 0) {
    investment.push(`Primer año: ${formatUsd(totals.firstYear)} + IVA`);
  }
  if (totals.nextYear > 0) {
    investment.push(`Recurrente anual: ${formatUsd(totals.nextYear)} + IVA`);
  }
  if (totals.savingsYear > 0) {
    investment.push(
      `Ahorro anual por contratación conjunta: ${formatUsd(totals.savingsYear)} (precio regular ${formatUsd(totals.regularRecurring)}/mes + IVA)`
    );
  }

  return [
    "UNYX × Luxviajes · Resumen de la propuesta",
    "",
    "Servicios seleccionados:",
    ...lines,
    "",
    ...(investment.length ? investment : ["Sin inversión seleccionada"]),
    "",
    "Condiciones pendientes: horario, SLA y capacidad de atención; alcance y prioridad de módulos; vigencia de tarifas e inicio; licencias de terceros; IVA y condiciones comerciales.",
    "",
    "Resumen local. No constituye aceptación contractual ni envía información.",
  ].join("\n");
}
