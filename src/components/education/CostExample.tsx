import Card from '../common/Card'
import Callout from '../common/Callout'
import Doodle from '../common/Doodle'
import SourceLinks from '../common/SourceLinks'
import PageContainer from '../layout/PageContainer'

const allowedCost = 1000
const remainingDeductible = 500
const coinsuranceRate = 0.2

const deductiblePayment = Math.min(allowedCost, remainingDeductible)

const remainingCost = allowedCost - deductiblePayment
const coinsurancePayment = remainingCost * coinsuranceRate
const patientPayment = deductiblePayment + coinsurancePayment
const insurancePayment = allowedCost - patientPayment

const patientPercentage = (patientPayment / allowedCost) * 100
const insurancePercentage = (insurancePayment / allowedCost) * 100

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

function formatCurrency(amount: number) {
  return currencyFormatter.format(amount)
}

const exampleDetails = [
  {
    label: 'Allowed medical cost',
    value: formatCurrency(allowedCost),
  },
  {
    label: 'Remaining deductible',
    value: formatCurrency(remainingDeductible),
  },
  {
    label: 'Your coinsurance',
    value: `${coinsuranceRate * 100}%`,
  },
  {
    label: 'Insurance coinsurance share',
    value: `${(1 - coinsuranceRate) * 100}%`,
  },
]

const steps = [
  {
    number: '01',
    title: 'Meet your deductible.',
    description: `You pay the first ${formatCurrency(deductiblePayment)} to satisfy your remaining deductible.`,
  },
  {
    number: '02',
    title: 'Split the remaining cost.',
    description: `That leaves ${formatCurrency(remainingCost)}. With ${coinsuranceRate * 100}% coinsurance, you pay another ${formatCurrency(coinsurancePayment)} and insurance pays ${formatCurrency(insurancePayment)}.`,
  },
  {
    number: '03',
    title: 'Add it all up.',
    description: `Your ${formatCurrency(deductiblePayment)} deductible payment plus ${formatCurrency(coinsurancePayment)} in coinsurance brings your total to ${formatCurrency(patientPayment)}.`,
  },
]

function CostExample() {
  return (
    <section aria-labelledby="cost-example-heading" className="border-y-2 border-ink bg-golden">
      <PageContainer size="wide">
        <div className="space-y-10 py-16 md:py-24">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Doodle variant="lightning" className="h-6 w-6 fill-ink text-ink" />

              <p className="font-mono text-xs font-bold uppercase sm:text-sm">
                Putting it all together
              </p>
            </div>

            <h2 id="cost-example-heading" className="max-w-3xl text-4xl tracking-tight md:text-5xl">
              Okay, but how does it all work together?
            </h2>

            <p className="max-w-2xl text-lg leading-relaxed">
              Let's pretend you've received a medical bill. Your insurance plan recognizes{' '}
              {formatCurrency(allowedCost)} as the cost of your care. This is called the allowed
              amount. Here's how your deductible and coinsurance might determine what you actually
              owe.
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {exampleDetails.map((detail) => (
              <Card key={detail.label} className="space-y-2">
                <dt className="text-sm font-medium">{detail.label}</dt>

                <dd className="font-display text-2xl font-bold tracking-tight sm:text-4xl">
                  {detail.value}
                </dd>
              </Card>
            ))}
          </dl>

          <div className="grid items-start gap-6 lg:grid-cols-2">
            <Card className="space-y-6">
              <ol className="space-y-6">
                {steps.map((step) => (
                  <li key={step.number} className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className="shrink-0 bg-ink px-3 py-2 font-mono text-sm font-bold text-golden"
                    >
                      {step.number}
                    </span>

                    <div className="space-y-2">
                      <h3 className="text-xl tracking-tight">{step.title}</h3>

                      <p className="leading-relaxed">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Card>

            <div className="space-y-6 border-2 border-ink bg-ink p-6 text-cream shadow-brutal-lg">
              <p className="font-mono text-xs font-bold uppercase">The final damage</p>

              <dl className="grid grid-cols-2 gap-4">
                <div>
                  <dt className="text-sm">You pay</dt>
                  <dd className="font-display text-4xl font-bold text-coral">
                    {formatCurrency(patientPayment)}
                  </dd>
                </div>

                <div className="text-right">
                  <dt className="text-sm">Insurance pays</dt>
                  <dd className="font-display text-4xl font-bold text-lavender">
                    {formatCurrency(insurancePayment)}
                  </dd>
                </div>
              </dl>

              <div aria-hidden="true" className="flex h-12 overflow-hidden border-2 border-cream">
                <div
                  className="flex items-center justify-center bg-coral font-mono text-sm font-bold text-ink"
                  style={{ width: `${patientPercentage}%` }}
                >
                  {patientPercentage}%
                </div>

                <div
                  className="flex items-center justify-center bg-lavender font-mono text-sm font-bold text-ink"
                  style={{ width: `${insurancePercentage}%` }}
                >
                  {insurancePercentage}%
                </div>
              </div>

              <p className="text-sm leading-relaxed">
                Your share includes both your remaining deductible and your coinsurance payment.
              </p>
            </div>
          </div>

          <Callout variant="info" title="A few assumptions.">
            <p className="leading-relaxed">
              In this example, your care is covered and in-network, your deductible and coinsurance
              apply, and there's no copay. You also have at least {formatCurrency(patientPayment)}{' '}
              left before reaching your out-of-pocket maximum. Your actual costs depend on your
              specific insurance plan. We're not including premiums in this example.
            </p>
          </Callout>

          <SourceLinks
            sourceIds={[
              'healthcare-gov-deductible',
              'healthcare-gov-coinsurance',
              'healthcare-gov-out-of-pocket-maximum',
            ]}
          />
        </div>
      </PageContainer>
    </section>
  )
}

export default CostExample
