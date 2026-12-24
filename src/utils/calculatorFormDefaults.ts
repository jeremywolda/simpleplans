import type { CalculatorFormValues, InsurancePlanFormValues } from '../types/calculatorForm'

/**
 * Creates a fresh insurance plan form with empty
 * financial inputs and a default payment frequency.
 */
export function createEmptyPlanForm(): InsurancePlanFormValues {
  return {
    name: '',
    premium: '',
    paymentFrequency: 'monthly',
    individualDeductible: '',
    familyDeductible: '',
    individualOutOfPocketMax: '',
    familyOutOfPocketMax: '',
    coinsurance: '',
  }
}

/**
 * Creates the initial editable calculator state.
 *
 * Each plan receives an independent form object.
 */
export function createInitialCalculatorForm(): CalculatorFormValues {
  return {
    mode: 'single',
    coverageType: 'individual',
    expenseScope: 'individual',
    planA: createEmptyPlanForm(),
    planB: createEmptyPlanForm(),
  }
}
