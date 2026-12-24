import { describe, expect, it } from 'vitest'
import { normalizeInsurancePlan } from '../utils/normalizeInsurancePlan'
import { createEmptyPlanForm } from '../utils/calculatorFormDefaults'
import type { InsurancePlanFormValues } from '../types/calculatorForm'

function createValidForm(): InsurancePlanFormValues {
  return {
    ...createEmptyPlanForm(),
    name: 'Example PPO',
    premium: '303.40',
    paymentFrequency: 'biweekly',
    individualDeductible: '850',
    individualOutOfPocketMax: '3900',
    familyDeductible: '1700',
    familyOutOfPocketMax: '7800',
    coinsurance: '20',
  }
}

describe('normalizeInsurancePlan', () => {
  describe('successful normalization', () => {
    it('normalizes an individual insurance plan', () => {
      const result = normalizeInsurancePlan(createValidForm(), 'individual', 'A')

      expect(result).toEqual({
        success: true,
        data: {
          name: 'Example PPO',
          coverageType: 'individual',
          premium: 30340,
          paymentFrequency: 'biweekly',
          individualDeductible: 85000,
          individualOutOfPocketMax: 390000,
          coinsurance: 20,
        },
      })
    })

    it('normalizes a family insurance plan', () => {
      const result = normalizeInsurancePlan(createValidForm(), 'family', 'A')

      expect(result).toEqual({
        success: true,
        data: {
          name: 'Example PPO',
          coverageType: 'family',
          premium: 30340,
          paymentFrequency: 'biweekly',
          individualDeductible: 85000,
          individualOutOfPocketMax: 390000,
          familyDeductible: 170000,
          familyOutOfPocketMax: 780000,
          coinsurance: 20,
        },
      })
    })

    it('trims surrounding whitespace from the plan name', () => {
      const form = {
        ...createValidForm(),
        name: '  Example PPO  ',
      }

      const result = normalizeInsurancePlan(form, 'individual', 'A')

      expect(result).toMatchObject({
        success: true,
        data: {
          name: 'Example PPO',
        },
      })
    })

    it('uses Plan A when the name is empty', () => {
      const form = {
        ...createValidForm(),
        name: '',
      }

      expect(normalizeInsurancePlan(form, 'individual', 'A')).toMatchObject({
        success: true,
        data: {
          name: 'Plan A',
        },
      })
    })

    it('uses Plan B when the name contains only whitespace', () => {
      const form = {
        ...createValidForm(),
        name: '   ',
      }

      expect(normalizeInsurancePlan(form, 'individual', 'B')).toMatchObject({
        success: true,
        data: {
          name: 'Plan B',
        },
      })
    })

    it('accepts zero-dollar amounts and zero coinsurance', () => {
      const form = {
        ...createValidForm(),
        premium: '0',
        individualDeductible: '0',
        individualOutOfPocketMax: '0',
        coinsurance: '0',
      }

      expect(normalizeInsurancePlan(form, 'individual', 'A')).toMatchObject({
        success: true,
        data: {
          premium: 0,
          individualDeductible: 0,
          individualOutOfPocketMax: 0,
          coinsurance: 0,
        },
      })
    })

    it('preserves decimal coinsurance percentages', () => {
      const form = {
        ...createValidForm(),
        coinsurance: '14.5',
      }

      expect(normalizeInsurancePlan(form, 'individual', 'A')).toMatchObject({
        success: true,
        data: {
          coinsurance: 14.5,
        },
      })
    })
  })

  describe('field-specific parsing errors', () => {
    it.each([
      ['premium', ''],
      ['individualDeductible', 'abc'],
      ['individualOutOfPocketMax', '-500'],
      ['coinsurance', '101'],
    ] as const)('reports an invalid %s field', (field, value) => {
      const form = {
        ...createValidForm(),
        [field]: value,
      }

      const result = normalizeInsurancePlan(form, 'individual', 'A')

      expect(result.success).toBe(false)

      if (!result.success) {
        expect(result.errors[`planA.${field}`]).toBeDefined()
      }
    })

    it('prefixes Plan B errors correctly', () => {
      const form = {
        ...createValidForm(),
        premium: '',
      }

      expect(normalizeInsurancePlan(form, 'individual', 'B')).toEqual({
        success: false,
        errors: {
          'planB.premium': 'Enter a dollar amount.',
        },
      })
    })

    it('collects all required individual field errors', () => {
      const result = normalizeInsurancePlan(createEmptyPlanForm(), 'individual', 'A')

      expect(result).toEqual({
        success: false,
        errors: {
          'planA.premium': 'Enter a dollar amount.',
          'planA.individualDeductible': 'Enter a dollar amount.',
          'planA.individualOutOfPocketMax': 'Enter a dollar amount.',
          'planA.coinsurance': 'Enter a coinsurance percentage.',
        },
      })
    })

    it('reports a missing family deductible', () => {
      const form = {
        ...createValidForm(),
        familyDeductible: '',
      }

      expect(normalizeInsurancePlan(form, 'family', 'A')).toEqual({
        success: false,
        errors: {
          'planA.familyDeductible': 'Enter a dollar amount.',
        },
      })
    })

    it('reports a missing family out-of-pocket maximum', () => {
      const form = {
        ...createValidForm(),
        familyOutOfPocketMax: '',
      }

      expect(normalizeInsurancePlan(form, 'family', 'A')).toEqual({
        success: false,
        errors: {
          'planA.familyOutOfPocketMax': 'Enter a dollar amount.',
        },
      })
    })

    it('collects all required family field errors', () => {
      const result = normalizeInsurancePlan(createEmptyPlanForm(), 'family', 'B')

      expect(result).toEqual({
        success: false,
        errors: {
          'planB.premium': 'Enter a dollar amount.',
          'planB.individualDeductible': 'Enter a dollar amount.',
          'planB.individualOutOfPocketMax': 'Enter a dollar amount.',
          'planB.coinsurance': 'Enter a coinsurance percentage.',
          'planB.familyDeductible': 'Enter a dollar amount.',
          'planB.familyOutOfPocketMax': 'Enter a dollar amount.',
        },
      })
    })
  })

  describe('coverage-specific behavior', () => {
    it('ignores invalid family inputs under individual coverage', () => {
      const form = {
        ...createValidForm(),
        familyDeductible: 'invalid',
        familyOutOfPocketMax: '-100',
      }

      const result = normalizeInsurancePlan(form, 'individual', 'A')

      expect(result.success).toBe(true)

      if (result.success) {
        expect(result.data).not.toHaveProperty('familyDeductible')
        expect(result.data).not.toHaveProperty('familyOutOfPocketMax')
      }
    })

    it('does not mutate the original form values', () => {
      const form = createValidForm()
      const original = { ...form }

      normalizeInsurancePlan(form, 'individual', 'A')

      expect(form).toEqual(original)
    })

    it('leaves business-rule validation to the engine', () => {
      const form = {
        ...createValidForm(),
        individualDeductible: '5000',
        individualOutOfPocketMax: '3000',
      }

      expect(normalizeInsurancePlan(form, 'individual', 'A')).toMatchObject({
        success: true,
        data: {
          individualDeductible: 500000,
          individualOutOfPocketMax: 300000,
        },
      })
    })
  })
})
