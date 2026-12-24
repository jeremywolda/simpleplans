import type { ExpenseScope, InsurancePlan } from '../types/calculator'
import type {
  CalculatorFormErrors,
  CalculatorFormValues,
  PlanIdentifier,
} from '../types/calculatorForm'
import { validateInsurancePlan, validateExpenseScope } from '../engine/validation'
import type { ValidationError } from '../engine/validation'
import { normalizeInsurancePlan } from './normalizeInsurancePlan'

export type ValidatedCalculatorInputs =
  | {
      mode: 'single'
      expenseScope: ExpenseScope
      planA: InsurancePlan
    }
  | {
      mode: 'comparison'
      expenseScope: ExpenseScope
      planA: InsurancePlan
      planB: InsurancePlan
    }

export type CalculatorFormValidationResult =
  | {
      success: true
      data: ValidatedCalculatorInputs
    }
  | {
      success: false
      errors: CalculatorFormErrors
    }

type CalculatorErrorField = keyof CalculatorFormErrors

/**
 * Adds a validation message while preserving any
 * existing messages associated with the same field.
 */
function addError(
  errors: CalculatorFormErrors,
  field: CalculatorErrorField,
  message: string,
): void {
  const existingMessage = errors[field]

  errors[field] = existingMessage ? `${existingMessage} ${message}` : message
}

/**
 * Maps engine validation errors to the corresponding
 * calculator form fields.
 */
function collectPlanErrors(
  errors: CalculatorFormErrors,
  identifier: PlanIdentifier,
  validationErrors: ValidationError[],
): void {
  const prefix = identifier === 'A' ? 'planA' : 'planB'

  for (const error of validationErrors) {
    const field = error.field === 'coverageType' ? 'coverageType' : `${prefix}.${error.field}`

    addError(errors, field as CalculatorErrorField, error.message)
  }
}

/**
 * Normalizes and validates the active calculator inputs.
 *
 * Only visible and applicable plan information is
 * included in the resulting calculation snapshot.
 *
 * Financial business rules remain centralized
 * within the calculation engine.
 */
export function validateCalculatorForm(form: CalculatorFormValues): CalculatorFormValidationResult {
  const errors: CalculatorFormErrors = {}

  const planA = normalizeInsurancePlan(form.planA, form.coverageType, 'A')

  if (planA.success) {
    collectPlanErrors(errors, 'A', validateInsurancePlan(planA.data).errors)
  } else {
    Object.assign(errors, planA.errors)
  }

  const planB =
    form.mode === 'comparison'
      ? normalizeInsurancePlan(form.planB, form.coverageType, 'B')
      : undefined

  if (planB) {
    if (planB.success) {
      collectPlanErrors(errors, 'B', validateInsurancePlan(planB.data).errors)
    } else {
      Object.assign(errors, planB.errors)
    }
  }

  const scopeValidation = validateExpenseScope(form.coverageType, form.expenseScope)

  for (const error of scopeValidation.errors) {
    const field = error.field as CalculatorErrorField

    errors[field] = error.message
  }

  if (!planA.success || planB?.success === false || Object.keys(errors).length > 0) {
    return {
      success: false,
      errors,
    }
  }

  if (planB?.success) {
    return {
      success: true,
      data: {
        mode: 'comparison',
        expenseScope: form.expenseScope,
        planA: planA.data,
        planB: planB.data,
      },
    }
  }

  return {
    success: true,
    data: {
      mode: 'single',
      expenseScope: form.expenseScope,
      planA: planA.data,
    },
  }
}
