import { describe, expect, it } from 'vitest'
import { comparePlans } from '../engine/planComparison'
import type { InsurancePlan, PlanComparison } from '../types/calculator'

const planA: InsurancePlan = {
  name: 'Plan A',
  coverageType: 'individual',
  premium: 50000,
  paymentFrequency: 'monthly',
  individualDeductible: 150000,
  individualOutOfPocketMax: 600000,
  coinsurance: 20,
}

const planB: InsurancePlan = {
  name: 'Plan B',
  coverageType: 'individual',
  premium: 70000,
  paymentFrequency: 'monthly',
  individualDeductible: 75000,
  individualOutOfPocketMax: 350000,
  coinsurance: 20,
}

const familyPlanA: InsurancePlan = {
  ...planA,
  coverageType: 'family',
  familyDeductible: 300000,
  familyOutOfPocketMax: 1200000,
}

const familyPlanB: InsurancePlan = {
  ...planB,
  coverageType: 'family',
  familyDeductible: 150000,
  familyOutOfPocketMax: 700000,
}

interface ReferenceScenario {
  name: string
  expenses: number
  expectedPlanA: number
  expectedPlanB: number
  expectedDifference: number
  expectedLowerCostPlan: PlanComparison['lowerCostPlan']
}

const individualScenarios: ReferenceScenario[] = [
  {
    name: 'no medical expenses',
    expenses: 0,
    expectedPlanA: 600000,
    expectedPlanB: 840000,
    expectedDifference: 240000,
    expectedLowerCostPlan: 'A',
  },
  {
    name: 'low medical expenses',
    expenses: 100000,
    expectedPlanA: 700000,
    expectedPlanB: 920000,
    expectedDifference: 220000,
    expectedLowerCostPlan: 'A',
  },
  {
    name: 'moderate medical expenses',
    expenses: 500000,
    expectedPlanA: 820000,
    expectedPlanB: 1000000,
    expectedDifference: 180000,
    expectedLowerCostPlan: 'A',
  },
  {
    name: 'substantial medical expenses',
    expenses: 1000000,
    expectedPlanA: 920000,
    expectedPlanB: 1100000,
    expectedDifference: 180000,
    expectedLowerCostPlan: 'A',
  },
  {
    name: 'high medical expenses',
    expenses: 2000000,
    expectedPlanA: 1120000,
    expectedPlanB: 1190000,
    expectedDifference: 70000,
    expectedLowerCostPlan: 'A',
  },
  {
    name: 'equal annual costs',
    expenses: 2350000,
    expectedPlanA: 1190000,
    expectedPlanB: 1190000,
    expectedDifference: 0,
    expectedLowerCostPlan: 'equal',
  },
  {
    name: 'expenses above both out-of-pocket thresholds',
    expenses: 2500000,
    expectedPlanA: 1200000,
    expectedPlanB: 1190000,
    expectedDifference: 10000,
    expectedLowerCostPlan: 'B',
  },
  {
    name: 'extreme medical expenses',
    expenses: 10000000,
    expectedPlanA: 1200000,
    expectedPlanB: 1190000,
    expectedDifference: 10000,
    expectedLowerCostPlan: 'B',
  },
]

const familyScenarios: ReferenceScenario[] = [
  {
    name: 'no household medical expenses',
    expenses: 0,
    expectedPlanA: 600000,
    expectedPlanB: 840000,
    expectedDifference: 240000,
    expectedLowerCostPlan: 'A',
  },
  {
    name: 'moderate household medical expenses',
    expenses: 500000,
    expectedPlanA: 940000,
    expectedPlanB: 1060000,
    expectedDifference: 120000,
    expectedLowerCostPlan: 'A',
  },
  {
    name: 'equal household annual costs',
    expenses: 3000000,
    expectedPlanA: 1440000,
    expectedPlanB: 1540000,
    expectedDifference: 100000,
    expectedLowerCostPlan: 'A',
  },
  {
    name: 'high household medical expenses',
    expenses: 4000000,
    expectedPlanA: 1640000,
    expectedPlanB: 1540000,
    expectedDifference: 100000,
    expectedLowerCostPlan: 'B',
  },
  {
    name: 'maximum household medical costs',
    expenses: 10000000,
    expectedPlanA: 1800000,
    expectedPlanB: 1540000,
    expectedDifference: 260000,
    expectedLowerCostPlan: 'B',
  },
]

describe('independent insurance calculation scenarios', () => {
  describe('individual coverage comparisons', () => {
    it.each(individualScenarios)('$name', (scenario) => {
      const result = comparePlans(planA, planB, scenario.expenses, 'individual')

      expect(result.planA.estimatedAnnualCost).toBe(scenario.expectedPlanA)

      expect(result.planB.estimatedAnnualCost).toBe(scenario.expectedPlanB)

      expect(result.costDifference).toBe(scenario.expectedDifference)

      expect(result.lowerCostPlan).toBe(scenario.expectedLowerCostPlan)
    })
  })

  describe('family coverage comparisons', () => {
    it.each(familyScenarios)('$name', (scenario) => {
      const result = comparePlans(familyPlanA, familyPlanB, scenario.expenses, 'family')

      expect(result.planA.estimatedAnnualCost).toBe(scenario.expectedPlanA)

      expect(result.planB.estimatedAnnualCost).toBe(scenario.expectedPlanB)

      expect(result.costDifference).toBe(scenario.expectedDifference)

      expect(result.lowerCostPlan).toBe(scenario.expectedLowerCostPlan)
    })
  })

  describe('individual expenses under family coverage', () => {
    it.each(individualScenarios)('$name', (scenario) => {
      const result = comparePlans(familyPlanA, familyPlanB, scenario.expenses, 'individual')

      expect(result.planA.estimatedAnnualCost).toBe(scenario.expectedPlanA)

      expect(result.planB.estimatedAnnualCost).toBe(scenario.expectedPlanB)

      expect(result.costDifference).toBe(scenario.expectedDifference)

      expect(result.lowerCostPlan).toBe(scenario.expectedLowerCostPlan)
    })
  })
})
