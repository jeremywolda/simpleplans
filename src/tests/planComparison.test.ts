import { describe, expect, it } from 'vitest'
import { comparePlans } from '../engine/planComparison'
import { calculatePlanEstimate } from '../engine/planCalculator'
import type { InsurancePlan } from '../types/calculator'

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

describe('comparePlans', () => {
  describe('individual plan comparisons', () => {
    it('identifies the cheaper plan when medical expenses are zero', () => {
      const result = comparePlans(planA, planB, 0, 'individual')

      expect(result.planA.estimatedAnnualCost).toBe(600000)
      expect(result.planB.estimatedAnnualCost).toBe(840000)
      expect(result.costDifference).toBe(240000)
      expect(result.lowerCostPlan).toBe('A')
    })

    it('correctly compares plans with moderate medical expenses', () => {
      const result = comparePlans(planA, planB, 500000, 'individual')

      expect(result.planA.estimatedAnnualCost).toBe(820000)
      expect(result.planB.estimatedAnnualCost).toBe(1000000)
      expect(result.costDifference).toBe(180000)
      expect(result.lowerCostPlan).toBe('A')
    })

    it('identifies the cheaper plan at high medical expenses', () => {
      const result = comparePlans(planA, planB, 10000000, 'individual')

      expect(result.planA.estimatedAnnualCost).toBe(1200000)
      expect(result.planB.estimatedAnnualCost).toBe(1190000)
      expect(result.costDifference).toBe(10000)
      expect(result.lowerCostPlan).toBe('B')
    })

    it('returns a tie when estimated annual costs are equal', () => {
      const result = comparePlans(planA, planB, 2350000, 'individual')

      expect(result.planA.estimatedAnnualCost).toBe(1190000)
      expect(result.planB.estimatedAnnualCost).toBe(1190000)
      expect(result.costDifference).toBe(0)
      expect(result.lowerCostPlan).toBe('equal')
    })

    it('returns a tie when comparing identical plans', () => {
      const result = comparePlans(planA, planA, 500000, 'individual')

      expect(result.planA).toEqual(result.planB)
      expect(result.costDifference).toBe(0)
      expect(result.lowerCostPlan).toBe('equal')
    })

    it('does not rely on plan names to determine the cheaper plan', () => {
      const renamedPlanA = {
        ...planA,
        name: 'Same Name',
      }

      const renamedPlanB = {
        ...planB,
        name: 'Same Name',
      }

      const result = comparePlans(renamedPlanA, renamedPlanB, 0, 'individual')

      expect(result.lowerCostPlan).toBe('A')
      expect(result.costDifference).toBe(240000)
    })

    it('supports plans with different payment frequencies', () => {
      const biweeklyPlan: InsurancePlan = {
        ...planA,
        premium: 20000,
        paymentFrequency: 'biweekly',
      }

      const result = comparePlans(biweeklyPlan, planB, 0, 'individual')

      expect(result.planA.annualPremium).toBe(520000)
      expect(result.planB.annualPremium).toBe(840000)
      expect(result.costDifference).toBe(320000)
      expect(result.lowerCostPlan).toBe('A')
    })
  })

  describe('family plan comparisons', () => {
    it('compares family plans using individual expense limits', () => {
      const result = comparePlans(familyPlanA, familyPlanB, 1000000, 'individual')

      expect(result.planA.estimatedAnnualCost).toBe(920000)
      expect(result.planB.estimatedAnnualCost).toBe(1100000)
      expect(result.costDifference).toBe(180000)
      expect(result.lowerCostPlan).toBe('A')
    })

    it('compares family plans using family expense limits', () => {
      const result = comparePlans(familyPlanA, familyPlanB, 1000000, 'family')

      expect(result.planA.estimatedAnnualCost).toBe(1040000)
      expect(result.planB.estimatedAnnualCost).toBe(1160000)
      expect(result.costDifference).toBe(120000)
      expect(result.lowerCostPlan).toBe('A')
    })

    it('identifies the cheaper family plan at high medical expenses', () => {
      const result = comparePlans(familyPlanA, familyPlanB, 10000000, 'family')

      expect(result.planA.estimatedAnnualCost).toBe(1800000)
      expect(result.planB.estimatedAnnualCost).toBe(1540000)
      expect(result.costDifference).toBe(260000)
      expect(result.lowerCostPlan).toBe('B')
    })

    it('preserves annual premiums across expense scopes', () => {
      const individualResult = comparePlans(familyPlanA, familyPlanB, 1000000, 'individual')

      const familyResult = comparePlans(familyPlanA, familyPlanB, 1000000, 'family')

      expect(individualResult.planA.annualPremium).toBe(familyResult.planA.annualPremium)

      expect(individualResult.planB.annualPremium).toBe(familyResult.planB.annualPremium)
    })
  })

  describe('invalid comparison configurations', () => {
    it('rejects plans with different coverage types', () => {
      expect(() => comparePlans(planA, familyPlanB, 500000, 'individual')).toThrow(
        'Both plans must have the same coverage type.',
      )
    })

    it('rejects family expense modeling for individual plans', () => {
      expect(() => comparePlans(planA, planB, 500000, 'family')).toThrow(
        'Family expense modeling requires family coverage.',
      )
    })

    it('rejects incomplete family coverage information', () => {
      const incompletePlan: InsurancePlan = {
        ...familyPlanB,
        familyDeductible: undefined,
      }

      expect(() => comparePlans(familyPlanA, incompletePlan, 500000, 'family')).toThrow(
        'Family coverage requires a family deductible and out-of-pocket maximum.',
      )
    })
  })

  describe('comparison invariants', () => {
    const expenseLevels = [0, 1, 75000, 150000, 500000, 1000000, 2350000, 2400000, 10000000]

    it('always returns a nonnegative cost difference', () => {
      for (const expenses of expenseLevels) {
        const result = comparePlans(planA, planB, expenses, 'individual')

        expect(result.costDifference).toBeGreaterThanOrEqual(0)
      }
    })

    it('returns the exact difference between annual costs', () => {
      for (const expenses of expenseLevels) {
        const result = comparePlans(planA, planB, expenses, 'individual')

        expect(result.costDifference).toBe(
          Math.abs(result.planA.estimatedAnnualCost - result.planB.estimatedAnnualCost),
        )
      }
    })

    it('preserves the cost difference when plan order is reversed', () => {
      for (const expenses of expenseLevels) {
        const original = comparePlans(planA, planB, expenses, 'individual')

        const reversed = comparePlans(planB, planA, expenses, 'individual')

        expect(original.costDifference).toBe(reversed.costDifference)

        expect(original.planA).toEqual(reversed.planB)
        expect(original.planB).toEqual(reversed.planA)
      }
    })

    it('reverses the cheaper plan identifier when plan order changes', () => {
      for (const expenses of expenseLevels) {
        const original = comparePlans(planA, planB, expenses, 'individual')

        const reversed = comparePlans(planB, planA, expenses, 'individual')

        const expected =
          original.lowerCostPlan === 'A' ? 'B' : original.lowerCostPlan === 'B' ? 'A' : 'equal'

        expect(reversed.lowerCostPlan).toBe(expected)
      }
    })

    it('produces the same estimates as independent plan calculations', () => {
      for (const expenses of expenseLevels) {
        const result = comparePlans(planA, planB, expenses, 'individual')

        expect(result.planA).toEqual(calculatePlanEstimate(planA, expenses, 'individual'))

        expect(result.planB).toEqual(calculatePlanEstimate(planB, expenses, 'individual'))
      }
    })

    it('does not mutate either supplied insurance plan', () => {
      const frozenPlanA = Object.freeze({ ...planA })
      const frozenPlanB = Object.freeze({ ...planB })

      comparePlans(frozenPlanA, frozenPlanB, 500000, 'individual')

      expect(frozenPlanA).toEqual(planA)
      expect(frozenPlanB).toEqual(planB)
    })
  })
})
