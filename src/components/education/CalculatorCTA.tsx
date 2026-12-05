import { Link } from 'react-router'
import Doodle from '../common/Doodle'
import PageContainer from '../layout/PageContainer'

function CalculatorCTA() {
  return (
    <section aria-labelledby="calculator-cta-heading" className="border-t-2 border-ink bg-lime">
      <PageContainer size="wide">
        <div className="relative space-y-8 py-16 text-center md:py-24">
          <Doodle
            variant="lightning"
            className="absolute top-16 left-4 hidden h-20 w-20 lg:block"
          />

          <Doodle variant="star" className="absolute right-4 bottom-16 hidden h-20 w-20 lg:block" />

          <div className="mx-auto max-w-3xl space-y-5">
            <p className="font-mono text-xs font-bold uppercase sm:text-sm">
              Put that knowledge to work.
            </p>

            <h2
              id="calculator-cta-heading"
              className="text-4xl tracking-tight sm:text-5xl lg:text-6xl"
            >
              Enough reading.
              <span className="block">Let's do some math.</span>
            </h2>

            <p className="mx-auto max-w-xl text-lg leading-relaxed">
              You've learned the lingo. Now let's figure out what your health insurance might
              actually cost you.
            </p>
          </div>

          <div className="flex flex-col items-center gap-5">
            <Link
              to="/calculator"
              className="inline-flex items-center justify-center gap-3 border-2 border-ink bg-ink px-6 py-4 font-display text-lg font-bold text-cream shadow-brutal hover:translate-x-1 hover:translate-y-1 hover:shadow-none motion-safe:transition-all"
            >
              Let's crunch some numbers
              <span aria-hidden="true">→</span>
            </Link>

            <p className="font-mono text-xs sm:text-sm">
              Free to use. No accounts. No sales pitches.
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  )
}

export default CalculatorCTA
