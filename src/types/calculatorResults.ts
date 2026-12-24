import type { PlanComparison, PlanEstimate } from './calculator'

/**
 * Represents the calculated results of a single
 * insurance plan under a specific medical expense scenario.
 *
 * All monetary values are represented in integer cents.
 */
export interface SinglePlanResults {
  mode: 'single'
  medicalExpenses: number
  estimate: PlanEstimate
}

/**
 * Represents the calculated results of two insurance
 * plans under identical medical expense conditions.
 *
 * All monetary values are represented in integer cents.
 */
export interface ComparisonResults {
  mode: 'comparison'
  medicalExpenses: number
  comparison: PlanComparison
}

/**
 * Represents the results of a successful calculator
 * calculation in either supported calculator mode.
 */
export type CalculatorResults = SinglePlanResults | ComparisonResults
