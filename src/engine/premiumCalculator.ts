import type { PaymentFrequency } from '../types/calculator'

const PAYMENTS_PER_YEAR: Record<PaymentFrequency, number> = {
  weekly: 52,
  biweekly: 26,
  semimonthly: 24,
  monthly: 12,
  annually: 1,
}

/**
 * Returns the standard number of premium payments per year.
 */
export function getPaymentsPerYear(frequency: PaymentFrequency): number {
  return PAYMENTS_PER_YEAR[frequency]
}

/**
 * Calculates the annual insurance premium.
 *
 * Both the supplied premium and returned annual premium
 * are represented in integer cents.
 */
export function calculateAnnualPremium(premium: number, frequency: PaymentFrequency): number {
  return premium * getPaymentsPerYear(frequency)
}
