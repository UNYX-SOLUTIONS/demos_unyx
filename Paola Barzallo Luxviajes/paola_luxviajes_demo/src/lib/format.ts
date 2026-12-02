const formatter = new Intl.NumberFormat("es-EC", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatUSD(value: number): string {
  return formatter.format(value);
}

export function formatPercent(value: number): string {
  return `${value}%`;
}
