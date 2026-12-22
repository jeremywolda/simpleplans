import type { ExpenseScope, InsurancePlan, PlanComparison } from '../types/calculator'
import { calculatePlanEstimate } from './planCalculator'

/**
 * Compares two insurance plans under identical medical
 * expense conditions.
 *
 * Both plans must have the same coverage type.
 * All monetary inputs and outputs use integer cents.
 *
 * The cost difference is always nonnegative.
 * Plan inputs must be validated before calculation.
 */
export function comparePlans(
  planA: InsurancePlan,
  planB: InsurancePlan,
  medicalExpenses: number,
  expenseScope: ExpenseScope,
): PlanComparison {
  if (planA.coverageType !== planB.coverageType) {
    throw new Error('Both plans must have the same coverage type.')
  }

  const estimateA = calculatePlanEstimate(planA, medicalExpenses, expenseScope)

  const estimateB = calculatePlanEstimate(planB, medicalExpenses, expenseScope)

  const costDifference = Math.abs(estimateA.estimatedAnnualCost - estimateB.estimatedAnnualCost)

  let lowerCostPlan: PlanComparison['lowerCostPlan'] = 'equal'

  if (estimateA.estimatedAnnualCost < estimateB.estimatedAnnualCost) {
    lowerCostPlan = 'A'
  } else if (estimateB.estimatedAnnualCost < estimateA.estimatedAnnualCost) {
    lowerCostPlan = 'B'
  }

  return {
    planA: estimateA,
    planB: estimateB,
    costDifference,
    lowerCostPlan,
  }
}
