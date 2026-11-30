interface CostBreakdownProps {
  planName: string
  annualPremium: number
  estimatedMedicalCost: number
  className?: string
}

function CostBreakdown({
  planName,
  annualPremium,
  estimatedMedicalCost,
  className = '',
}: CostBreakdownProps) {
  const total = annualPremium + estimatedMedicalCost

  const premiumPercentage = total > 0 ? (annualPremium / total) * 100 : 0

  const medicalPercentage = total > 0 ? (estimatedMedicalCost / total) * 100 : 0

  const formatCurrency = (cents: number) =>
    (cents / 100).toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
    })

  return (
    <div
      className={`space-y-5 border-2 border-ink bg-ink p-6 text-cream shadow-brutal ${className}`}
    >
      <p className="font-display text-sm font-bold uppercase text-lime">
        The damage / Estimated annual cost
      </p>

      <h3 className="text-2xl">{planName}</h3>

      <p className="break-words font-mono text-3xl font-bold sm:text-4xl">
        {formatCurrency(total)}
      </p>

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

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 shrink-0 bg-lime" aria-hidden="true" />
            <span>Annual premiums</span>
          </div>

          <span className="font-mono font-bold">{formatCurrency(annualPremium)}</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 shrink-0 bg-lavender" aria-hidden="true" />
            <span>Estimated medical costs</span>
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
