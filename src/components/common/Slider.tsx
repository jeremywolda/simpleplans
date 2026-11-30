import { useId } from 'react'

interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  formatValue?: (value: number) => string
  helperText?: string
  disabled?: boolean
  className?: string
}

function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  formatValue = (value) => value.toLocaleString('en-US'),
  helperText,
  disabled = false,
  className = '',
}: SliderProps) {
  const inputId = useId()
  const helperId = `${inputId}-helper`

  return (
    <div className={`space-y-3 ${className}`}>
      <label htmlFor={inputId} className="block font-display font-bold">
        {label}
      </label>

      <output htmlFor={inputId} className="block font-mono text-3xl font-bold" aria-live="off">
        {formatValue(value)}
      </output>

      <input
        id={inputId}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.valueAsNumber)}
        aria-valuetext={formatValue(value)}
        aria-describedby={helperText ? helperId : undefined}
        className="h-8 w-full cursor-pointer appearance-none bg-transparent disabled:cursor-not-allowed disabled:opacity-50
          [&::-webkit-slider-runnable-track]:h-3
          [&::-webkit-slider-runnable-track]:border-2
          [&::-webkit-slider-runnable-track]:border-ink
          [&::-webkit-slider-runnable-track]:bg-white
          [&::-webkit-slider-thumb]:-mt-2.5
          [&::-webkit-slider-thumb]:h-7
          [&::-webkit-slider-thumb]:w-6
          [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:border-2
          [&::-webkit-slider-thumb]:border-ink
          [&::-webkit-slider-thumb]:bg-lime
          [&::-webkit-slider-thumb]:shadow-brutal
          [&::-moz-range-track]:h-3
          [&::-moz-range-track]:border-2
          [&::-moz-range-track]:border-ink
          [&::-moz-range-track]:bg-white
          [&::-moz-range-thumb]:h-7
          [&::-moz-range-thumb]:w-6
          [&::-moz-range-thumb]:rounded-none
          [&::-moz-range-thumb]:border-2
          [&::-moz-range-thumb]:border-ink
          [&::-moz-range-thumb]:bg-lime
          [&::-moz-range-thumb]:shadow-brutal"
      />

      <div className="flex justify-between font-mono text-sm">
        <span>{formatValue(min)}</span>
        <span>{formatValue(max)}</span>
      </div>

      {helperText && (
        <p id={helperId} className="text-sm">
          {helperText}
        </p>
      )}
    </div>
  )
}

export default Slider
