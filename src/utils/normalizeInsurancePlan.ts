import type { CoverageType, InsurancePlan } from '../types/calculator'
import type {
  CalculatorFormErrors,
  InsurancePlanFormField,
  InsurancePlanFormValues,
  PlanIdentifier,
} from '../types/calculatorForm'
import { parseCoinsuranceInput, parseMoneyInput } from './parseCalculatorInput'
import type { InputParseResult } from './parseCalculatorInput'

export type PlanNormalizationResult =
  { success: true; data: InsurancePlan } | { success: false; errors: CalculatorFormErrors }

/**
 * Converts raw insurance plan form values into
 * normalized calculation engine inputs.
 *
 * Collects field-specific parsing errors and excludes
 * family-specific values when coverage is individual.
 *
 * Business-rule validation remains the responsibility
 * of the calculation engine.
 */
export function normalizeInsurancePlan(
  form: InsurancePlanFormValues,
  coverageType: CoverageType,
  identifier: PlanIdentifier,
): PlanNormalizationResult {
  const errors: CalculatorFormErrors = {}

  const prefix = identifier === 'A' ? 'planA' : 'planB'

  function collectError(field: InsurancePlanFormField, result: InputParseResult): void {
    if (!result.success) {
      errors[`${prefix}.${field}`] = result.error
    }
  }

  const premium = parseMoneyInput(form.premium)

  const individualDeductible = parseMoneyInput(form.individualDeductible)

  const individualOutOfPocketMax = parseMoneyInput(form.individualOutOfPocketMax)

  const coinsurance = parseCoinsuranceInput(form.coinsurance)

  collectError('premium', premium)
  collectError('individualDeductible', individualDeductible)
  collectError('individualOutOfPocketMax', individualOutOfPocketMax)
  collectError('coinsurance', coinsurance)

  const familyDeductible =
    coverageType === 'family' ? parseMoneyInput(form.familyDeductible) : undefined

  const familyOutOfPocketMax =
    coverageType === 'family' ? parseMoneyInput(form.familyOutOfPocketMax) : undefined

  if (familyDeductible) {
    collectError('familyDeductible', familyDeductible)
  }

  if (familyOutOfPocketMax) {
    collectError('familyOutOfPocketMax', familyOutOfPocketMax)
  }

  if (
    !premium.success ||
    !individualDeductible.success ||
    !individualOutOfPocketMax.success ||
    !coinsurance.success ||
    familyDeductible?.success === false ||
    familyOutOfPocketMax?.success === false
  ) {
    return {
      success: false,
      errors,
    }
  }

  const plan: InsurancePlan = {
    name: form.name.trim() || `Plan ${identifier}`,
    coverageType,
    premium: premium.value,
    paymentFrequency: form.paymentFrequency,
    individualDeductible: individualDeductible.value,
    individualOutOfPocketMax: individualOutOfPocketMax.value,
    coinsurance: coinsurance.value,
  }

  if (familyDeductible?.success) {
    plan.familyDeductible = familyDeductible.value
  }

  if (familyOutOfPocketMax?.success) {
    plan.familyOutOfPocketMax = familyOutOfPocketMax.value
  }

  return {
    success: true,
    data: plan,
  }
}
