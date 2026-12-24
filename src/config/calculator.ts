/**
 * Configuration for annual medical expense modeling.
 *
 * All monetary values are represented in integer cents.
 */
export const MEDICAL_EXPENSE_CONFIG = {
  minimum: 0,
  maximum: 10_000_000,
  step: 10_000,
  initial: 0,
} as const
