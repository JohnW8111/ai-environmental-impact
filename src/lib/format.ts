export function formatNumber(value: number, decimals: number = 1): string {
  if (Math.abs(value) >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(decimals)}M`;
  }
  if (Math.abs(value) >= 1_000) {
    return `${(value / 1_000).toFixed(decimals)}K`;
  }
  if (Math.abs(value) < 1) {
    return value.toFixed(Math.max(decimals, 2));
  }
  return value.toFixed(decimals);
}

export function formatWithCommas(value: number): string {
  return value.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function formatTwh(value: number): string {
  return `${formatWithCommas(value)} TWh`;
}

export function formatMt(value: number): string {
  if (value < 1) return `${(value * 1000).toFixed(0)} Kt`;
  return `${value.toFixed(1)} Mt`;
}

export function formatBillionLiters(value: number): string {
  return `${formatWithCommas(value)} B liters`;
}
