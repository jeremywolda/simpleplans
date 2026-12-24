import { useId } from 'react'
import type { CoverageType, PaymentFrequency } from '../../types/calculator'
import type {
  CalculatorFormErrors,
  InsurancePlanFormField,
  InsurancePlanFormValues,
  PlanIdentifier,
} from '../../types/calculatorForm'
import Card from '../common/Card'
import TextInput from '../common/TextInput'
import SelectInput from '../common/SelectInput'

interface InsurancePlanFormProps {
  identifier: PlanIdentifier
  coverageType: CoverageType
  values: InsurancePlanFormValues
  errors: CalculatorFormErrors
  onChange: <Field extends InsurancePlanFormField>(
    field: Field,
    value: InsurancePlanFormValues[Field],
  ) => void
}

const PAYMENT_FREQUENCY_OPTIONS: {
  value: PaymentFrequency
  label: string
}[] = [
  { value: 'weekly', label: 'Weekly (52 payments per year)' },
  { value: 'biweekly', label: 'Every two weeks (26 payments per year)' },
  { value: 'semimonthly', label: 'Twice a month (24 payments per year)' },
  { value: 'monthly', label: 'Monthly (12 payments per year)' },
  { value: 'annually', label: 'Annually (1 payment per year)' },
]

function isPaymentFrequency(value: string): value is PaymentFrequency {
  return PAYMENT_FREQUENCY_OPTIONS.some((option) => option.value === value)
}

function InsurancePlanForm({
  identifier,
  coverageType,
  values,
  errors,
  onChange,
}: InsurancePlanFormProps) {
  const headingId = useId()
  const prefix = identifier === 'A' ? 'planA' : 'planB'
  const isFamilyCoverage = coverageType === 'family'

  function getFieldError(field: InsurancePlanFormField): string | undefined {
    return errors[`${prefix}.${field}`]
  }

  return (
    <Card variant={identifier === 'A' ? 'lavender' : 'coral'} className="min-w-0 space-y-6">
      <fieldset aria-labelledby={headingId} className="min-w-0 space-y-6">
        <legend id={headingId} className="font-display text-3xl font-bold uppercase">
          Plan {identifier}
        </legend>

        <p className="text-sm">
          Your Summary of Benefits and Coverage and enrollment materials are your cheat sheets.
          Let's put them to work.
        </p>

        <TextInput
          id={`${prefix}-name`}
          name={`${prefix}.name`}
          label="Plan name (optional)"
          value={values.name}
          placeholder="e.g. Premier PPO"
          onChange={(event) => onChange('name', event.target.value)}
          error={getFieldError('name')}
        />

        <div className="space-y-4 border-t-2 border-ink pt-6">
          <h3 className="font-display text-xl font-bold uppercase">Premium</h3>

          <TextInput
            id={`${prefix}-premium`}
            name={`${prefix}.premium`}
            label="Premium ($)"
            inputMode="decimal"
            value={values.premium}
            placeholder="e.g. 303.40"
            helperText="What you pay just to have insurance, whether you use it or not. Enter your cost per payment period."
            required
            onChange={(event) => onChange('premium', event.target.value)}
            error={getFieldError('premium')}
          />

          <SelectInput
            id={`${prefix}-paymentFrequency`}
            name={`${prefix}.paymentFrequency`}
            label="Payment frequency"
            options={PAYMENT_FREQUENCY_OPTIONS}
            value={values.paymentFrequency}
            helperText="How often are you paying for this thing?"
            required
            onChange={(event) => {
              const value = event.target.value

              if (isPaymentFrequency(value)) {
                onChange('paymentFrequency', value)
              }
            }}
            error={getFieldError('paymentFrequency')}
          />
        </div>

        <div className="space-y-4 border-t-2 border-ink pt-6">
          <h3 className="font-display text-xl font-bold uppercase">Deductibles</h3>

          <TextInput
            id={`${prefix}-individualDeductible`}
            name={`${prefix}.individualDeductible`}
            label="Individual deductible ($)"
            inputMode="decimal"
            value={values.individualDeductible}
            placeholder="e.g. 850"
            helperText="What one person generally pays for services subject to the deductible before insurance starts splitting those costs."
            required
            onChange={(event) => onChange('individualDeductible', event.target.value)}
            error={getFieldError('individualDeductible')}
          />

          {isFamilyCoverage && (
            <TextInput
              id={`${prefix}-familyDeductible`}
              name={`${prefix}.familyDeductible`}
              label="Family deductible ($)"
              inputMode="decimal"
              value={values.familyDeductible}
              placeholder="e.g. 1700"
              helperText="The deductible for the family as a whole. Because apparently one deductible wasn't complicated enough."
              required
              onChange={(event) => onChange('familyDeductible', event.target.value)}
              error={getFieldError('familyDeductible')}
            />
          )}
        </div>

        <div className="space-y-4 border-t-2 border-ink pt-6">
          <h3 className="font-display text-xl font-bold uppercase">Out-of-pocket maximums</h3>

          <TextInput
            id={`${prefix}-individualOutOfPocketMax`}
            name={`${prefix}.individualOutOfPocketMax`}
            label="Individual out-of-pocket maximum ($)"
            inputMode="decimal"
            value={values.individualOutOfPocketMax}
            placeholder="e.g. 3900"
            helperText="The annual limit on eligible in-network out-of-pocket costs for one person. Unfortunately, premiums don't count."
            required
            onChange={(event) => onChange('individualOutOfPocketMax', event.target.value)}
            error={getFieldError('individualOutOfPocketMax')}
          />

          {isFamilyCoverage && (
            <TextInput
              id={`${prefix}-familyOutOfPocketMax`}
              name={`${prefix}.familyOutOfPocketMax`}
              label="Family out-of-pocket maximum ($)"
              inputMode="decimal"
              value={values.familyOutOfPocketMax}
              placeholder="e.g. 7800"
              helperText="The annual limit on eligible in-network out-of-pocket costs for the covered family. Again, premiums don't count."
              required
              onChange={(event) => onChange('familyOutOfPocketMax', event.target.value)}
              error={getFieldError('familyOutOfPocketMax')}
            />
          )}
        </div>

        <div className="space-y-4 border-t-2 border-ink pt-6">
          <h3 className="font-display text-xl font-bold uppercase">Coinsurance</h3>

          <TextInput
            id={`${prefix}-coinsurance`}
            name={`${prefix}.coinsurance`}
            label="Coinsurance (%)"
            inputMode="decimal"
            value={values.coinsurance}
            placeholder="e.g. 20"
            helperText="Your percentage of eligible costs after meeting the applicable deductible. Make sure it's your share, not theirs."
            required
            onChange={(event) => onChange('coinsurance', event.target.value)}
            error={getFieldError('coinsurance')}
          />
        </div>
      </fieldset>
    </Card>
  )
}

export default InsurancePlanForm
