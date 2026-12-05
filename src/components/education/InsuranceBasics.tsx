import Accordion from '../common/Accordion'
import Card from '../common/Card'
import Callout from '../common/Callout'
import Doodle from '../common/Doodle'
import SourceLinks from '../common/SourceLinks'
import PageContainer from '../layout/PageContainer'
import { insuranceBasics } from '../../content/insuranceBasics'

function InsuranceBasics() {
  return (
    <section id="basics" aria-labelledby="basics-heading" className="scroll-mt-6 bg-cream">
      <PageContainer size="wide">
        <div className="space-y-10 py-16 md:py-24">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Doodle variant="star" className="h-6 w-6 fill-ink text-ink" />

              <p className="font-mono text-xs font-bold uppercase sm:text-sm">The foundations</p>
            </div>

            <h2 id="basics-heading" className="text-4xl tracking-tight md:text-5xl">
              Let's start with the basics.
            </h2>

            <p className="max-w-2xl text-lg leading-relaxed">
              Five things everyone should understand about health insurance. Click on any concept to
              dig a little deeper.
            </p>
          </div>

          <div className="space-y-5">
            {insuranceBasics.map((concept) => (
              <Accordion
                key={concept.id}
                title={`/${concept.number} — ${concept.title}`}
                variant={concept.color}
              >
                <div className="space-y-6">
                  <h3 className="text-2xl tracking-tight md:text-3xl">{concept.tagline}</h3>

                  <p className="text-lg font-medium leading-relaxed">{concept.definition}</p>

                  <p className="leading-relaxed">{concept.explanation}</p>

                  <Card variant="cream" className="space-y-3">
                    <h4 className="text-xl tracking-tight">Let's look at an example.</h4>

                    <p className="leading-relaxed">{concept.example}</p>
                  </Card>

                  <Callout variant="info">
                    <p className="leading-relaxed">{concept.finePrint}</p>
                  </Callout>

                  <SourceLinks
                    sourceIds={concept.sourceIds}
                    className="border-t-2 border-ink pt-4"
                  />
                </div>
              </Accordion>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  )
}

export default InsuranceBasics
