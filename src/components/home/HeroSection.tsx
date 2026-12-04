import PageContainer from '../layout/PageContainer'
import Doodle from '../common/Doodle'
import heroIllustration from '../../assets/illustrations/hero-overwhelmed.webp'

function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="border-b-2 border-ink bg-lime">
      <PageContainer size="wide">
        <div className="grid items-center gap-10 py-12 md:grid-cols-2 md:py-20 lg:gap-12 lg:py-24">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Doodle variant="star" className="h-6 w-6 fill-ink text-ink" />

              <p className="font-mono text-xs font-bold uppercase sm:text-sm">
                Health insurance without the headache.
              </p>
            </div>

            <h1
              id="hero-heading"
              className="text-4xl leading-none font-bold tracking-tighter uppercase sm:text-5xl lg:text-6xl"
            >
              I'm just a kid, and health insurance is a nightmare.
            </h1>

            <p className="max-w-xl text-lg leading-relaxed">
              Deductibles? Coinsurance? Out-of-pocket maximums? Nobody really teaches us this stuff.
            </p>

            <a
              href="#get-started"
              className="inline-flex items-center justify-center gap-4 border-2 border-ink bg-ink px-6 py-4 font-display font-bold uppercase text-lime shadow-[4px_4px_0_#B6A1F4] motion-safe:transition-transform hover:translate-x-0.5 hover:translate-y-0.5"
            >
              Let's figure it out
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="flex items-center justify-center">
            <img
              src={heroIllustration}
              alt="A cartoon skeleton nurse overwhelmed by medical bills and health insurance paperwork"
              width={1536}
              height={1024}
              fetchPriority="high"
              className="h-auto w-full max-w-2xl"
            />
          </div>
        </div>
      </PageContainer>
    </section>
  )
}

export default HeroSection
