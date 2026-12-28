import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import CalculatorHero from '../components/calculator/CalculatorHero'
import CalculatorModeSelector from '../components/calculator/CalculatorModeSelector'
import CoverageTypeSelector from '../components/calculator/CoverageTypeSelector'
import ExpenseScopeSelector from '../components/calculator/ExpenseScopeSelector'
import InsurancePlanForm from '../components/calculator/InsurancePlanForm'
import CalculatorErrorSummary from '../components/calculator/CalculatorErrorSummary'
import CalculatorResults from '../components/calculator/CalculatorResults'
import ResetConfirmation from '../components/calculator/ResetConfirmation'
import PageContainer from '../components/layout/PageContainer'
import Button from '../components/common/Button'
import Callout from '../components/common/Callout'
import { useCalculator } from '../hooks/useCalculator'

function CalculatorPage() {
  const {
    form,
    errors,
    submittedInputs,
    results,
    calculationErrors,
    isComparisonMode,
    isFamilyCoverage,
    updateMode,
    updateCoverageType,
    updateExpenseScope,
    updatePlan,
    updateMedicalExpenses,
    resetCalculator,
    submitForm,
  } = useCalculator()

  const [showResetConfirmation, setShowResetConfirmation] = useState(false)

  const calculatorHeadingRef = useRef<HTMLHeadingElement>(null)

  const errorSummaryRef = useRef<HTMLDivElement>(null)
  const resultsRef = useRef<HTMLDivElement>(null)
  const resetControlsRef = useRef<HTMLDivElement>(null)

  const hasErrors = Object.keys(errors).length > 0

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()

    setShowResetConfirmation(false)

    const result = submitForm()

    requestAnimationFrame(() => {
      if (!result.success) {
        errorSummaryRef.current?.focus()
      } else {
        resultsRef.current?.focus()
      }
    })
  }

  function handleResetRequest(): void {
    setShowResetConfirmation(true)
  }

  function handleResetCancel(): void {
    setShowResetConfirmation(false)

    requestAnimationFrame(() => {
      resetControlsRef.current?.querySelector<HTMLButtonElement>('button')?.focus()
    })
  }

  function handleResetConfirm(): void {
    resetCalculator()
    setShowResetConfirmation(false)

    requestAnimationFrame(() => {
      calculatorHeadingRef.current?.focus()
    })
  }

  return (
    <>
      <CalculatorHero />

      <section aria-labelledby="calculator-heading" className="bg-cream py-12 md:py-16">
        <PageContainer size="wide" className="space-y-8">
          <div className="max-w-3xl space-y-3">
            <h2
              ref={calculatorHeadingRef}
              id="calculator-heading"
              tabIndex={-1}
              className="scroll-mt-6 font-display text-4xl font-bold tracking-tight sm:text-5xl"
            >
              Alright, let's talk numbers.
            </h2>

            <p className="text-lg leading-relaxed">
              Dig up those insurance documents. Somewhere in that mountain of fine print are the
              numbers we need.
            </p>

            <p className="leading-relaxed">
              Not sure what something means? We've got you covered in{' '}
              <Link
                to="/insurance-101"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline decoration-2 underline-offset-4"
              >
                Health Insurance 101 (opens in a new tab)
              </Link>
              .
            </p>
          </div>

          <form
            noValidate
            onSubmit={handleSubmit}
            aria-labelledby="calculator-heading"
            className="space-y-8"
          >
            {hasErrors && (
              <div
                ref={errorSummaryRef}
                tabIndex={-1}
                role="group"
                aria-label="Something doesn't add up. Review your validation errors."
                className="scroll-mt-6"
              >
                <CalculatorErrorSummary errors={errors} />
              </div>
            )}

            <div className="space-y-6 border-y-2 border-ink py-6">
              <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
                <CalculatorModeSelector value={form.mode} onChange={updateMode} />

                <CoverageTypeSelector value={form.coverageType} onChange={updateCoverageType} />
              </div>

              {isFamilyCoverage && (
                <div className="max-w-3xl border-t-2 border-ink pt-6">
                  <ExpenseScopeSelector value={form.expenseScope} onChange={updateExpenseScope} />
                </div>
              )}
            </div>

            <div
              className={
                isComparisonMode ? 'grid items-start gap-8 lg:grid-cols-2' : 'mx-auto max-w-3xl'
              }
            >
              <InsurancePlanForm
                key="planA"
                identifier="A"
                coverageType={form.coverageType}
                values={form.planA}
                errors={errors}
                onChange={(field, value) => updatePlan('A', field, value)}
              />

              {isComparisonMode && (
                <InsurancePlanForm
                  key="planB"
                  identifier="B"
                  coverageType={form.coverageType}
                  values={form.planB}
                  errors={errors}
                  onChange={(field, value) => updatePlan('B', field, value)}
                />
              )}
            </div>

            <div className="mx-auto max-w-3xl space-y-5 text-center">
              <div className="flex flex-col justify-center gap-4 sm:flex-row sm:flex-wrap">
                <Button
                  type="submit"
                  variant="primary"
                  className="w-full px-8 py-4 text-xl sm:w-auto"
                >
                  Crunch the numbers
                </Button>

                <div ref={resetControlsRef}>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={handleResetRequest}
                    disabled={showResetConfirmation}
                    aria-expanded={showResetConfirmation}
                    className="h-full w-full px-8 py-4 text-xl sm:w-auto"
                  >
                    Start over
                  </Button>
                </div>
              </div>

              {showResetConfirmation && (
                <ResetConfirmation onConfirm={handleResetConfirm} onCancel={handleResetCancel} />
              )}

              <p className="text-sm">
                No personal information required. Your plan details stay in your browser.
              </p>
            </div>
          </form>

          {submittedInputs && (
            <div
              ref={resultsRef}
              tabIndex={-1}
              role="group"
              aria-label={results ? 'Your calculator results' : 'Calculation error'}
              className="scroll-mt-6"
            >
              {calculationErrors.length > 0 && (
                <Callout variant="error" title="We couldn't crunch those numbers.">
                  <p>
                    Something went wrong while calculating your estimate. Please review your plan
                    information and try again.
                  </p>
                </Callout>
              )}

              {results && (
                <CalculatorResults
                  inputs={submittedInputs}
                  results={results}
                  onMedicalExpensesChange={updateMedicalExpenses}
                />
              )}
            </div>
          )}
        </PageContainer>
      </section>
    </>
  )
}

export default CalculatorPage
