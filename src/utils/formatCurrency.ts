/**
 * Formats an integer-cent monetary amount as US currency.
 *
 * This function is intended for presentation only.
 * Financial calculations must remain in integer cents.
 */
export function formatCurrency(cents: number): string {
  const absoluteCents = Math.abs(cents)
  const dollars = Math.floor(absoluteCents / 100)
  const remainder = absoluteCents % 100

  const formattedDollars = dollars.toLocaleString('en-US')
  const formattedCents = String(remainder).padStart(2, '0')
  const sign = cents < 0 ? '-' : ''

  return `${sign}$${formattedDollars}.${formattedCents}`
}
