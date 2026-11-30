import { useId } from 'react'
import type { ComponentPropsWithoutRef } from 'react'

interface TextInputProps extends ComponentPropsWithoutRef<'input'> {
  label: string
  helperText?: string
  error?: string
}

function TextInput({
  label,
  helperText,
  error,
  id,
  type = 'text',
  className = '',
  ...props
}: TextInputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const helperId = `${inputId}-helper`
  const errorId = `${inputId}-error`

  const describedBy =
    [helperText ? helperId : undefined, error ? errorId : undefined].filter(Boolean).join(' ') ||
    undefined

  const baseStyles =
    'w-full border-2 bg-white px-4 py-3 text-ink font-sans disabled:opacity-50 disabled:cursor-not-allowed'

  const borderStyles = error ? 'border-coral' : 'border-ink'

  return (
    <div className="space-y-2">
      <label htmlFor={inputId} className="block font-display font-bold">
        {label}
      </label>

      <input
        {...props}
        id={inputId}
        type={type}
        className={`${baseStyles} ${borderStyles} ${className}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
      />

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

export default TextInput
