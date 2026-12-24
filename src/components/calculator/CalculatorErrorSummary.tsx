import type { CalculatorFormErrors, InsurancePlanFormField } from '../../types/calculatorForm'
import Callout from '../common/Callout'

interface CalculatorErrorSummaryProps {
  errors: CalculatorFormErrors
}

const FIELD_LABELS: Record<InsurancePlanFormField, string> = {
  name: 'Plan name',
  premium: 'Premium',
  paymentFrequency: 'Payment frequency',
  individualDeductible: 'Individual deductible',
  familyDeductible: 'Family deductible',
  individualOutOfPocketMax: 'Individual out-of-pocket maximum',
  familyOutOfPocketMax: 'Family out-of-pocket maximum',
  coinsurance: 'Coinsurance',
}

function isPlanField(field: string): field is InsurancePlanFormField {
  return Object.prototype.hasOwnProperty.call(FIELD_LABELS, field)
}

function getErrorDetails(field: string): {
  label: string
  inputId?: string
} {
  const [planKey, fieldName] = field.split('.')

  if ((planKey === 'planA' || planKey === 'planB') && isPlanField(fieldName)) {
    const planLabel = planKey === 'planA' ? 'Plan A' : 'Plan B'

    return {
      label: `${planLabel} — ${FIELD_LABELS[fieldName]}`,
      inputId: `${planKey}-${fieldName}`,
    }
  }

  switch (field) {
    case 'coverageType':
      return { label: 'Coverage type' }

    case 'expenseScope':
      return { label: 'Expense scope' }

    case 'medicalExpenses':
      return { label: 'Medical expenses' }

    default:
      return { label: 'Calculator input' }
  }
}

function CalculatorErrorSummary({ errors }: CalculatorErrorSummaryProps) {
  const entries = Object.entries(errors)

  if (entries.length === 0) {
    return null
  }

  return (
    <Callout
      variant="error"
      title="Something doesn't add up."
      role="region"
      aria-label="Calculator validation errors"
    >
      <div className="space-y-3">
        <p>
          A few numbers need another look before we can do the math. Check the following fields and
          try again.
        </p>

        <ul className="list-disc space-y-2 pl-5 text-sm">
          {entries.map(([field, message]) => {
            const { label, inputId } = getErrorDetails(field)

            return (
              <li key={field}>
                {inputId ? (
                  <a
                    href={`#${inputId}`}
                    className="font-bold underline underline-offset-2"
                    onClick={(event) => {
                      const input = document.getElementById(inputId)

                      if (input) {
                        event.preventDefault()
                        input.focus()
                      }
                    }}
                  >
                    {label}
                  </a>
                ) : (
                  <span className="font-bold">{label}</span>
                )}
                {': '}
                {message}
              </li>
            )
          })}
        </ul>
      </div>
    </Callout>
  )
}

export default CalculatorErrorSummary
