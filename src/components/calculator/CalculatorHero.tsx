import calculatorIllustration from '../../assets/illustrations/calculator-crunching.webp'
import PageContainer from '../layout/PageContainer'

function CalculatorHero() {
  return (
    <>
      <section className="border-b-2 border-ink bg-coral text-ink">
        <PageContainer
          size="wide"
          className="grid items-center gap-8 py-10 md:grid-cols-[1.4fr_1fr] md:py-14 lg:gap-12"
        >
          <div className="min-w-0 space-y-5">
            <p className="font-mono text-sm font-bold uppercase tracking-wider">
              The Calculator / Health insurance without the headache
            </p>

            <h1 className="font-display text-5xl leading-none font-bold tracking-tight sm:text-6xl lg:text-7xl">
              How much is this actually going to cost me?
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed">
              A reasonable question with an unnecessarily complicated answer.
            </p>

            <p className="max-w-2xl text-lg font-bold leading-relaxed">
              Grab your plan details. We'll handle the math.
            </p>
          </div>

          <div className="flex min-w-0 items-center justify-center">
            <img
              src={calculatorIllustration}
              alt=""
              className="h-auto w-full max-w-xs object-contain lg:max-w-sm"
            />
          </div>
        </PageContainer>
      </section>

      <div className="border-b-2 border-ink bg-ink text-cream">
        <PageContainer className="py-4">
          <p className="text-center font-display text-sm font-bold uppercase tracking-wider sm:text-base">
            No accounts.
            <span aria-hidden="true" className="mx-3 text-lime">
              ★
            </span>
            No sales pitches.
            <span aria-hidden="true" className="mx-3 text-lime">
              ★
            </span>
            No B.S.
          </p>
        </PageContainer>
      </div>
    </>
  )
}

export default CalculatorHero
