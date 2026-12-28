import type { ExpenseScope, InsurancePlan, PlanEstimate } from '../../types/calculator'
import type { PlanIdentifier } from '../../types/calculatorForm'
import { getExpenseLimits } from '../../engine/planCalculator'
import { formatCurrency } from '../../utils/formatCurrency'
import Card from '../common/Card'
import CostBreakdown from './CostBreakdown'

interface PlanResultCardProps {
  identifier: PlanIdentifier
  plan: InsurancePlan
  estimate: PlanEstimate
  expenseScope: ExpenseScope
  scaleMaximum?: number
}

function PlanResultCard({
  identifier,
  plan,
  estimate,
  expenseScope,
  scaleMaximum,
}: PlanResultCardProps) {
  const limits = getExpenseLimits(plan, expenseScope)

  const details = [
    {
      label: 'Applicable deductible',
      value: formatCurrency(limits.deductible),
    },
    {
      label: 'Applicable out-of-pocket maximum',
      value: formatCurrency(limits.outOfPocketMax),
    },
    {
      label: 'Coinsurance',
      value: `${plan.coinsurance}%`,
    },
  ]

  return (
    <div className="min-w-0 space-y-4">
      <CostBreakdown
        planName={`Plan ${identifier} — ${plan.name}`}
        annualPremium={estimate.annualPremium}
        estimatedMedicalCost={estimate.estimatedMedicalCost}
        scaleMaximum={scaleMaximum}
      />

      <Card variant={identifier === 'A' ? 'lavender' : 'coral'} className="min-w-0 space-y-5">
        <h4 className="font-display text-xl font-bold uppercase">The plan details</h4>

        <dl className="space-y-4">
          {details.map(({ label, value }) => (
            <div key={label} className="flex flex-wrap items-baseline justify-between gap-2">
              <dt className="text-sm">{label}</dt>

              <dd className="break-all font-mono font-bold">{value}</dd>
            </div>
          ))}

          <div className="space-y-2 border-t-2 border-ink pt-4">
            <dt className="font-display font-bold">
              Annual premium + applicable out-of-pocket maximum
            </dt>

            <dd className="break-words font-mono text-2xl font-bold">
              {formatCurrency(estimate.premiumPlusOutOfPocketMax)}
            </dd>
          </div>
        </dl>

        <p className="text-sm leading-relaxed">
          This benchmark combines your annual premiums with the applicable out-of-pocket limit. It
          is not an absolute maximum on all healthcare spending.
        </p>
      </Card>
    </div>
  )
}

export default PlanResultCard
