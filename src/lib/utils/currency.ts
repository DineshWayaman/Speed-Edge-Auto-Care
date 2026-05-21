export function formatLKR(cents: number): string {
  return new Intl.NumberFormat("en-LK", {
    style: "currency",
    currency: "LKR",
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

export function centsToLKR(cents: number): number {
  return cents / 100;
}

export function lkrToCents(lkr: number): number {
  return Math.round(lkr * 100);
}
