import type { ExpenseScope } from '../../types/calculator'
import ToggleGroup from '../common/ToggleGroup'
import Callout from '../common/Callout'

interface ExpenseScopeSelectorProps {
  value: ExpenseScope
  onChange: (value: ExpenseScope) => void
}

const EXPENSE_SCOPE_OPTIONS: {
  value: ExpenseScope
  label: string
}[] = [
  { value: 'individual', label: 'One person' },
  { value: 'family', label: 'The whole family' },
]

function ExpenseScopeSelector({ value, onChange }: ExpenseScopeSelectorProps) {
  return (
    <div className="space-y-4">
      <ToggleGroup
        label="Whose medical bills are we talking about?"
        options={EXPENSE_SCOPE_OPTIONS}
        value={value}
        onChange={(nextValue) => {
          if (nextValue === 'individual' || nextValue === 'family') {
            onChange(nextValue)
          }
        }}
        helperText={
          value === 'individual'
            ? "Model one person's medical expenses while keeping the full family premium."
            : 'Model combined household expenses using the family deductible and out-of-pocket maximum.'
        }
      />

      <Callout variant="info" title="Because family insurance wasn't complicated enough.">
        <p className="text-sm leading-relaxed">
          Family plans can handle deductibles and out-of-pocket limits differently. This calculator
          uses a simplified model based on the individual or family limits you enter. It does not
          model how expenses are distributed among family members or how embedded deductibles work.
        </p>
      </Callout>
    </div>
  )
}

export default ExpenseScopeSelector
