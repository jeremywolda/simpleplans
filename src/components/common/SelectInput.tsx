import { useId } from 'react'
import type { ComponentPropsWithoutRef } from 'react'

interface SelectOption {
  value: string
  label: string
}

interface SelectInputProps extends ComponentPropsWithoutRef<'select'> {
  label: string
  options: SelectOption[]
  helperText?: string
  error?: string
}

function SelectInput({
  label,
  options,
  helperText,
  error,
  id,
  className = '',
  ...props
}: SelectInputProps) {
  const generatedId = useId()
  const selectId = id ?? generatedId
  const helperId = `${selectId}-helper`
  const errorId = `${selectId}-error`

  const describedBy =
    [helperText ? helperId : undefined, error ? errorId : undefined].filter(Boolean).join(' ') ||
    undefined

  const baseStyles =
    'w-full border-2 bg-white px-4 py-3 text-ink font-sans cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'

  const borderStyles = error ? 'border-coral' : 'border-ink'

  return (
    <div className="space-y-2">
      <label htmlFor={selectId} className="block font-display font-bold">
        {label}
      </label>

      <select
        {...props}
        id={selectId}
        className={`${baseStyles} ${borderStyles} ${className}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {helperText && (
        <p id={helperId} className="text-sm">
          {helperText}
        </p>
      )}

      {error && (
        <p id={errorId} className="text-sm font-bold">
          <span aria-hidden="true">! </span>
          {error}
        </p>
      )}
    </div>
  )
}

export default SelectInput
