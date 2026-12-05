import Accordion from '../common/Accordion'
import Card from '../common/Card'
import Doodle from '../common/Doodle'
import PageContainer from '../layout/PageContainer'
import CoverageTopicContent from './CoverageTopicContent'
import { coverageOptions, coverageTopics } from '../../content/insuranceCoverage'

function InsuranceCoverage() {
  return (
    <section id="coverage" aria-labelledby="coverage-heading" className="scroll-mt-6 bg-cream">
      <PageContainer size="wide">
        <div className="space-y-16 py-16 md:py-24">
          <div className="space-y-10">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Doodle variant="star" className="h-6 w-6 fill-ink text-ink" />

                <p className="font-mono text-xs font-bold uppercase sm:text-sm">
                  Know your options
                </p>
              </div>

              <h2 id="coverage-heading" className="text-4xl tracking-tight md:text-5xl">
                Where do I even get insurance?
              </h2>

              <p className="max-w-2xl text-lg leading-relaxed">
                Figuring out where to get health insurance is an entirely separate headache from
                figuring out how it works. Let's start with two common options.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {coverageOptions.map((option, index) => (
                <Card key={option.id} variant="lavender" className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-bold">
                        /{String(index + 1).padStart(2, '0')}
                      </span>

                      <Doodle variant={index === 0 ? 'star' : 'arrow'} className="h-10 w-10" />
                    </div>

                    <h3 className="text-3xl tracking-tight">{option.title}</h3>
                  </div>

                  <div className="border-t-2 border-ink pt-5">
                    <CoverageTopicContent topic={option} />
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-8 border-t-2 border-ink pt-12">
            <div className="space-y-4">
              <h3 className="text-3xl tracking-tight md:text-4xl">More stuff worth knowing.</h3>

              <p className="max-w-2xl text-lg leading-relaxed">
                Because apparently five insurance terms weren't enough. Here are a few more things
                that might come in handy when choosing your coverage.
              </p>
            </div>

            <div className="space-y-5">
              {coverageTopics.map((topic) => (
                <Accordion key={topic.id} title={topic.title} variant="golden">
                  <CoverageTopicContent topic={topic} />
                </Accordion>
              ))}
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  )
}

export default InsuranceCoverage
