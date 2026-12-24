import { estimatePlan, estimateComparison } from '../engine/calculatorEngine'
import type { CalculationResult } from '../engine/calculatorEngine'
import type { CalculatorResults } from '../types/calculatorResults'
import type { ValidatedCalculatorInputs } from './validateCalculatorForm'

/**
 * Calculates results from a validated calculator snapshot.
 *
 * Selects the appropriate calculation engine entry point
 * based on the calculator mode.
 *
 * All monetary values are represented in integer cents.
 */
export function calculateCalculatorResults(
  inputs: ValidatedCalculatorInputs,
  medicalExpenses: number,
): CalculationResult<CalculatorResults> {
  if (inputs.mode === 'single') {
    const result = estimatePlan(inputs.planA, medicalExpenses, inputs.expenseScope)

    if (!result.success) {
      return result
    }

    return {
      success: true,
      data: {
        mode: 'single',
        medicalExpenses,
        estimate: result.data,
      },
    }
  }

  const result = estimateComparison(
    inputs.planA,
    inputs.planB,
    medicalExpenses,
    inputs.expenseScope,
  )

  if (!result.success) {
    return result
  }

  return {
    success: true,
    data: {
      mode: 'comparison',
      medicalExpenses,
      comparison: result.data,
    },
  }
}
