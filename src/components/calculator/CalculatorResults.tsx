import type { CalculatorResults as CalculatorResultsData } from '../../types/calculatorResults'
import type { ValidatedCalculatorInputs } from '../../utils/validateCalculatorForm'
import { formatCurrency } from '../../utils/formatCurrency'
import Callout from '../common/Callout'
import MedicalExpenseSlider from './MedicalExpenseSlider'
import PlanResultCard from './PlanResultCard'

interface CalculatorResultsProps {
  inputs: ValidatedCalculatorInputs
  results: CalculatorResultsData
  onMedicalExpensesChange: (value: number) => void
}

function CalculatorResults({ inputs, results, onMedicalExpensesChange }: CalculatorResultsProps) {
  const isComparison = results.mode === 'comparison'

  const scopeLabel =
    inputs.expenseScope === 'family' ? 'Combined family expenses' : 'One person’s expenses'

  const coverageLabel =
    inputs.planA.coverageType === 'family' ? 'Family coverage' : 'Individual coverage'

  if (inputs.mode !== results.mode) {
    return (
      <Callout variant="error">
        We couldn't match your calculation results to your plan information. Please submit your
        plans again.
      </Callout>
    )
  }

  const scaleMaximum =
    results.mode === 'comparison'
      ? Math.max(
          results.comparison.planA.premiumPlusOutOfPocketMax,
          results.comparison.planB.premiumPlusOutOfPocketMax,
        )
      : results.estimate.premiumPlusOutOfPocketMax

  return (
    <section
      aria-labelledby="calculator-results-heading"
      className="space-y-8 border-t-2 border-ink pt-10 md:pt-12"
    >
      <div className="max-w-3xl space-y-3">
        <p className="font-display text-sm font-bold uppercase tracking-wider">
          The results / Let's talk money
        </p>

        <h2
          id="calculator-results-heading"
          className="font-display text-4xl font-bold tracking-tight sm:text-5xl"
        >
          The financial damage.
        </h2>

        <p className="text-lg leading-relaxed">
          Here's what your insurance could cost you over the course of a year.
        </p>
      </div>

      <div className="border-2 border-ink bg-white p-5">
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold">
          <span>{coverageLabel}</span>
          <span>{scopeLabel}</span>
        </div>
      </div>

      <MedicalExpenseSlider value={results.medicalExpenses} onChange={onMedicalExpensesChange} />

      <div className="space-y-4">
        <p className="text-sm leading-relaxed">
          {isComparison
            ? 'Both cost bars use the same dollar scale, so you can compare their lengths directly.'
            : 'The cost bar shows your estimated annual cost relative to your annual premiums plus the applicable out-of-pocket maximum.'}
        </p>

        <div
          className={isComparison ? 'grid items-start gap-8 lg:grid-cols-2' : 'mx-auto max-w-3xl'}
        >
          <PlanResultCard
            identifier="A"
            plan={inputs.planA}
            estimate={results.mode === 'single' ? results.estimate : results.comparison.planA}
            expenseScope={inputs.expenseScope}
            scaleMaximum={scaleMaximum}
          />

          {inputs.mode === 'comparison' && results.mode === 'comparison' && (
            <PlanResultCard
              identifier="B"
              plan={inputs.planB}
              estimate={results.comparison.planB}
              expenseScope={inputs.expenseScope}
              scaleMaximum={scaleMaximum}
            />
          )}
        </div>
      </div>

      {inputs.mode === 'comparison' && results.mode === 'comparison' && (
        <div className="space-y-3 border-2 border-ink bg-white p-6 shadow-brutal">
          <h3 className="font-display text-2xl font-bold uppercase">How do they stack up?</h3>

          {results.comparison.lowerCostPlan === 'equal' ? (
            <p className="text-lg font-bold">
              Both plans have the same estimated annual cost at this expense level.
            </p>
          ) : (
            <>
              <p className="break-words text-lg font-bold">
                {results.comparison.lowerCostPlan === 'A'
                  ? `Plan A — ${inputs.planA.name}`
                  : `Plan B — ${inputs.planB.name}`}{' '}
                has the lower estimated annual cost.
              </p>

              <p className="break-words font-mono text-3xl font-bold">
                {formatCurrency(results.comparison.costDifference)}
              </p>

              <p className="text-sm">
                Estimated annual difference at the modeled medical expense level.
              </p>
            </>
          )}

          <p className="text-sm leading-relaxed">
            Lower costs in one scenario don't necessarily mean a plan will cost less in every
            scenario. Coverage, provider networks, prescriptions, and other benefits also matter.
          </p>
        </div>
      )}

      <Callout variant="info" title="A little fine print.">
        <div className="space-y-3 text-sm leading-relaxed">
          <p>
            These estimates use a simplified model of eligible, covered, in-network medical expenses
            subject to your deductible and coinsurance. Copays, employer account contributions, and
            other plan-specific cost-sharing rules are not included.
          </p>

          {inputs.planA.coverageType === 'family' && (
            <p>
              Family estimates use the selected individual or family limits and include the full
              family premium. They do not model how expenses are distributed among family members or
              how embedded deductibles work.
            </p>
          )}

          <p>We're doing math, not predicting the future. Your actual costs may vary.</p>
        </div>
      </Callout>
    </section>
  )
}

export default CalculatorResults
