import { useId } from 'react'

interface ToggleOption {
  value: string
  label: string
}

interface ToggleGroupProps {
  label: string
  options: ToggleOption[]
  value: string
  onChange: (value: string) => void
  helperText?: string
  disabled?: boolean
  className?: string
}

function ToggleGroup({
  label,
  options,
  value,
  onChange,
  helperText,
  disabled = false,
  className = '',
}: ToggleGroupProps) {
  const groupId = useId()
  const helperId = `${groupId}-helper`

  return (
    <fieldset
      disabled={disabled}
      aria-describedby={helperText ? helperId : undefined}
      className={`min-w-0 space-y-2 disabled:opacity-50 ${className}`}
    >
      <legend className="font-display font-bold">{label}</legend>

      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option.value} className="relative flex-1">
            <input
              type="radio"
              name={groupId}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="peer sr-only"
            />

            <span className="flex h-full min-h-12 cursor-pointer items-center justify-center border-2 border-ink bg-white px-4 py-3 text-center font-display font-bold uppercase text-ink peer-checked:bg-lime peer-checked:shadow-brutal peer-focus-visible:outline-3 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ink peer-disabled:cursor-not-allowed">
              {option.label}
            </span>
          </label>
        ))}
      </div>

      {helperText && (
        <p id={helperId} className="text-sm">
          {helperText}
        </p>
      )}
    </fieldset>
  )
}

export default ToggleGroup
