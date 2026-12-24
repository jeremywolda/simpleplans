import type { CalculatorMode } from '../../types/calculator'
import ToggleGroup from '../common/ToggleGroup'

interface CalculatorModeSelectorProps {
  value: CalculatorMode
  onChange: (value: CalculatorMode) => void
}

const MODE_OPTIONS: {
  value: CalculatorMode
  label: string
}[] = [
  { value: 'single', label: 'Model one plan' },
  { value: 'comparison', label: 'Compare two plans' },
]

function CalculatorModeSelector({ value, onChange }: CalculatorModeSelectorProps) {
  return (
    <ToggleGroup
      label="One plan or a showdown?"
      options={MODE_OPTIONS}
      value={value}
      onChange={(nextValue) => {
        if (nextValue === 'single' || nextValue === 'comparison') {
          onChange(nextValue)
        }
      }}
      helperText={
        value === 'single'
          ? 'Get a better idea of what your plan could actually cost you.'
          : 'Put two plans head-to-head and see how the numbers stack up.'
      }
    />
  )
}

export default CalculatorModeSelector
