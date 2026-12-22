import { describe, expect, it } from 'vitest'
import { estimatePlan, estimateComparison } from '../engine/calculatorEngine'
import { calculatePlanEstimate } from '../engine/planCalculator'
import { comparePlans } from '../engine/planComparison'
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

describe('estimatePlan', () => {
  describe('successful calculations', () => {
    it('returns a successful individual plan estimate', () => {
      expect(estimatePlan(planA, 500000, 'individual')).toEqual({
        success: true,
        data: {
          annualPremium: 600000,
          estimatedMedicalCost: 220000,
          estimatedAnnualCost: 820000,
          premiumPlusOutOfPocketMax: 1200000,
        },
      })
    })

    it('returns a successful family plan estimate', () => {
      expect(estimatePlan(familyPlanA, 1000000, 'family')).toEqual({
        success: true,
        data: {
          annualPremium: 600000,
          estimatedMedicalCost: 440000,
          estimatedAnnualCost: 1040000,
          premiumPlusOutOfPocketMax: 1800000,
        },
      })
    })

    it('supports individual expense modeling under family coverage', () => {
      expect(estimatePlan(familyPlanA, 1000000, 'individual')).toEqual({
        success: true,
        data: {
          annualPremium: 600000,
          estimatedMedicalCost: 320000,
          estimatedAnnualCost: 920000,
          premiumPlusOutOfPocketMax: 1200000,
        },
      })
    })

    it('accepts zero-dollar medical expenses', () => {
      expect(estimatePlan(planA, 0, 'individual')).toEqual({
        success: true,
        data: {
          annualPremium: 600000,
          estimatedMedicalCost: 0,
          estimatedAnnualCost: 600000,
          premiumPlusOutOfPocketMax: 1200000,
        },
      })
    })

    it('accepts a plan with zero-dollar costs', () => {
      const zeroCostPlan: InsurancePlan = {
        ...planA,
        premium: 0,
        individualDeductible: 0,
        individualOutOfPocketMax: 0,
        coinsurance: 0,
      }

      expect(estimatePlan(zeroCostPlan, 500000, 'individual')).toEqual({
        success: true,
        data: {
          annualPremium: 0,
          estimatedMedicalCost: 0,
          estimatedAnnualCost: 0,
          premiumPlusOutOfPocketMax: 0,
        },
      })
    })

    it('matches the underlying plan calculation', () => {
      expect(estimatePlan(planA, 500000, 'individual')).toEqual({
        success: true,
        data: calculatePlanEstimate(planA, 500000, 'individual'),
      })
    })
  })

  describe('unsuccessful calculations', () => {
    it('returns a structured error for an invalid premium', () => {
      const result = estimatePlan(
        {
          ...planA,
          premium: -1,
        },
        500000,
        'individual',
      )

      expect(result).toEqual({
        success: false,
        errors: [
          {
            field: 'premium',
            message: 'Premium must be a nonnegative monetary amount.',
          },
        ],
      })
    })

    it('rejects invalid medical expenses', () => {
      expect(estimatePlan(planA, -1, 'individual')).toEqual({
        success: false,
        errors: [
          {
            field: 'medicalExpenses',
            message: 'Enter a valid nonnegative medical expense amount.',
          },
        ],
      })
    })

    it('rejects incompatible expense scopes', () => {
      expect(estimatePlan(planA, 500000, 'family')).toEqual({
        success: false,
        errors: [
          {
            field: 'expenseScope',
            message: 'Family expense modeling requires family coverage.',
          },
        ],
      })
    })

    it('rejects incomplete family coverage', () => {
      const result = estimatePlan(
        {
          ...familyPlanA,
          familyDeductible: undefined,
        },
        500000,
        'family',
      )

      expect(result).toEqual({
        success: false,
        errors: [
          {
            field: 'familyDeductible',
            message: 'Enter a valid family deductible.',
          },
        ],
      })
    })

    it('reports multiple validation errors simultaneously', () => {
      const result = estimatePlan(
        {
          ...planA,
          premium: -1,
          coinsurance: 101,
        },
        -1,
        'individual',
      )

      expect(result.success).toBe(false)

      if (!result.success) {
        expect(result.errors).toHaveLength(3)

        expect(result.errors.map((error) => error.field)).toEqual(
          expect.arrayContaining(['premium', 'coinsurance', 'medicalExpenses']),
        )
      }
    })

    it('does not return calculation data for invalid inputs', () => {
      const result = estimatePlan(planA, -1, 'individual')

      expect(result.success).toBe(false)
      expect(result).not.toHaveProperty('data')
    })

    it('rejects annual premium overflow', () => {
      const result = estimatePlan(
        {
          ...planA,
          premium: Number.MAX_SAFE_INTEGER,
        },
        0,
        'individual',
      )

      expect(result).toEqual({
        success: false,
        errors: [
          {
            field: 'premium',
            message: 'The annual premium exceeds the supported monetary range.',
          },
        ],
      })
    })
  })
})

describe('estimateComparison', () => {
  describe('successful comparisons', () => {
    it('returns a successful individual plan comparison', () => {
      expect(estimateComparison(planA, planB, 500000, 'individual')).toEqual({
        success: true,
        data: {
          planA: {
            annualPremium: 600000,
            estimatedMedicalCost: 220000,
            estimatedAnnualCost: 820000,
            premiumPlusOutOfPocketMax: 1200000,
          },
          planB: {
            annualPremium: 840000,
            estimatedMedicalCost: 160000,
            estimatedAnnualCost: 1000000,
            premiumPlusOutOfPocketMax: 1190000,
          },
          costDifference: 180000,
          lowerCostPlan: 'A',
        },
      })
    })

    it('returns a successful family plan comparison', () => {
      expect(estimateComparison(familyPlanA, familyPlanB, 1000000, 'family')).toEqual({
        success: true,
        data: {
          planA: {
            annualPremium: 600000,
            estimatedMedicalCost: 440000,
            estimatedAnnualCost: 1040000,
            premiumPlusOutOfPocketMax: 1800000,
          },
          planB: {
            annualPremium: 840000,
            estimatedMedicalCost: 320000,
            estimatedAnnualCost: 1160000,
            premiumPlusOutOfPocketMax: 1540000,
          },
          costDifference: 120000,
          lowerCostPlan: 'A',
        },
      })
    })

    it('matches the underlying comparison calculation', () => {
      expect(estimateComparison(planA, planB, 500000, 'individual')).toEqual({
        success: true,
        data: comparePlans(planA, planB, 500000, 'individual'),
      })
    })

    it('correctly returns a tie', () => {
      const result = estimateComparison(planA, planA, 500000, 'individual')

      expect(result.success).toBe(true)

      if (result.success) {
        expect(result.data.costDifference).toBe(0)
        expect(result.data.lowerCostPlan).toBe('equal')
      }
    })

    it('identifies Plan B as cheaper at high medical expenses', () => {
      const result = estimateComparison(planA, planB, 10000000, 'individual')

      expect(result.success).toBe(true)

      if (result.success) {
        expect(result.data.lowerCostPlan).toBe('B')
        expect(result.data.costDifference).toBe(10000)
      }
    })
  })

  describe('unsuccessful comparisons', () => {
    it('rejects mismatched coverage types', () => {
      expect(estimateComparison(planA, familyPlanB, 500000, 'individual')).toEqual({
        success: false,
        errors: [
          {
            field: 'coverageType',
            message: 'Both plans must have the same coverage type.',
          },
        ],
      })
    })

    it('identifies invalid inputs belonging to Plan A', () => {
      expect(
        estimateComparison(
          {
            ...planA,
            premium: -1,
          },
          planB,
          500000,
          'individual',
        ),
      ).toEqual({
        success: false,
        errors: [
          {
            field: 'planA.premium',
            message: 'Premium must be a nonnegative monetary amount.',
          },
        ],
      })
    })

    it('identifies invalid inputs belonging to Plan B', () => {
      expect(
        estimateComparison(
          planA,
          {
            ...planB,
            coinsurance: 101,
          },
          500000,
          'individual',
        ),
      ).toEqual({
        success: false,
        errors: [
          {
            field: 'planB.coinsurance',
            message: 'Coinsurance must be between 0 and 100 percent.',
          },
        ],
      })
    })

    it('reports invalid inputs across both plans', () => {
      const result = estimateComparison(
        {
          ...planA,
          premium: -1,
        },
        {
          ...planB,
          premium: -1,
        },
        500000,
        'individual',
      )

      expect(result.success).toBe(false)

      if (!result.success) {
        expect(result.errors).toHaveLength(2)

        expect(result.errors.map((error) => error.field)).toEqual(
          expect.arrayContaining(['planA.premium', 'planB.premium']),
        )
      }
    })

    it('rejects invalid medical expenses', () => {
      expect(estimateComparison(planA, planB, -1, 'individual')).toEqual({
        success: false,
        errors: [
          {
            field: 'medicalExpenses',
            message: 'Enter a valid nonnegative medical expense amount.',
          },
        ],
      })
    })

    it('rejects incompatible expense scopes without duplicate errors', () => {
      expect(estimateComparison(planA, planB, 500000, 'family')).toEqual({
        success: false,
        errors: [
          {
            field: 'expenseScope',
            message: 'Family expense modeling requires family coverage.',
          },
        ],
      })
    })

    it('does not return comparison data for invalid inputs', () => {
      const result = estimateComparison(planA, planB, -1, 'individual')

      expect(result.success).toBe(false)
      expect(result).not.toHaveProperty('data')
    })
  })
})
