import { describe, expect, it } from 'vitest'
import { validateCalculatorForm } from '../utils/validateCalculatorForm'
import { createInitialCalculatorForm } from '../utils/calculatorFormDefaults'
import type { CalculatorFormValues } from '../types/calculatorForm'

/**
 * Creates a fresh calculator form containing two
 * valid insurance plan drafts.
 */
function createValidForm(): CalculatorFormValues {
  return {
    ...createInitialCalculatorForm(),
    planA: {
      name: 'Standard PPO',
      premium: '214.44',
      paymentFrequency: 'biweekly',
      individualDeductible: '1100',
      familyDeductible: '2200',
      individualOutOfPocketMax: '6250',
      familyOutOfPocketMax: '12500',
      coinsurance: '20',
    },
    planB: {
      name: 'Premier PPO',
      premium: '303.40',
      paymentFrequency: 'biweekly',
      individualDeductible: '850',
      familyDeductible: '1700',
      individualOutOfPocketMax: '3900',
      familyOutOfPocketMax: '7800',
      coinsurance: '20',
    },
  }
}

describe('validateCalculatorForm', () => {
  describe('successful single-plan validation', () => {
    it('returns a normalized individual plan snapshot', () => {
      const result = validateCalculatorForm(createValidForm())

      expect(result).toEqual({
        success: true,
        data: {
          mode: 'single',
          expenseScope: 'individual',
          planA: {
            name: 'Standard PPO',
            coverageType: 'individual',
            premium: 21444,
            paymentFrequency: 'biweekly',
            individualDeductible: 110000,
            individualOutOfPocketMax: 625000,
            coinsurance: 20,
          },
        },
      })
    })

    it('uses a fallback name when the plan name is empty', () => {
      const form = createValidForm()
      form.planA.name = ''

      expect(validateCalculatorForm(form)).toMatchObject({
        success: true,
        data: {
          planA: {
            name: 'Plan A',
          },
        },
      })
    })

    it('accepts valid zero-dollar financial inputs', () => {
      const form = createValidForm()

      form.planA.premium = '0'
      form.planA.individualDeductible = '0'
      form.planA.individualOutOfPocketMax = '0'
      form.planA.coinsurance = '0'

      expect(validateCalculatorForm(form)).toMatchObject({
        success: true,
        data: {
          planA: {
            premium: 0,
            individualDeductible: 0,
            individualOutOfPocketMax: 0,
            coinsurance: 0,
          },
        },
      })
    })
  })

  describe('successful comparison validation', () => {
    it('returns both normalized insurance plans', () => {
      const form = createValidForm()
      form.mode = 'comparison'

      expect(validateCalculatorForm(form)).toEqual({
        success: true,
        data: {
          mode: 'comparison',
          expenseScope: 'individual',
          planA: {
            name: 'Standard PPO',
            coverageType: 'individual',
            premium: 21444,
            paymentFrequency: 'biweekly',
            individualDeductible: 110000,
            individualOutOfPocketMax: 625000,
            coinsurance: 20,
          },
          planB: {
            name: 'Premier PPO',
            coverageType: 'individual',
            premium: 30340,
            paymentFrequency: 'biweekly',
            individualDeductible: 85000,
            individualOutOfPocketMax: 390000,
            coinsurance: 20,
          },
        },
      })
    })

    it('uses independent fallback names for both plans', () => {
      const form = createValidForm()

      form.mode = 'comparison'
      form.planA.name = ''
      form.planB.name = '   '

      expect(validateCalculatorForm(form)).toMatchObject({
        success: true,
        data: {
          planA: { name: 'Plan A' },
          planB: { name: 'Plan B' },
        },
      })
    })

    it('supports different premium payment frequencies', () => {
      const form = createValidForm()

      form.mode = 'comparison'
      form.planA.paymentFrequency = 'monthly'
      form.planB.paymentFrequency = 'weekly'

      expect(validateCalculatorForm(form)).toMatchObject({
        success: true,
        data: {
          planA: { paymentFrequency: 'monthly' },
          planB: { paymentFrequency: 'weekly' },
        },
      })
    })
  })

  describe('family coverage validation', () => {
    it('includes family limits in a single-plan snapshot', () => {
      const form = createValidForm()

      form.coverageType = 'family'
      form.expenseScope = 'family'

      expect(validateCalculatorForm(form)).toMatchObject({
        success: true,
        data: {
          mode: 'single',
          expenseScope: 'family',
          planA: {
            coverageType: 'family',
            familyDeductible: 220000,
            familyOutOfPocketMax: 1250000,
          },
        },
      })
    })

    it('supports individual expenses under family coverage', () => {
      const form = createValidForm()

      form.coverageType = 'family'
      form.expenseScope = 'individual'

      expect(validateCalculatorForm(form)).toMatchObject({
        success: true,
        data: {
          expenseScope: 'individual',
          planA: {
            coverageType: 'family',
            familyDeductible: 220000,
            familyOutOfPocketMax: 1250000,
          },
        },
      })
    })

    it('includes family limits for both comparison plans', () => {
      const form = createValidForm()

      form.mode = 'comparison'
      form.coverageType = 'family'
      form.expenseScope = 'family'

      expect(validateCalculatorForm(form)).toMatchObject({
        success: true,
        data: {
          mode: 'comparison',
          expenseScope: 'family',
          planA: {
            coverageType: 'family',
            familyDeductible: 220000,
            familyOutOfPocketMax: 1250000,
          },
          planB: {
            coverageType: 'family',
            familyDeductible: 170000,
            familyOutOfPocketMax: 780000,
          },
        },
      })
    })

    it('requires family limits even when modeling one person', () => {
      const form = createValidForm()

      form.coverageType = 'family'
      form.expenseScope = 'individual'
      form.planA.familyDeductible = ''
      form.planA.familyOutOfPocketMax = ''

      expect(validateCalculatorForm(form)).toEqual({
        success: false,
        errors: {
          'planA.familyDeductible': 'Enter a dollar amount.',
          'planA.familyOutOfPocketMax': 'Enter a dollar amount.',
        },
      })
    })
  })

  describe('input parsing errors', () => {
    it('reports all missing required individual fields', () => {
      expect(validateCalculatorForm(createInitialCalculatorForm())).toEqual({
        success: false,
        errors: {
          'planA.premium': 'Enter a dollar amount.',
          'planA.individualDeductible': 'Enter a dollar amount.',
          'planA.individualOutOfPocketMax': 'Enter a dollar amount.',
          'planA.coinsurance': 'Enter a coinsurance percentage.',
        },
      })
    })

    it('reports parsing errors from both comparison plans', () => {
      const form = createValidForm()

      form.mode = 'comparison'
      form.planA.premium = ''
      form.planB.coinsurance = ''

      expect(validateCalculatorForm(form)).toEqual({
        success: false,
        errors: {
          'planA.premium': 'Enter a dollar amount.',
          'planB.coinsurance': 'Enter a coinsurance percentage.',
        },
      })
    })

    it('rejects malformed financial inputs', () => {
      const form = createValidForm()

      form.planA.premium = 'abc'

      expect(validateCalculatorForm(form)).toMatchObject({
        success: false,
        errors: {
          'planA.premium': expect.any(String),
        },
      })
    })

    it('rejects invalid coinsurance percentages', () => {
      const form = createValidForm()

      form.planA.coinsurance = '101'

      expect(validateCalculatorForm(form)).toMatchObject({
        success: false,
        errors: {
          'planA.coinsurance': expect.any(String),
        },
      })
    })

    it('validates Plan B when Plan A cannot be normalized', () => {
      const form = createValidForm()

      form.mode = 'comparison'
      form.planA.premium = ''
      form.planB.individualDeductible = '5000'
      form.planB.individualOutOfPocketMax = '3000'

      expect(validateCalculatorForm(form)).toEqual({
        success: false,
        errors: {
          'planA.premium': 'Enter a dollar amount.',
          'planB.individualDeductible': 'The deductible cannot exceed the out-of-pocket maximum.',
        },
      })
    })

    it('validates Plan A when Plan B cannot be normalized', () => {
      const form = createValidForm()

      form.mode = 'comparison'
      form.planA.individualDeductible = '7000'
      form.planB.premium = ''

      expect(validateCalculatorForm(form)).toEqual({
        success: false,
        errors: {
          'planA.individualDeductible': 'The deductible cannot exceed the out-of-pocket maximum.',
          'planB.premium': 'Enter a dollar amount.',
        },
      })
    })
  })

  describe('financial business rules', () => {
    it('rejects a deductible greater than the out-of-pocket maximum', () => {
      const form = createValidForm()

      form.planA.individualDeductible = '7000'

      expect(validateCalculatorForm(form)).toEqual({
        success: false,
        errors: {
          'planA.individualDeductible': 'The deductible cannot exceed the out-of-pocket maximum.',
        },
      })
    })

    it('maps Plan B business-rule errors correctly', () => {
      const form = createValidForm()

      form.mode = 'comparison'
      form.planB.individualDeductible = '5000'

      expect(validateCalculatorForm(form)).toEqual({
        success: false,
        errors: {
          'planB.individualDeductible': 'The deductible cannot exceed the out-of-pocket maximum.',
        },
      })
    })

    it('collects business-rule errors from both plans', () => {
      const form = createValidForm()

      form.mode = 'comparison'
      form.planA.individualDeductible = '7000'
      form.planB.individualDeductible = '5000'

      expect(validateCalculatorForm(form)).toEqual({
        success: false,
        errors: {
          'planA.individualDeductible': 'The deductible cannot exceed the out-of-pocket maximum.',
          'planB.individualDeductible': 'The deductible cannot exceed the out-of-pocket maximum.',
        },
      })
    })

    it('rejects a family deductible greater than the family maximum', () => {
      const form = createValidForm()

      form.coverageType = 'family'
      form.planA.familyDeductible = '15000'

      expect(validateCalculatorForm(form)).toEqual({
        success: false,
        errors: {
          'planA.familyDeductible':
            'The family deductible cannot exceed the family out-of-pocket maximum.',
        },
      })
    })

    it('rejects a family deductible below the individual deductible', () => {
      const form = createValidForm()

      form.coverageType = 'family'
      form.planA.familyDeductible = '500'

      expect(validateCalculatorForm(form)).toEqual({
        success: false,
        errors: {
          'planA.familyDeductible':
            'The family deductible cannot be less than the individual deductible.',
        },
      })
    })

    it('rejects a family maximum below the individual maximum', () => {
      const form = createValidForm()

      form.coverageType = 'family'
      form.planA.familyOutOfPocketMax = '5000'

      expect(validateCalculatorForm(form)).toEqual({
        success: false,
        errors: {
          'planA.familyOutOfPocketMax':
            'The family out-of-pocket maximum cannot be less than the individual maximum.',
        },
      })
    })

    it('preserves multiple validation messages for the same field', () => {
      const form = createValidForm()

      form.coverageType = 'family'
      form.planA.familyDeductible = '500'
      form.planA.familyOutOfPocketMax = '400'

      expect(validateCalculatorForm(form)).toEqual({
        success: false,
        errors: {
          'planA.familyDeductible':
            'The family deductible cannot exceed the family out-of-pocket maximum. The family deductible cannot be less than the individual deductible.',
          'planA.familyOutOfPocketMax':
            'The family out-of-pocket maximum cannot be less than the individual maximum.',
        },
      })
    })

    it('rejects an annual premium outside the supported monetary range', () => {
      const form = createValidForm()

      form.planA.premium = '90071992547409.91'
      form.planA.paymentFrequency = 'monthly'

      expect(validateCalculatorForm(form)).toEqual({
        success: false,
        errors: {
          'planA.premium': 'The annual premium exceeds the supported monetary range.',
        },
      })
    })

    it('rejects a combined annual cost outside the supported range', () => {
      const form = createValidForm()

      form.planA.premium = '90071992547409.91'
      form.planA.paymentFrequency = 'annually'

      expect(validateCalculatorForm(form)).toEqual({
        success: false,
        errors: {
          'planA.individualOutOfPocketMax':
            'The combined annual cost exceeds the supported monetary range.',
        },
      })
    })
  })

  describe('inactive form fields', () => {
    it('ignores invalid Plan B inputs in single-plan mode', () => {
      const form = createValidForm()

      form.planB.premium = ''
      form.planB.coinsurance = 'invalid'

      const result = validateCalculatorForm(form)

      expect(result.success).toBe(true)

      if (result.success) {
        expect(result.data).not.toHaveProperty('planB')
      }
    })

    it('ignores invalid family fields under individual coverage', () => {
      const form = createValidForm()

      form.planA.familyDeductible = 'invalid'
      form.planA.familyOutOfPocketMax = ''

      const result = validateCalculatorForm(form)

      expect(result.success).toBe(true)

      if (result.success) {
        expect(result.data.planA).not.toHaveProperty('familyDeductible')
        expect(result.data.planA).not.toHaveProperty('familyOutOfPocketMax')
      }
    })

    it('ignores hidden family fields for both individual comparison plans', () => {
      const form = createValidForm()

      form.mode = 'comparison'
      form.planA.familyDeductible = ''
      form.planB.familyDeductible = 'invalid'

      expect(validateCalculatorForm(form).success).toBe(true)
    })
  })

  describe('coverage and expense scope rules', () => {
    it('rejects family expenses under individual coverage', () => {
      const form = createValidForm()

      form.expenseScope = 'family'

      expect(validateCalculatorForm(form)).toEqual({
        success: false,
        errors: {
          expenseScope: 'Family expense modeling requires family coverage.',
        },
      })
    })

    it('collects expense scope errors alongside parsing errors', () => {
      const form = createValidForm()

      form.expenseScope = 'family'
      form.planA.premium = ''

      expect(validateCalculatorForm(form)).toEqual({
        success: false,
        errors: {
          'planA.premium': 'Enter a dollar amount.',
          expenseScope: 'Family expense modeling requires family coverage.',
        },
      })
    })

    it('rejects an unsupported coverage type at runtime', () => {
      const form = createValidForm()

      form.coverageType = 'unsupported' as CalculatorFormValues['coverageType']

      expect(validateCalculatorForm(form)).toEqual({
        success: false,
        errors: {
          coverageType: 'Select a valid coverage type.',
        },
      })
    })

    it('rejects an unsupported expense scope at runtime', () => {
      const form = createValidForm()

      form.expenseScope = 'unsupported' as CalculatorFormValues['expenseScope']

      expect(validateCalculatorForm(form)).toEqual({
        success: false,
        errors: {
          expenseScope: 'Select a valid expense scope.',
        },
      })
    })
  })

  describe('form state integrity', () => {
    it('does not mutate a successfully validated form', () => {
      const form = createValidForm()
      const original = structuredClone(form)

      validateCalculatorForm(form)

      expect(form).toEqual(original)
    })

    it('does not mutate a form containing validation errors', () => {
      const form = createValidForm()

      form.planA.premium = ''

      const original = structuredClone(form)

      validateCalculatorForm(form)

      expect(form).toEqual(original)
    })

    it('creates a snapshot independent of subsequent form edits', () => {
      const form = createValidForm()
      const result = validateCalculatorForm(form)

      form.planA.premium = '999'
      form.planA.name = 'Changed plan'

      expect(result).toMatchObject({
        success: true,
        data: {
          planA: {
            premium: 21444,
            name: 'Standard PPO',
          },
        },
      })
    })
  })
})
