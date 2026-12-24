import { useEffect, useId, useRef } from 'react'
import type { KeyboardEvent } from 'react'
import Button from '../common/Button'

interface ResetConfirmationProps {
  onConfirm: () => void
  onCancel: () => void
}

function ResetConfirmation({ onConfirm, onCancel }: ResetConfirmationProps) {
  const headingId = useId()
  const descriptionId = useId()

  const confirmationRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    confirmationRef.current?.focus()
  }, [])

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    if (event.key === 'Escape') {
      event.preventDefault()
      onCancel()
    }
  }

  return (
    <div
      ref={confirmationRef}
      role="group"
      tabIndex={-1}
      aria-labelledby={headingId}
      aria-describedby={descriptionId}
      onKeyDown={handleKeyDown}
      className="space-y-5 border-2 border-ink bg-golden p-6 text-left text-ink shadow-brutal"
    >
      <h3 id={headingId} className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
        Back to square one?
      </h3>

      <p id={descriptionId} className="leading-relaxed">
        This will clear all your plan information and calculation results. There's no undo button
        for this one.
      </p>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button type="button" variant="secondary" onClick={onCancel} className="w-full sm:w-auto">
          Keep my numbers
        </Button>

        <Button type="button" variant="primary" onClick={onConfirm} className="w-full sm:w-auto">
          Yes, start over
        </Button>
      </div>
    </div>
  )
}

export default ResetConfirmation
