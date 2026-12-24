import { useState } from 'react'
import type { CalculatorMode, CoverageType, ExpenseScope } from '../types/calculator'
import type {
  CalculatorFormErrors,
  CalculatorFormValues,
  InsurancePlanFormField,
  InsurancePlanFormValues,
  PlanIdentifier,
} from '../types/calculatorForm'
import { createInitialCalculatorForm } from '../utils/calculatorFormDefaults'
import { validateCalculatorForm } from '../utils/validateCalculatorForm'
import type {
  CalculatorFormValidationResult,
  ValidatedCalculatorInputs,
} from '../utils/validateCalculatorForm'
import { calculateCalculatorResults } from '../utils/calculateCalculatorResults'
import { MEDICAL_EXPENSE_CONFIG } from '../config/calculator'

export function useCalculator() {
  const [form, setForm] = useState<CalculatorFormValues>(createInitialCalculatorForm)

  const [errors, setErrors] = useState<CalculatorFormErrors>({})

  const [submittedInputs, setSubmittedInputs] = useState<ValidatedCalculatorInputs | null>(null)

  const [medicalExpenses, setMedicalExpenses] = useState<number>(MEDICAL_EXPENSE_CONFIG.initial)

  const isComparisonMode = form.mode === 'comparison'
  const isFamilyCoverage = form.coverageType === 'family'

  const calculation = submittedInputs
    ? calculateCalculatorResults(submittedInputs, medicalExpenses)
    : null

  const results = calculation?.success ? calculation.data : null

  const calculationErrors = calculation && !calculation.success ? calculation.errors : []

  function invalidateSubmission(): void {
    setSubmittedInputs(null)
    setMedicalExpenses(MEDICAL_EXPENSE_CONFIG.initial)
  }

  function clearErrors(): void {
    setErrors({})
  }

  function resetCalculator(): void {
    setForm(createInitialCalculatorForm())
    clearErrors()
    invalidateSubmission()
  }

  function updateMode(mode: CalculatorMode): void {
    setForm((previousForm) => ({
      ...previousForm,
      mode,
    }))

    clearErrors()
    invalidateSubmission()
  }

  function updateCoverageType(coverageType: CoverageType): void {
    setForm((previousForm) => ({
      ...previousForm,
      coverageType,
      expenseScope: coverageType === 'individual' ? 'individual' : previousForm.expenseScope,
    }))

    clearErrors()
    invalidateSubmission()
  }

  function updateExpenseScope(expenseScope: ExpenseScope): void {
    setForm((previousForm) => ({
      ...previousForm,
      expenseScope: previousForm.coverageType === 'individual' ? 'individual' : expenseScope,
    }))

    clearErrors()
    invalidateSubmission()
  }

  function updatePlan<Field extends InsurancePlanFormField>(
    identifier: PlanIdentifier,
    field: Field,
    value: InsurancePlanFormValues[Field],
  ): void {
    const planKey = identifier === 'A' ? 'planA' : 'planB'

    setForm((previousForm) => ({
      ...previousForm,
      [planKey]: {
        ...previousForm[planKey],
        [field]: value,
      },
    }))

    setErrors((previousErrors) => {
      const nextErrors = { ...previousErrors }

      const relatedFields: InsurancePlanFormField[] =
        field === 'premium' || field === 'paymentFrequency'
          ? ['premium', 'paymentFrequency', 'individualOutOfPocketMax', 'familyOutOfPocketMax']
          : field === 'individualDeductible' ||
              field === 'familyDeductible' ||
              field === 'individualOutOfPocketMax' ||
              field === 'familyOutOfPocketMax'
            ? [
                'individualDeductible',
                'familyDeductible',
                'individualOutOfPocketMax',
                'familyOutOfPocketMax',
              ]
            : [field]

      for (const relatedField of relatedFields) {
        delete nextErrors[`${planKey}.${relatedField}`]
      }

      return nextErrors
    })

    invalidateSubmission()
  }

  function updateMedicalExpenses(value: number): void {
    if (!submittedInputs || !Number.isSafeInteger(value)) {
      return
    }

    const { minimum, maximum, step } = MEDICAL_EXPENSE_CONFIG

    if (value < minimum || value > maximum || (value - minimum) % step !== 0) {
      return
    }

    setMedicalExpenses(value)
  }

  function submitForm(): CalculatorFormValidationResult {
    const result = validateCalculatorForm(form)

    if (!result.success) {
      setErrors(result.errors)
      invalidateSubmission()

      return result
    }

    clearErrors()
    setMedicalExpenses(MEDICAL_EXPENSE_CONFIG.initial)
    setSubmittedInputs(result.data)

    return result
  }

  return {
    form,
    errors,
    submittedInputs,
    medicalExpenses,
    results,
    calculationErrors,
    isComparisonMode,
    isFamilyCoverage,
    updateMode,
    updateCoverageType,
    updateExpenseScope,
    updatePlan,
    updateMedicalExpenses,
    resetCalculator,
    submitForm,
  }
}
