/**
 * Converts a validated decimal percentage into an exact
 * fractional representation of its decimal string.
 *
 * Supports ordinary decimal and scientific notation.
 * The percentage must be between 0 and 100.
 *
 * Example: 14.5% becomes 145 / 1000.
 */
function percentageToFraction(percentage: number): {
  numerator: bigint
  denominator: bigint
} {
  const [coefficient, exponent = '0'] = percentage.toString().split('e')

  const [whole, fractional = ''] = coefficient.split('.')

  const digits = BigInt(whole + fractional)

  const scale = fractional.length - Number(exponent) + 2

  return {
    numerator: digits,
    denominator: 10n ** BigInt(scale),
  }
}

/**
 * Calculates a coinsurance payment using exact integer
 * arithmetic and rounds half-cent amounts upward.
 *
 * The supplied amount must be a nonnegative safe integer.
 * The percentage must be between 0 and 100.
 */
function calculateCoinsurancePayment(amount: number, percentage: number): number {
  const { numerator, denominator } = percentageToFraction(percentage)

  const product = BigInt(amount) * numerator

  const quotient = product / denominator
  const remainder = product % denominator

  const roundedPayment = quotient + (remainder * 2n >= denominator ? 1n : 0n)

  return Number(roundedPayment)
}

/**
 * Estimates the patient's out-of-pocket medical costs.
 *
 * All monetary values are represented in integer cents.
 * Coinsurance is represented as a percentage (20 means 20%).
 *
 * Assumes covered, in-network medical expenses subject to
 * the deductible and coinsurance. Copays and plan-specific
 * coverage exceptions are excluded.
 *
 * Inputs must be validated before calling this function.
 */
export function calculateMedicalCost(
  medicalExpenses: number,
  deductible: number,
  coinsurance: number,
  outOfPocketMax: number,
): number {
  const deductiblePayment = Math.min(medicalExpenses, deductible)

  const remainingExpenses = Math.max(0, medicalExpenses - deductible)

  const coinsurancePayment = calculateCoinsurancePayment(remainingExpenses, coinsurance)

  const totalMedicalCost = deductiblePayment + coinsurancePayment

  return Math.min(totalMedicalCost, outOfPocketMax)
}
