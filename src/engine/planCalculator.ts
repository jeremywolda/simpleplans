import type { ExpenseScope, InsurancePlan, PlanEstimate } from '../types/calculator'
import { calculateAnnualPremium } from './premiumCalculator'
import { calculateMedicalCost } from './medicalCostCalculator'

export interface ExpenseLimits {
  deductible: number
  outOfPocketMax: number
}

/**
 * Determines which deductible and out-of-pocket maximum
 * apply to the selected expense modeling scope.
 *
 * All monetary values are represented in integer cents.
 */
export function getExpenseLimits(plan: InsurancePlan, expenseScope: ExpenseScope): ExpenseLimits {
  if (expenseScope === 'individual') {
    return {
      deductible: plan.individualDeductible,
      outOfPocketMax: plan.individualOutOfPocketMax,
    }
  }

  if (expenseScope !== 'family') {
    throw new Error('Invalid expense scope.')
  }

  if (plan.coverageType !== 'family') {
    throw new Error('Family expense modeling requires family coverage.')
  }

  if (plan.familyDeductible === undefined || plan.familyOutOfPocketMax === undefined) {
    throw new Error('Family coverage requires a family deductible and out-of-pocket maximum.')
  }

  return {
    deductible: plan.familyDeductible,
    outOfPocketMax: plan.familyOutOfPocketMax,
  }
}

/**
 * Estimates the annual cost of an insurance plan.
 *
 * Medical expenses represent covered, in-network allowed
 * costs subject to the deductible and coinsurance.
 *
 * The full policy premium is included regardless of the
 * selected expense modeling scope.
 *
 * All monetary inputs and outputs use integer cents.
 * Plan inputs must be validated before calculation.
 */
export function calculatePlanEstimate(
  plan: InsurancePlan,
  medicalExpenses: number,
  expenseScope: ExpenseScope,
): PlanEstimate {
  const limits = getExpenseLimits(plan, expenseScope)

  const annualPremium = calculateAnnualPremium(plan.premium, plan.paymentFrequency)

  const estimatedMedicalCost = calculateMedicalCost(
    medicalExpenses,
    limits.deductible,
    plan.coinsurance,
    limits.outOfPocketMax,
  )

  return {
    annualPremium,
    estimatedMedicalCost,
    estimatedAnnualCost: annualPremium + estimatedMedicalCost,
    premiumPlusOutOfPocketMax: annualPremium + limits.outOfPocketMax,
  }
}
