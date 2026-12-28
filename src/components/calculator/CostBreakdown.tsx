import { formatCurrency } from '../../utils/formatCurrency'

interface CostBreakdownProps {
  planName: string
  annualPremium: number
  estimatedMedicalCost: number
  scaleMaximum?: number
  className?: string
}

function CostBreakdown({
  planName,
  annualPremium,
  estimatedMedicalCost,
  scaleMaximum,
  className = '',
}: CostBreakdownProps) {
  const total = annualPremium + estimatedMedicalCost
  const effectiveMaximum = Math.max(scaleMaximum ?? total, total)

  const premiumPercentage = effectiveMaximum > 0 ? (annualPremium / effectiveMaximum) * 100 : 0

  const medicalPercentage =
    effectiveMaximum > 0 ? (estimatedMedicalCost / effectiveMaximum) * 100 : 0

  return (
    <div
      className={`space-y-5 border-2 border-ink bg-ink p-6 text-cream shadow-brutal ${className}`}
    >
      <p className="font-display text-sm font-bold uppercase text-lime">
        The damage / Estimated annual cost
      </p>

      <h3 className="break-words text-2xl">{planName}</h3>

      <p className="break-words font-mono text-3xl font-bold sm:text-4xl">
        {formatCurrency(total)}
      </p>

      <div className="space-y-2">
        <div className="flex h-8 w-full overflow-hidden border-2 border-cream" aria-hidden="true">
          <div
            className="bg-lime motion-safe:transition-all"
            style={{ width: `${premiumPercentage}%` }}
          />

          <div
            className="bg-lavender motion-safe:transition-all"
            style={{ width: `${medicalPercentage}%` }}
          />
        </div>

        {scaleMaximum !== undefined && (
          <div className="flex flex-wrap justify-between gap-2 font-mono text-xs">
            <span>{formatCurrency(0)}</span>
            <span>{formatCurrency(effectiveMaximum)}</span>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="h-3 w-3 shrink-0 bg-lime" />
            <span>Annual premiums</span>
          </div>

          <span className="font-mono font-bold">{formatCurrency(annualPremium)}</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="h-3 w-3 shrink-0 bg-lavender" />
            <span>Estimated out-of-pocket medical costs</span>
          </div>

          <span className="font-mono font-bold">{formatCurrency(estimatedMedicalCost)}</span>
        </div>
      </div>

      <p className="border-t border-cream/30 pt-4 text-sm">
        An estimate, not a crystal ball. Your actual costs may vary.
      </p>
    </div>
  )
}

export default CostBreakdown
