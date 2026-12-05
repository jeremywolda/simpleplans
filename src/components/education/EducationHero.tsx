import PageContainer from '../layout/PageContainer'
import Doodle from '../common/Doodle'
import educationIllustration from '../../assets/illustrations/insurance-101-learning.webp'

function EducationHero() {
  return (
    <section aria-labelledby="education-heading" className="border-b-2 border-ink bg-lavender">
      <PageContainer size="wide">
        <div className="grid items-center gap-10 py-12 md:grid-cols-2 md:py-16 lg:gap-12 lg:py-20">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Doodle variant="star" className="h-6 w-6 fill-ink text-ink" />

              <p className="font-mono text-xs font-bold uppercase sm:text-sm">
                /01 — Health Insurance 101
              </p>
            </div>

            <h1
              id="education-heading"
              className="text-4xl leading-none font-bold tracking-tighter uppercase sm:text-5xl lg:text-6xl"
            >
              What the heck am I paying for?
            </h1>

            <p className="max-w-xl text-lg leading-relaxed">
              Health insurance is practically its own language. Let's learn to speak it.
            </p>

            <p className="max-w-xl leading-relaxed">
              No complicated jargon. No assumptions about what you already know. Just the stuff you
              actually need to understand.
            </p>
          </div>

          <div className="flex items-center justify-center">
            <img
              src={educationIllustration}
              alt="A smiling cartoon skeleton nurse reading a Health Insurance 101 textbook"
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

export default EducationHero
