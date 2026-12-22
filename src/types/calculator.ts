export type PaymentFrequency = 'weekly' | 'biweekly' | 'semimonthly' | 'monthly' | 'annually'

export type CoverageType = 'individual' | 'family'

export type CalculatorMode = 'single' | 'comparison'

export type ExpenseScope = 'individual' | 'family'

export interface InsurancePlan {
  name: string
  coverageType: CoverageType
  premium: number
  paymentFrequency: PaymentFrequency
  individualDeductible: number
  familyDeductible?: number
  individualOutOfPocketMax: number
  familyOutOfPocketMax?: number
  coinsurance: number
}

export interface PlanEstimate {
  annualPremium: number
  estimatedMedicalCost: number
  estimatedAnnualCost: number
  premiumPlusOutOfPocketMax: number
}

export interface PlanComparison {
  planA: PlanEstimate
  planB: PlanEstimate
  costDifference: number
  lowerCostPlan: 'A' | 'B' | 'equal'
}
