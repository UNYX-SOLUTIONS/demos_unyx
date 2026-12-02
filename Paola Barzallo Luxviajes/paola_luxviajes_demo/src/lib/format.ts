const withCents = new Intl.NumberFormat("es-EC", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const withoutCents = new Intl.NumberFormat("es-EC", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatUSD(value: number): string {
  return Number.isInteger(value)
    ? withoutCents.format(value)
    : withCents.format(value);
}

export function formatPercent(value: number): string {
  return `${value}%`;
}
