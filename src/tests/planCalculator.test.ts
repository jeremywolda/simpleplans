import { describe, expect, it } from 'vitest'
import { calculatePlanEstimate, getExpenseLimits } from '../engine/planCalculator'
import type { ExpenseScope, InsurancePlan } from '../types/calculator'

const individualPlan: InsurancePlan = {
  name: 'Individual Plan',
  coverageType: 'individual',
  premium: 50000,
  paymentFrequency: 'monthly',
  individualDeductible: 150000,
  individualOutOfPocketMax: 600000,
  coinsurance: 20,
}

const familyPlan: InsurancePlan = {
  name: 'Family Plan',
  coverageType: 'family',
  premium: 50000,
  paymentFrequency: 'monthly',
  individualDeductible: 150000,
  familyDeductible: 300000,
  individualOutOfPocketMax: 600000,
  familyOutOfPocketMax: 1200000,
  coinsurance: 20,
}

describe('getExpenseLimits', () => {
  it('returns individual limits for individual coverage', () => {
    expect(getExpenseLimits(individualPlan, 'individual')).toEqual({
      deductible: 150000,
      outOfPocketMax: 600000,
    })
  })

  it('returns individual limits for family coverage in individual scope', () => {
    expect(getExpenseLimits(familyPlan, 'individual')).toEqual({
      deductible: 150000,
      outOfPocketMax: 600000,
    })
  })

  it('returns family limits for family expense modeling', () => {
    expect(getExpenseLimits(familyPlan, 'family')).toEqual({
      deductible: 300000,
      outOfPocketMax: 1200000,
    })
  })

  it('rejects an unsupported expense scope', () => {
    expect(() => getExpenseLimits(individualPlan, 'invalid' as ExpenseScope)).toThrow(
      'Invalid expense scope.',
    )
  })

  it('rejects family expense modeling for individual coverage', () => {
    expect(() => getExpenseLimits(individualPlan, 'family')).toThrow(
      'Family expense modeling requires family coverage.',
    )
  })

  it('rejects a missing family deductible', () => {
    const incompletePlan: InsurancePlan = {
      ...familyPlan,
      familyDeductible: undefined,
    }

    expect(() => getExpenseLimits(incompletePlan, 'family')).toThrow(
      'Family coverage requires a family deductible and out-of-pocket maximum.',
    )
  })

  it('rejects a missing family out-of-pocket maximum', () => {
    const incompletePlan: InsurancePlan = {
      ...familyPlan,
      familyOutOfPocketMax: undefined,
    }

    expect(() => getExpenseLimits(incompletePlan, 'family')).toThrow(
      'Family coverage requires a family deductible and out-of-pocket maximum.',
    )
  })

  it('accepts zero-dollar family limits', () => {
    const zeroLimitPlan: InsurancePlan = {
      ...familyPlan,
      individualDeductible: 0,
      individualOutOfPocketMax: 0,
      familyDeductible: 0,
      familyOutOfPocketMax: 0,
    }

    expect(getExpenseLimits(zeroLimitPlan, 'family')).toEqual({
      deductible: 0,
      outOfPocketMax: 0,
    })
  })
})

describe('calculatePlanEstimate', () => {
  it('calculates a complete individual plan estimate', () => {
    expect(calculatePlanEstimate(individualPlan, 500000, 'individual')).toEqual({
      annualPremium: 600000,
      estimatedMedicalCost: 220000,
      estimatedAnnualCost: 820000,
      premiumPlusOutOfPocketMax: 1200000,
    })
  })

  it('returns only premium costs when medical expenses are zero', () => {
    expect(calculatePlanEstimate(individualPlan, 0, 'individual')).toEqual({
      annualPremium: 600000,
      estimatedMedicalCost: 0,
      estimatedAnnualCost: 600000,
      premiumPlusOutOfPocketMax: 1200000,
    })
  })

  it('calculates a complete family plan estimate', () => {
    expect(calculatePlanEstimate(familyPlan, 1000000, 'family')).toEqual({
      annualPremium: 600000,
      estimatedMedicalCost: 440000,
      estimatedAnnualCost: 1040000,
      premiumPlusOutOfPocketMax: 1800000,
    })
  })

  it('models individual expenses under family coverage', () => {
    expect(calculatePlanEstimate(familyPlan, 1000000, 'individual')).toEqual({
      annualPremium: 600000,
      estimatedMedicalCost: 320000,
      estimatedAnnualCost: 920000,
      premiumPlusOutOfPocketMax: 1200000,
    })
  })

  it('preserves the full premium across expense scopes', () => {
    const individualEstimate = calculatePlanEstimate(familyPlan, 1000000, 'individual')

    const familyEstimate = calculatePlanEstimate(familyPlan, 1000000, 'family')

    expect(individualEstimate.annualPremium).toBe(familyEstimate.annualPremium)
  })

  it('caps individual medical costs at the applicable maximum', () => {
    const estimate = calculatePlanEstimate(individualPlan, 10000000, 'individual')

    expect(estimate.estimatedMedicalCost).toBe(600000)
    expect(estimate.estimatedAnnualCost).toBe(1200000)
  })

  it('caps family medical costs at the applicable maximum', () => {
    const estimate = calculatePlanEstimate(familyPlan, 10000000, 'family')

    expect(estimate.estimatedMedicalCost).toBe(1200000)
    expect(estimate.estimatedAnnualCost).toBe(1800000)
  })

  it('handles a zero-dollar premium', () => {
    const zeroPremiumPlan: InsurancePlan = {
      ...individualPlan,
      premium: 0,
    }

    const estimate = calculatePlanEstimate(zeroPremiumPlan, 500000, 'individual')

    expect(estimate.annualPremium).toBe(0)
    expect(estimate.estimatedAnnualCost).toBe(220000)
  })

  it('supports non-monthly payment frequencies', () => {
    const biweeklyPlan: InsurancePlan = {
      ...individualPlan,
      premium: 20000,
      paymentFrequency: 'biweekly',
    }

    const estimate = calculatePlanEstimate(biweeklyPlan, 500000, 'individual')

    expect(estimate.annualPremium).toBe(520000)
    expect(estimate.estimatedAnnualCost).toBe(740000)
  })

  it('does not mutate the supplied insurance plan', () => {
    const originalPlan = { ...familyPlan }
    const frozenPlan = Object.freeze({ ...familyPlan })

    calculatePlanEstimate(frozenPlan, 1000000, 'family')

    expect(frozenPlan).toEqual(originalPlan)
  })

  it('rejects incompatible coverage and expense scopes', () => {
    expect(() => calculatePlanEstimate(individualPlan, 500000, 'family')).toThrow(
      'Family expense modeling requires family coverage.',
    )
  })

  it('maintains consistent annual cost totals', () => {
    const expenseLevels = [0, 1, 150000, 300000, 1000000, 10000000]

    for (const expenses of expenseLevels) {
      const estimate = calculatePlanEstimate(familyPlan, expenses, 'family')

      expect(estimate.estimatedAnnualCost).toBe(
        estimate.annualPremium + estimate.estimatedMedicalCost,
      )

      expect(estimate.estimatedAnnualCost).toBeLessThanOrEqual(estimate.premiumPlusOutOfPocketMax)
    }
  })
})
