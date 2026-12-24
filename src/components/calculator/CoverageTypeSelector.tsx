import type { CoverageType } from '../../types/calculator'
import ToggleGroup from '../common/ToggleGroup'

interface CoverageTypeSelectorProps {
  value: CoverageType
  onChange: (value: CoverageType) => void
}

const COVERAGE_OPTIONS: {
  value: CoverageType
  label: string
}[] = [
  { value: 'individual', label: 'Individual' },
  { value: 'family', label: 'Family' },
]

function CoverageTypeSelector({ value, onChange }: CoverageTypeSelectorProps) {
  return (
    <ToggleGroup
      label="Who are we covering?"
      options={COVERAGE_OPTIONS}
      value={value}
      onChange={(nextValue) => {
        if (nextValue === 'individual' || nextValue === 'family') {
          onChange(nextValue)
        }
      }}
      helperText={
        value === 'individual'
          ? "Just you? We'll keep the numbers focused on individual coverage."
          : "Covering the family? We'll need both individual and family limits."
      }
    />
  )
}

export default CoverageTypeSelector
