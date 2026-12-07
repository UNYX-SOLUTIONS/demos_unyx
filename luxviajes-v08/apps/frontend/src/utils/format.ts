export function formatNumber(value: number, decimals = 0): string {
  return new Intl.NumberFormat("es-EC", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatUsd(value: number, forceCents = false): string {
  const cents = forceCents || !Number.isInteger(value);
  return new Intl.NumberFormat("es-EC", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  }).format(value);
}

export function formatPercent(value: number, decimals = 0): string {
  return `${formatNumber(value, decimals)}%`;
}

export function formatDecimal(value: number, decimals = 1): string {
  return formatNumber(value, decimals);
}

export function formatSignedUsd(value: number): string {
  if (Math.abs(value) < 0.005) return formatUsd(0);
  const sign = value > 0 ? "+" : "−";
  return `${sign}${formatUsd(Math.abs(value))}`;
}
