import type { CalculatorMode, CoverageType, ExpenseScope, PaymentFrequency } from './calculator'

/**
 * Identifies an insurance plan within the calculator.
 */
export type PlanIdentifier = 'A' | 'B'

/**
 * Represents raw insurance plan information entered
 * through the calculator interface.
 *
 * Financial inputs remain strings until they are
 * parsed, normalized, and validated.
 */
export interface InsurancePlanFormValues {
  name: string
  premium: string
  paymentFrequency: PaymentFrequency
  individualDeductible: string
  familyDeductible: string
  individualOutOfPocketMax: string
  familyOutOfPocketMax: string
  coinsurance: string
}

/**
 * Represents the editable state of the calculator.
 *
 * Both plan drafts are retained when switching
 * between single-plan and comparison modes.
 *
 * Coverage type and expense scope are shared to
 * ensure consistent comparisons.
 */
export interface CalculatorFormValues {
  mode: CalculatorMode
  coverageType: CoverageType
  expenseScope: ExpenseScope
  planA: InsurancePlanFormValues
  planB: InsurancePlanFormValues
}

/**
 * Identifies an editable insurance plan field.
 */
export type InsurancePlanFormField = keyof InsurancePlanFormValues

/**
 * Represents validation messages associated with
 * individual calculator form fields.
 */
export type CalculatorFormErrors = Partial<
  Record<
    | `planA.${InsurancePlanFormField}`
    | `planB.${InsurancePlanFormField}`
    | 'coverageType'
    | 'expenseScope'
    | 'medicalExpenses',
    string
  >
>
