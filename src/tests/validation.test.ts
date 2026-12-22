import { describe, expect, it } from 'vitest'
import {
  isValidMoney,
  isValidCoinsurance,
  validateInsurancePlan,
  validateMedicalExpenses,
  validateExpenseScope,
  validatePlanEstimateInputs,
  validateComparisonInputs,
} from '../engine/validation'
import type {
  CoverageType,
  ExpenseScope,
  InsurancePlan,
  PaymentFrequency,
} from '../types/calculator'

const individualPlan: InsurancePlan = {
  name: 'Plan A',
  coverageType: 'individual',
  premium: 50000,
  paymentFrequency: 'monthly',
  individualDeductible: 150000,
  individualOutOfPocketMax: 600000,
  coinsurance: 20,
}

const familyPlan: InsurancePlan = {
  ...individualPlan,
  name: 'Family Plan',
  coverageType: 'family',
  familyDeductible: 300000,
  familyOutOfPocketMax: 1200000,
}

describe('isValidMoney', () => {
  it.each([0, 1, 100, 21444, Number.MAX_SAFE_INTEGER])(
    'accepts valid monetary amount %s',
    (value) => {
      expect(isValidMoney(value)).toBe(true)
    },
  )

  it.each([
    -1,
    -100,
    1.5,
    NaN,
    Infinity,
    -Infinity,
    Number.MAX_SAFE_INTEGER + 1,
    '100',
    '',
    null,
    undefined,
    true,
  ])('rejects invalid monetary amount %s', (value) => {
    expect(isValidMoney(value)).toBe(false)
  })
})

describe('isValidCoinsurance', () => {
  it.each([0, 0.01, 12.5, 20, 50, 99.99, 100])(
    'accepts valid coinsurance percentage %s',
    (value) => {
      expect(isValidCoinsurance(value)).toBe(true)
    },
  )

  it.each([-0.01, -1, 100.01, 101, NaN, Infinity, -Infinity, '20', '', null, undefined, true])(
    'rejects invalid coinsurance percentage %s',
    (value) => {
      expect(isValidCoinsurance(value)).toBe(false)
    },
  )
})

describe('validateInsurancePlan', () => {
  describe('valid plans', () => {
    it('accepts a valid individual insurance plan', () => {
      expect(validateInsurancePlan(individualPlan)).toEqual({
        isValid: true,
        errors: [],
      })
    })

    it('accepts a valid family insurance plan', () => {
      expect(validateInsurancePlan(familyPlan)).toEqual({
        isValid: true,
        errors: [],
      })
    })

    it('accepts zero-dollar individual plan values', () => {
      const plan: InsurancePlan = {
        ...individualPlan,
        premium: 0,
        individualDeductible: 0,
        individualOutOfPocketMax: 0,
        coinsurance: 0,
      }

      expect(validateInsurancePlan(plan).isValid).toBe(true)
    })

    it('accepts zero-dollar family plan values', () => {
      const plan: InsurancePlan = {
        ...familyPlan,
        premium: 0,
        individualDeductible: 0,
        individualOutOfPocketMax: 0,
        familyDeductible: 0,
        familyOutOfPocketMax: 0,
        coinsurance: 0,
      }

      expect(validateInsurancePlan(plan).isValid).toBe(true)
    })

    it('accepts a deductible equal to the out-of-pocket maximum', () => {
      const plan: InsurancePlan = {
        ...individualPlan,
        individualDeductible: 600000,
      }

      expect(validateInsurancePlan(plan).isValid).toBe(true)
    })

    it('accepts equal individual and family limits', () => {
      const plan: InsurancePlan = {
        ...familyPlan,
        familyDeductible: 150000,
        familyOutOfPocketMax: 600000,
      }

      expect(validateInsurancePlan(plan).isValid).toBe(true)
    })

    it('accepts one-hundred-percent coinsurance', () => {
      const plan: InsurancePlan = {
        ...individualPlan,
        coinsurance: 100,
      }

      expect(validateInsurancePlan(plan).isValid).toBe(true)
    })

    it('accepts fractional coinsurance percentages', () => {
      const plan: InsurancePlan = {
        ...individualPlan,
        coinsurance: 12.5,
      }

      expect(validateInsurancePlan(plan).isValid).toBe(true)
    })

    const frequencies: PaymentFrequency[] = [
      'weekly',
      'biweekly',
      'semimonthly',
      'monthly',
      'annually',
    ]

    it.each(frequencies)('accepts the %s payment frequency', (paymentFrequency) => {
      const plan: InsurancePlan = {
        ...individualPlan,
        paymentFrequency,
      }

      expect(validateInsurancePlan(plan).isValid).toBe(true)
    })
  })

  describe('invalid plan information', () => {
    it.each(['', ' ', '   '])('rejects an empty or whitespace-only plan name', (name) => {
      const result = validateInsurancePlan({
        ...individualPlan,
        name,
      })

      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'name',
        message: 'A plan name is required.',
      })
    })

    it('rejects an unsupported coverage type', () => {
      const plan: InsurancePlan = {
        ...individualPlan,
        coverageType: 'household' as CoverageType,
      }

      const result = validateInsurancePlan(plan)

      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'coverageType',
        message: 'Select a valid coverage type.',
      })
    })

    it('rejects an unsupported payment frequency', () => {
      const plan: InsurancePlan = {
        ...individualPlan,
        paymentFrequency: 'daily' as PaymentFrequency,
      }

      const result = validateInsurancePlan(plan)

      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'paymentFrequency',
        message: 'Select a valid payment frequency.',
      })
    })

    it.each([-1, 1.5, NaN, Infinity])('rejects invalid premium %s', (premium) => {
      const result = validateInsurancePlan({
        ...individualPlan,
        premium,
      })

      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'premium',
        message: 'Premium must be a nonnegative monetary amount.',
      })
    })

    it('rejects a negative individual deductible', () => {
      const result = validateInsurancePlan({
        ...individualPlan,
        individualDeductible: -1,
      })

      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'individualDeductible',
        message: 'Enter a valid individual deductible.',
      })
    })

    it('rejects a negative individual out-of-pocket maximum', () => {
      const result = validateInsurancePlan({
        ...individualPlan,
        individualOutOfPocketMax: -1,
      })

      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'individualOutOfPocketMax',
        message: 'Enter a valid individual out-of-pocket maximum.',
      })
    })

    it('rejects an individual deductible above the maximum', () => {
      const result = validateInsurancePlan({
        ...individualPlan,
        individualDeductible: 600001,
      })

      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'individualDeductible',
        message: 'The deductible cannot exceed the out-of-pocket maximum.',
      })
    })

    it.each([-1, 100.01, NaN, Infinity])('rejects invalid coinsurance %s', (coinsurance) => {
      const result = validateInsurancePlan({
        ...individualPlan,
        coinsurance,
      })

      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'coinsurance',
        message: 'Coinsurance must be between 0 and 100 percent.',
      })
    })
  })

  describe('family coverage validation', () => {
    it('rejects a missing family deductible', () => {
      const result = validateInsurancePlan({
        ...familyPlan,
        familyDeductible: undefined,
      })

      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'familyDeductible',
        message: 'Enter a valid family deductible.',
      })
    })

    it('rejects a missing family out-of-pocket maximum', () => {
      const result = validateInsurancePlan({
        ...familyPlan,
        familyOutOfPocketMax: undefined,
      })

      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'familyOutOfPocketMax',
        message: 'Enter a valid family out-of-pocket maximum.',
      })
    })

    it('rejects a negative family deductible', () => {
      const result = validateInsurancePlan({
        ...familyPlan,
        familyDeductible: -1,
      })

      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'familyDeductible',
        message: 'Enter a valid family deductible.',
      })
    })

    it('rejects a negative family out-of-pocket maximum', () => {
      const result = validateInsurancePlan({
        ...familyPlan,
        familyOutOfPocketMax: -1,
      })

      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'familyOutOfPocketMax',
        message: 'Enter a valid family out-of-pocket maximum.',
      })
    })

    it('rejects a family deductible above the family maximum', () => {
      const result = validateInsurancePlan({
        ...familyPlan,
        familyDeductible: 1200001,
      })

      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'familyDeductible',
        message: 'The family deductible cannot exceed the family out-of-pocket maximum.',
      })
    })

    it('rejects a family deductible below the individual deductible', () => {
      const result = validateInsurancePlan({
        ...familyPlan,
        familyDeductible: 149999,
      })

      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'familyDeductible',
        message: 'The family deductible cannot be less than the individual deductible.',
      })
    })

    it('rejects a family maximum below the individual maximum', () => {
      const result = validateInsurancePlan({
        ...familyPlan,
        familyOutOfPocketMax: 599999,
      })

      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'familyOutOfPocketMax',
        message: 'The family out-of-pocket maximum cannot be less than the individual maximum.',
      })
    })

    it('does not require family limits for individual coverage', () => {
      const result = validateInsurancePlan(individualPlan)

      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })
  })

  describe('monetary range validation', () => {
    it('rejects a premium that exceeds the safe annual range', () => {
      const result = validateInsurancePlan({
        ...individualPlan,
        premium: Number.MAX_SAFE_INTEGER,
        paymentFrequency: 'monthly',
      })

      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'premium',
        message: 'The annual premium exceeds the supported monetary range.',
      })
    })

    it('rejects an unsafe combined individual annual cost', () => {
      const result = validateInsurancePlan({
        ...individualPlan,
        individualOutOfPocketMax: Number.MAX_SAFE_INTEGER,
      })

      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'individualOutOfPocketMax',
        message: 'The combined annual cost exceeds the supported monetary range.',
      })
    })

    it('rejects an unsafe combined family annual cost', () => {
      const result = validateInsurancePlan({
        ...familyPlan,
        familyOutOfPocketMax: Number.MAX_SAFE_INTEGER,
      })

      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'familyOutOfPocketMax',
        message: 'The combined annual cost exceeds the supported monetary range.',
      })
    })

    it('accepts a combined annual cost exactly at the safe integer limit', () => {
      const result = validateInsurancePlan({
        ...individualPlan,
        premium: 1,
        paymentFrequency: 'annually',
        individualOutOfPocketMax: Number.MAX_SAFE_INTEGER - 1,
      })

      expect(result.isValid).toBe(true)
    })
  })

  describe('validation behavior', () => {
    it('reports multiple invalid fields simultaneously', () => {
      const result = validateInsurancePlan({
        ...individualPlan,
        name: '',
        premium: -1,
        coinsurance: 101,
      })

      expect(result.isValid).toBe(false)
      expect(result.errors).toHaveLength(3)

      expect(result.errors.map((error) => error.field)).toEqual(
        expect.arrayContaining(['name', 'premium', 'coinsurance']),
      )
    })

    it('does not mutate the supplied plan', () => {
      const frozenPlan = Object.freeze({ ...familyPlan })

      validateInsurancePlan(frozenPlan)

      expect(frozenPlan).toEqual(familyPlan)
    })
  })
})

describe('validateMedicalExpenses', () => {
  it.each([0, 1, 500000, 10000000])('accepts valid medical expenses %s', (expenses) => {
    expect(validateMedicalExpenses(expenses)).toEqual({
      isValid: true,
      errors: [],
    })
  })

  it.each([-1, 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1, undefined, ''])(
    'rejects invalid medical expenses %s',
    (expenses) => {
      const result = validateMedicalExpenses(expenses)

      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'medicalExpenses',
        message: 'Enter a valid nonnegative medical expense amount.',
      })
    },
  )
})

describe('validateExpenseScope', () => {
  it('accepts individual scope for individual coverage', () => {
    expect(validateExpenseScope('individual', 'individual').isValid).toBe(true)
  })

  it('accepts individual scope for family coverage', () => {
    expect(validateExpenseScope('family', 'individual').isValid).toBe(true)
  })

  it('accepts family scope for family coverage', () => {
    expect(validateExpenseScope('family', 'family').isValid).toBe(true)
  })

  it('rejects family scope for individual coverage', () => {
    const result = validateExpenseScope('individual', 'family')

    expect(result.isValid).toBe(false)
    expect(result.errors).toContainEqual({
      field: 'expenseScope',
      message: 'Family expense modeling requires family coverage.',
    })
  })

  it('rejects an unsupported expense scope', () => {
    const result = validateExpenseScope('individual', 'household' as ExpenseScope)

    expect(result.isValid).toBe(false)
    expect(result.errors).toContainEqual({
      field: 'expenseScope',
      message: 'Select a valid expense scope.',
    })
  })

  it('rejects an unsupported coverage type', () => {
    const result = validateExpenseScope('household' as CoverageType, 'individual')

    expect(result.isValid).toBe(false)
    expect(result.errors).toContainEqual({
      field: 'coverageType',
      message: 'Select a valid coverage type.',
    })
  })
})

describe('validatePlanEstimateInputs', () => {
  it('accepts valid individual estimate inputs', () => {
    expect(validatePlanEstimateInputs(individualPlan, 500000, 'individual')).toEqual({
      isValid: true,
      errors: [],
    })
  })

  it('accepts valid family estimate inputs', () => {
    expect(validatePlanEstimateInputs(familyPlan, 500000, 'family').isValid).toBe(true)
  })

  it('reports errors across the plan, expenses, and scope', () => {
    const result = validatePlanEstimateInputs(
      {
        ...individualPlan,
        premium: -1,
      },
      -1,
      'family',
    )

    expect(result.isValid).toBe(false)
    expect(result.errors).toHaveLength(3)

    expect(result.errors.map((error) => error.field)).toEqual(
      expect.arrayContaining(['premium', 'medicalExpenses', 'expenseScope']),
    )
  })

  it('does not duplicate invalid coverage type errors', () => {
    const result = validatePlanEstimateInputs(
      {
        ...individualPlan,
        coverageType: 'household' as CoverageType,
      },
      500000,
      'individual',
    )

    const coverageErrors = result.errors.filter((error) => error.field === 'coverageType')

    expect(coverageErrors).toHaveLength(1)
  })
})

describe('validateComparisonInputs', () => {
  it('accepts two valid individual plans', () => {
    expect(validateComparisonInputs(individualPlan, individualPlan, 500000, 'individual')).toEqual({
      isValid: true,
      errors: [],
    })
  })

  it('accepts two valid family plans', () => {
    expect(validateComparisonInputs(familyPlan, familyPlan, 500000, 'family').isValid).toBe(true)
  })

  it('rejects mismatched coverage types', () => {
    const result = validateComparisonInputs(individualPlan, familyPlan, 500000, 'individual')

    expect(result.isValid).toBe(false)
    expect(result.errors).toContainEqual({
      field: 'coverageType',
      message: 'Both plans must have the same coverage type.',
    })
  })

  it('identifies invalid fields belonging to Plan A', () => {
    const result = validateComparisonInputs(
      {
        ...individualPlan,
        premium: -1,
      },
      individualPlan,
      500000,
      'individual',
    )

    expect(result.isValid).toBe(false)
    expect(result.errors).toContainEqual({
      field: 'planA.premium',
      message: 'Premium must be a nonnegative monetary amount.',
    })
  })

  it('identifies invalid fields belonging to Plan B', () => {
    const result = validateComparisonInputs(
      individualPlan,
      {
        ...individualPlan,
        coinsurance: 101,
      },
      500000,
      'individual',
    )

    expect(result.isValid).toBe(false)
    expect(result.errors).toContainEqual({
      field: 'planB.coinsurance',
      message: 'Coinsurance must be between 0 and 100 percent.',
    })
  })

  it('reports invalid fields in both plans simultaneously', () => {
    const result = validateComparisonInputs(
      {
        ...individualPlan,
        premium: -1,
      },
      {
        ...individualPlan,
        premium: -1,
      },
      500000,
      'individual',
    )

    expect(result.isValid).toBe(false)

    expect(result.errors.map((error) => error.field)).toEqual(
      expect.arrayContaining(['planA.premium', 'planB.premium']),
    )
  })

  it('rejects invalid medical expenses', () => {
    const result = validateComparisonInputs(individualPlan, individualPlan, -1, 'individual')

    expect(result.isValid).toBe(false)
    expect(result.errors).toContainEqual({
      field: 'medicalExpenses',
      message: 'Enter a valid nonnegative medical expense amount.',
    })
  })

  it('does not duplicate incompatible expense scope errors', () => {
    const result = validateComparisonInputs(individualPlan, individualPlan, 500000, 'family')

    const scopeErrors = result.errors.filter((error) => error.field === 'expenseScope')

    expect(result.isValid).toBe(false)
    expect(scopeErrors).toHaveLength(1)
  })

  it('does not duplicate unsupported expense scope errors', () => {
    const result = validateComparisonInputs(
      individualPlan,
      individualPlan,
      500000,
      'household' as ExpenseScope,
    )

    const scopeErrors = result.errors.filter((error) => error.field === 'expenseScope')

    expect(result.isValid).toBe(false)
    expect(scopeErrors).toHaveLength(1)
  })
})
