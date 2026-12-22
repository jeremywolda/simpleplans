import type {
  CoverageType,
  ExpenseScope,
  InsurancePlan,
  PaymentFrequency,
} from '../types/calculator'
import { calculateAnnualPremium } from './premiumCalculator'

export interface ValidationError {
  field: string
  message: string
}

export interface ValidationResult {
  isValid: boolean
  errors: ValidationError[]
}

const VALID_PAYMENT_FREQUENCIES: readonly PaymentFrequency[] = [
  'weekly',
  'biweekly',
  'semimonthly',
  'monthly',
  'annually',
]

const VALID_COVERAGE_TYPES: readonly CoverageType[] = ['individual', 'family']

/**
 * Determines whether a value represents a valid
 * nonnegative monetary amount in integer cents.
 */
export function isValidMoney(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
}

/**
 * Determines whether a value represents a valid
 * coinsurance percentage.
 */
export function isValidCoinsurance(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100
}

function createValidationResult(errors: ValidationError[]): ValidationResult {
  return {
    isValid: errors.length === 0,
    errors,
  }
}

/**
 * Validates the normalized information supplied
 * for an insurance plan.
 */
export function validateInsurancePlan(plan: InsurancePlan): ValidationResult {
  const errors: ValidationError[] = []

  function addError(field: string, message: string): void {
    errors.push({ field, message })
  }

  if (typeof plan.name !== 'string' || plan.name.trim().length === 0) {
    addError('name', 'A plan name is required.')
  }

  if (!VALID_COVERAGE_TYPES.includes(plan.coverageType)) {
    addError('coverageType', 'Select a valid coverage type.')
  }

  if (!isValidMoney(plan.premium)) {
    addError('premium', 'Premium must be a nonnegative monetary amount.')
  }

  if (!VALID_PAYMENT_FREQUENCIES.includes(plan.paymentFrequency)) {
    addError('paymentFrequency', 'Select a valid payment frequency.')
  }

  if (!isValidMoney(plan.individualDeductible)) {
    addError('individualDeductible', 'Enter a valid individual deductible.')
  }

  if (!isValidMoney(plan.individualOutOfPocketMax)) {
    addError('individualOutOfPocketMax', 'Enter a valid individual out-of-pocket maximum.')
  }

  if (
    isValidMoney(plan.individualDeductible) &&
    isValidMoney(plan.individualOutOfPocketMax) &&
    plan.individualDeductible > plan.individualOutOfPocketMax
  ) {
    addError('individualDeductible', 'The deductible cannot exceed the out-of-pocket maximum.')
  }

  if (!isValidCoinsurance(plan.coinsurance)) {
    addError('coinsurance', 'Coinsurance must be between 0 and 100 percent.')
  }

  if (plan.coverageType === 'family') {
    if (!isValidMoney(plan.familyDeductible)) {
      addError('familyDeductible', 'Enter a valid family deductible.')
    }

    if (!isValidMoney(plan.familyOutOfPocketMax)) {
      addError('familyOutOfPocketMax', 'Enter a valid family out-of-pocket maximum.')
    }

    if (
      isValidMoney(plan.familyDeductible) &&
      isValidMoney(plan.familyOutOfPocketMax) &&
      plan.familyDeductible > plan.familyOutOfPocketMax
    ) {
      addError(
        'familyDeductible',
        'The family deductible cannot exceed the family out-of-pocket maximum.',
      )
    }

    if (
      isValidMoney(plan.familyDeductible) &&
      isValidMoney(plan.individualDeductible) &&
      plan.familyDeductible < plan.individualDeductible
    ) {
      addError(
        'familyDeductible',
        'The family deductible cannot be less than the individual deductible.',
      )
    }

    if (
      isValidMoney(plan.familyOutOfPocketMax) &&
      isValidMoney(plan.individualOutOfPocketMax) &&
      plan.familyOutOfPocketMax < plan.individualOutOfPocketMax
    ) {
      addError(
        'familyOutOfPocketMax',
        'The family out-of-pocket maximum cannot be less than the individual maximum.',
      )
    }
  }

  if (isValidMoney(plan.premium) && VALID_PAYMENT_FREQUENCIES.includes(plan.paymentFrequency)) {
    const annualPremium = calculateAnnualPremium(plan.premium, plan.paymentFrequency)

    if (!isValidMoney(annualPremium)) {
      addError('premium', 'The annual premium exceeds the supported monetary range.')
    } else {
      const limits = [
        {
          field: 'individualOutOfPocketMax',
          value: plan.individualOutOfPocketMax,
        },
      ]

      if (plan.coverageType === 'family' && isValidMoney(plan.familyOutOfPocketMax)) {
        limits.push({
          field: 'familyOutOfPocketMax',
          value: plan.familyOutOfPocketMax,
        })
      }

      for (const limit of limits) {
        if (isValidMoney(limit.value) && limit.value > Number.MAX_SAFE_INTEGER - annualPremium) {
          addError(limit.field, 'The combined annual cost exceeds the supported monetary range.')
        }
      }
    }
  }

  return createValidationResult(errors)
}

/**
 * Validates the supplied annual medical expenses.
 */
export function validateMedicalExpenses(medicalExpenses: unknown): ValidationResult {
  const errors: ValidationError[] = []

  if (!isValidMoney(medicalExpenses)) {
    errors.push({
      field: 'medicalExpenses',
      message: 'Enter a valid nonnegative medical expense amount.',
    })
  }

  return createValidationResult(errors)
}

/**
 * Validates whether the selected expense scope
 * is compatible with the insurance coverage type.
 */
export function validateExpenseScope(
  coverageType: CoverageType,
  expenseScope: ExpenseScope,
): ValidationResult {
  const errors: ValidationError[] = []

  if (!VALID_COVERAGE_TYPES.includes(coverageType)) {
    errors.push({
      field: 'coverageType',
      message: 'Select a valid coverage type.',
    })
  }

  if (expenseScope !== 'individual' && expenseScope !== 'family') {
    errors.push({
      field: 'expenseScope',
      message: 'Select a valid expense scope.',
    })
  } else if (expenseScope === 'family' && coverageType !== 'family') {
    errors.push({
      field: 'expenseScope',
      message: 'Family expense modeling requires family coverage.',
    })
  }

  return createValidationResult(errors)
}

/**
 * Validates all inputs required to estimate
 * the annual cost of a single insurance plan.
 */
export function validatePlanEstimateInputs(
  plan: InsurancePlan,
  medicalExpenses: number,
  expenseScope: ExpenseScope,
): ValidationResult {
  const errors = [
    ...validateInsurancePlan(plan).errors,
    ...validateMedicalExpenses(medicalExpenses).errors,
    ...validateExpenseScope(plan.coverageType, expenseScope).errors.filter(
      (error) => error.field !== 'coverageType',
    ),
  ]

  return createValidationResult(errors)
}

/**
 * Validates all inputs required to compare
 * two insurance plans.
 */
export function validateComparisonInputs(
  planA: InsurancePlan,
  planB: InsurancePlan,
  medicalExpenses: number,
  expenseScope: ExpenseScope,
): ValidationResult {
  const planAErrors = validateInsurancePlan(planA).errors.map((error) => ({
    ...error,
    field: `planA.${error.field}`,
  }))

  const planBErrors = validateInsurancePlan(planB).errors.map((error) => ({
    ...error,
    field: `planB.${error.field}`,
  }))

  const errors = [
    ...planAErrors,
    ...planBErrors,
    ...validateMedicalExpenses(medicalExpenses).errors,
  ]

  if (planA.coverageType !== planB.coverageType) {
    errors.push({
      field: 'coverageType',
      message: 'Both plans must have the same coverage type.',
    })
  }

  const scopeErrors = [
    ...validateExpenseScope(planA.coverageType, expenseScope).errors,
    ...validateExpenseScope(planB.coverageType, expenseScope).errors,
  ].filter((error) => error.field === 'expenseScope')

  for (const error of scopeErrors) {
    if (
      !errors.some(
        (existing) => existing.field === error.field && existing.message === error.message,
      )
    ) {
      errors.push(error)
    }
  }

  return createValidationResult(errors)
}
