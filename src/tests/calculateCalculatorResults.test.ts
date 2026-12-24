import { describe, expect, it } from 'vitest'
import type { InsurancePlan } from '../types/calculator'
import type { ValidatedCalculatorInputs } from '../utils/validateCalculatorForm'
import { calculateCalculatorResults } from '../utils/calculateCalculatorResults'

const standardPlan: InsurancePlan = {
  name: 'Standard PPO',
  coverageType: 'individual',
  premium: 21_444,
  paymentFrequency: 'biweekly',
  individualDeductible: 110_000,
  individualOutOfPocketMax: 625_000,
  coinsurance: 20,
}

const premierPlan: InsurancePlan = {
  name: 'Premier PPO',
  coverageType: 'individual',
  premium: 30_340,
  paymentFrequency: 'biweekly',
  individualDeductible: 85_000,
  individualOutOfPocketMax: 390_000,
  coinsurance: 20,
}

const standardFamilyPlan: InsurancePlan = {
  ...standardPlan,
  coverageType: 'family',
  familyDeductible: 220_000,
  familyOutOfPocketMax: 1_250_000,
}

const premierFamilyPlan: InsurancePlan = {
  ...premierPlan,
  coverageType: 'family',
  familyDeductible: 170_000,
  familyOutOfPocketMax: 780_000,
}

const singleInputs: ValidatedCalculatorInputs = {
  mode: 'single',
  expenseScope: 'individual',
  planA: standardPlan,
}

const comparisonInputs: ValidatedCalculatorInputs = {
  mode: 'comparison',
  expenseScope: 'individual',
  planA: standardPlan,
  planB: premierPlan,
}

describe('calculateCalculatorResults', () => {
  describe('single-plan calculations', () => {
    it('returns initial results at zero medical expenses', () => {
      const result = calculateCalculatorResults(singleInputs, 0)

      expect(result).toEqual({
        success: true,
        data: {
          mode: 'single',
          medicalExpenses: 0,
          estimate: {
            annualPremium: 557_544,
            estimatedMedicalCost: 0,
            estimatedAnnualCost: 557_544,
            premiumPlusOutOfPocketMax: 1_182_544,
          },
        },
      })
    })

    it('calculates expenses below the deductible', () => {
      const result = calculateCalculatorResults(singleInputs, 50_000)

      expect(result).toMatchObject({
        success: true,
        data: {
          mode: 'single',
          medicalExpenses: 50_000,
          estimate: {
            estimatedMedicalCost: 50_000,
            estimatedAnnualCost: 607_544,
          },
        },
      })
    })

    it('calculates expenses above the deductible', () => {
      const result = calculateCalculatorResults(singleInputs, 1_000_000)

      expect(result).toMatchObject({
        success: true,
        data: {
          estimate: {
            estimatedMedicalCost: 288_000,
            estimatedAnnualCost: 845_544,
          },
        },
      })
    })

    it('caps medical costs at the out-of-pocket maximum', () => {
      const result = calculateCalculatorResults(singleInputs, 10_000_000)

      expect(result).toMatchObject({
        success: true,
        data: {
          estimate: {
            estimatedMedicalCost: 625_000,
            estimatedAnnualCost: 1_182_544,
          },
        },
      })
    })
  })

  describe('comparison calculations', () => {
    it('identifies Plan A as less expensive at zero expenses', () => {
      const result = calculateCalculatorResults(comparisonInputs, 0)

      expect(result).toMatchObject({
        success: true,
        data: {
          mode: 'comparison',
          medicalExpenses: 0,
          comparison: {
            planA: {
              annualPremium: 557_544,
              estimatedAnnualCost: 557_544,
            },
            planB: {
              annualPremium: 788_840,
              estimatedAnnualCost: 788_840,
            },
            costDifference: 231_296,
            lowerCostPlan: 'A',
          },
        },
      })
    })

    it('identifies Plan B as less expensive at high expenses', () => {
      const result = calculateCalculatorResults(comparisonInputs, 10_000_000)

      expect(result).toMatchObject({
        success: true,
        data: {
          comparison: {
            planA: {
              estimatedAnnualCost: 1_182_544,
            },
            planB: {
              estimatedAnnualCost: 1_178_840,
            },
            costDifference: 3_704,
            lowerCostPlan: 'B',
          },
        },
      })
    })

    it('identifies equal costs for identical plans', () => {
      const result = calculateCalculatorResults(
        {
          mode: 'comparison',
          expenseScope: 'individual',
          planA: standardPlan,
          planB: {
            ...standardPlan,
            name: 'Identical PPO',
          },
        },
        1_000_000,
      )

      expect(result).toMatchObject({
        success: true,
        data: {
          comparison: {
            costDifference: 0,
            lowerCostPlan: 'equal',
          },
        },
      })
    })
  })

  describe('family coverage calculations', () => {
    it('uses family limits for combined family expenses', () => {
      const result = calculateCalculatorResults(
        {
          mode: 'comparison',
          expenseScope: 'family',
          planA: standardFamilyPlan,
          planB: premierFamilyPlan,
        },
        0,
      )

      expect(result).toMatchObject({
        success: true,
        data: {
          comparison: {
            planA: {
              annualPremium: 557_544,
              premiumPlusOutOfPocketMax: 1_807_544,
            },
            planB: {
              annualPremium: 788_840,
              premiumPlusOutOfPocketMax: 1_568_840,
            },
          },
        },
      })
    })

    it('uses individual limits while retaining the full policy premium', () => {
      const result = calculateCalculatorResults(
        {
          mode: 'comparison',
          expenseScope: 'individual',
          planA: standardFamilyPlan,
          planB: premierFamilyPlan,
        },
        0,
      )

      expect(result).toMatchObject({
        success: true,
        data: {
          comparison: {
            planA: {
              annualPremium: 557_544,
              premiumPlusOutOfPocketMax: 1_182_544,
            },
            planB: {
              annualPremium: 788_840,
              premiumPlusOutOfPocketMax: 1_178_840,
            },
          },
        },
      })
    })

    it('caps combined family expenses at the family maximum', () => {
      const result = calculateCalculatorResults(
        {
          mode: 'single',
          expenseScope: 'family',
          planA: standardFamilyPlan,
        },
        10_000_000,
      )

      expect(result).toMatchObject({
        success: true,
        data: {
          estimate: {
            estimatedMedicalCost: 1_250_000,
            estimatedAnnualCost: 1_807_544,
          },
        },
      })
    })
  })

  describe('defensive validation', () => {
    it.each([-1, 0.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1])(
      'rejects invalid single-plan expenses: %s',
      (expenses) => {
        const result = calculateCalculatorResults(singleInputs, expenses)

        expect(result).toMatchObject({
          success: false,
          errors: expect.arrayContaining([
            expect.objectContaining({
              field: 'medicalExpenses',
            }),
          ]),
        })
      },
    )

    it('preserves comparison engine validation errors', () => {
      const result = calculateCalculatorResults(comparisonInputs, -1)

      expect(result).toMatchObject({
        success: false,
        errors: expect.arrayContaining([
          expect.objectContaining({
            field: 'medicalExpenses',
          }),
        ]),
      })
    })

    it('rejects incompatible expense scopes', () => {
      const result = calculateCalculatorResults(
        {
          ...singleInputs,
          expenseScope: 'family',
        },
        0,
      )

      expect(result.success).toBe(false)
    })

    it('rejects mismatched comparison coverage types', () => {
      const result = calculateCalculatorResults(
        {
          mode: 'comparison',
          expenseScope: 'individual',
          planA: standardPlan,
          planB: premierFamilyPlan,
        },
        0,
      )

      expect(result.success).toBe(false)
    })

    it('supports a zero-cost insurance plan', () => {
      const result = calculateCalculatorResults(
        {
          mode: 'single',
          expenseScope: 'individual',
          planA: {
            ...standardPlan,
            premium: 0,
            individualDeductible: 0,
            individualOutOfPocketMax: 0,
            coinsurance: 0,
          },
        },
        0,
      )

      expect(result).toEqual({
        success: true,
        data: {
          mode: 'single',
          medicalExpenses: 0,
          estimate: {
            annualPremium: 0,
            estimatedMedicalCost: 0,
            estimatedAnnualCost: 0,
            premiumPlusOutOfPocketMax: 0,
          },
        },
      })
    })

    it('does not mutate the submitted calculation snapshot', () => {
      const inputs = structuredClone(comparisonInputs)
      const original = structuredClone(inputs)

      calculateCalculatorResults(inputs, 1_000_000)

      expect(inputs).toEqual(original)
    })
  })
})
