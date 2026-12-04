import { Link } from 'react-router'
import PageContainer from '../layout/PageContainer'
import Doodle from '../common/Doodle'

function TrustSection() {
  return (
    <section aria-labelledby="trust-heading" className="border-t-2 border-ink bg-lavender">
      <PageContainer size="wide">
        <div className="grid gap-10 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <Doodle variant="star" className="h-6 w-6 fill-ink text-ink" />

              <p className="font-mono text-xs font-bold uppercase sm:text-sm">
                A little transparency.
              </p>
            </div>

            <h2
              id="trust-heading"
              className="text-4xl leading-none tracking-tight sm:text-5xl lg:text-6xl"
            >
              So, what's the catch?
            </h2>

            <p className="font-display text-2xl font-bold">There isn't one.</p>

            <Doodle variant="sparkle" className="hidden h-16 w-16 text-ink md:block" />
          </div>

          <div className="space-y-6">
            <p className="text-lg leading-relaxed">
              SimplePlans is a free, independent educational resource built around one simple idea:
              understanding your health insurance shouldn't require a degree in health insurance.
            </p>

            <p className="text-lg leading-relaxed">
              SimplePlans isn't an insurance brokerage, and we're not here to sell you a plan. Just
              giving you the tools to make more informed decisions for yourself.
            </p>

            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-4 border-2 border-ink bg-cream px-6 py-4 font-display text-sm font-bold uppercase shadow-brutal motion-safe:transition-transform motion-safe:hover:-translate-y-1"
            >
              More about SimplePlans
              <span aria-hidden="true">↗</span>
            </Link>

            <p className="border-t-2 border-ink pt-4 text-sm">
              Educational information, not professional insurance advice.{' '}
              <Link to="/disclaimer" className="font-bold underline underline-offset-4">
                Read our disclaimer.
              </Link>
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  )
}

export default TrustSection
