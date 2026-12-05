import Accordion from '../common/Accordion'
import Doodle from '../common/Doodle'
import SourceLinks from '../common/SourceLinks'
import PageContainer from '../layout/PageContainer'
import { faqs } from '../../content/faqs'
import type { EducationColor } from '../../types/education'

const faqColors: EducationColor[] = ['lime', 'lavender', 'coral', 'golden']

function FrequentlyAskedQuestions() {
  return (
    <section id="faqs" aria-labelledby="faqs-heading" className="scroll-mt-6 bg-cream">
      <PageContainer size="wide">
        <div className="space-y-10 py-16 md:py-24">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Doodle variant="star" className="h-8 w-8" />

              <p className="font-mono text-xs font-bold uppercase sm:text-sm">Glad you asked.</p>
            </div>

            <h2 id="faqs-heading" className="text-4xl tracking-tight md:text-5xl">
              Things you're probably wondering.
            </h2>

            <p className="max-w-2xl text-lg leading-relaxed">
              Health insurance comes with a lot of questions. And somehow, the answers always seem
              to come in a 47-page PDF. Let's fix that.
            </p>
          </div>

          <div className="space-y-5">
            {faqs.map((faq, index) => (
              <Accordion
                key={faq.id}
                title={faq.question}
                variant={faqColors[index % faqColors.length]}
              >
                <div className="space-y-5">
                  <div className="max-w-3xl space-y-4">
                    {faq.answer.map((paragraph, index) => (
                      <p key={`${faq.id}-answer-${index}`} className="leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <SourceLinks sourceIds={faq.sourceIds} className="border-t-2 border-ink pt-4" />
                </div>
              </Accordion>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  )
}

export default FrequentlyAskedQuestions
