import { useState } from 'react'
import Button from '../common/Button'
import Card from '../common/Card'
import Doodle from '../common/Doodle'
import SearchInput from '../common/SearchInput'
import SourceLinks from '../common/SourceLinks'
import PageContainer from '../layout/PageContainer'
import { glossaryEntries } from '../../content/glossary'
import { searchGlossary } from '../../utils/searchGlossary'

function Glossary() {
  const [query, setQuery] = useState('')

  const matchingEntries = searchGlossary(glossaryEntries, query)

  return (
    <section
      id="glossary"
      aria-labelledby="glossary-heading"
      className="scroll-mt-6 border-y-2 border-ink bg-lavender"
    >
      <PageContainer size="wide">
        <div className="space-y-10 py-16 md:py-24">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Doodle variant="question" className="h-8 w-8" />

              <p className="font-mono text-xs font-bold uppercase sm:text-sm">
                Lost in translation?
              </p>
            </div>

            <h2 id="glossary-heading" className="text-4xl tracking-tight md:text-5xl">
              The insurance dictionary.
            </h2>

            <p className="font-display text-2xl font-bold tracking-tight">
              All the weird words, translated into human.
            </p>

            <p className="max-w-2xl text-lg leading-relaxed">
              Heard a word you don't recognize? Look it up. No medical degree required.
            </p>
          </div>

          <Card variant="cream" className="space-y-4">
            <SearchInput
              label="Search the dictionary"
              value={query}
              onChange={setQuery}
              placeholder="Try deductible, HSA, or paycheck..."
            />

            <p role="status" className="font-mono text-sm">
              Showing {matchingEntries.length} of {glossaryEntries.length} terms
            </p>
          </Card>

          {matchingEntries.length > 0 ? (
            <div
              role="region"
              aria-label="Glossary search results"
              tabIndex={0}
              className="max-h-[36rem] overflow-y-auto p-2"
            >
              <dl className="grid gap-6 md:grid-cols-2">
                {matchingEntries.map((entry) => (
                  <Card key={entry.id} variant="cream" className="space-y-4">
                    <dt className="font-display text-2xl font-bold tracking-tight">{entry.term}</dt>

                    <dd className="space-y-4">
                      <p className="leading-relaxed">{entry.definition}</p>

                      <SourceLinks
                        sourceIds={entry.sourceIds}
                        className="border-t-2 border-ink pt-3"
                      />
                    </dd>
                  </Card>
                ))}
              </dl>
            </div>
          ) : (
            <Card variant="cream" className="space-y-5">
              <Doodle variant="question" className="h-12 w-12" />

              <h3 className="text-3xl tracking-tight">Well, that's awkward.</h3>

              <p className="max-w-xl leading-relaxed">
                We couldn't find a matching term. Try a different word or abbreviation.
              </p>

              <Button variant="primary" onClick={() => setQuery('')}>
                Show all terms
              </Button>
            </Card>
          )}
        </div>
      </PageContainer>
    </section>
  )
}

export default Glossary
