import type { ExpenseScope, InsurancePlan, PlanComparison, PlanEstimate } from '../types/calculator'
import type { ValidationError } from './validation'
import { validatePlanEstimateInputs, validateComparisonInputs } from './validation'
import { calculatePlanEstimate } from './planCalculator'
import { comparePlans } from './planComparison'

export type CalculationResult<T> =
  | {
      success: true
      data: T
    }
  | {
      success: false
      errors: ValidationError[]
    }

/**
 * Validates and calculates an annual cost estimate
 * for a single insurance plan.
 *
 * All monetary values use integer cents.
 */
export function estimatePlan(
  plan: InsurancePlan,
  medicalExpenses: number,
  expenseScope: ExpenseScope,
): CalculationResult<PlanEstimate> {
  const validation = validatePlanEstimateInputs(plan, medicalExpenses, expenseScope)

  if (!validation.isValid) {
    return {
      success: false,
      errors: validation.errors,
    }
  }

  return {
    success: true,
    data: calculatePlanEstimate(plan, medicalExpenses, expenseScope),
  }
}

/**
 * Validates and compares two insurance plans under
 * identical medical expense conditions.
 *
 * All monetary values use integer cents.
 */
export function estimateComparison(
  planA: InsurancePlan,
  planB: InsurancePlan,
  medicalExpenses: number,
  expenseScope: ExpenseScope,
): CalculationResult<PlanComparison> {
  const validation = validateComparisonInputs(planA, planB, medicalExpenses, expenseScope)

  if (!validation.isValid) {
    return {
      success: false,
      errors: validation.errors,
    }
  }

  return {
    success: true,
    data: comparePlans(planA, planB, medicalExpenses, expenseScope),
  }
}
