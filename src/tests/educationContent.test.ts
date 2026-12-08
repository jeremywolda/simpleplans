import { describe, expect, it } from 'vitest'
import { insuranceBasics } from '../content/insuranceBasics'
import { coverageOptions, coverageTopics } from '../content/insuranceCoverage'
import { glossaryEntries } from '../content/glossary'
import { faqs } from '../content/faqs'
import { educationSources, getEducationSource } from '../content/sources'

interface EducationContentEntry {
  id: string
  sourceIds: string[]
}

interface ContentCollection {
  name: string
  entries: EducationContentEntry[]
}

const contentCollections: ContentCollection[] = [
  { name: 'Insurance basics', entries: insuranceBasics },
  { name: 'Coverage options', entries: coverageOptions },
  { name: 'Coverage topics', entries: coverageTopics },
  { name: 'Glossary entries', entries: glossaryEntries },
  { name: 'FAQs', entries: faqs },
]

function expectNonEmptyText(value: string) {
  expect(value.trim().length).toBeGreaterThan(0)
}

function expectUniqueValues(values: string[]) {
  expect(new Set(values).size).toBe(values.length)
}

describe('Education source registry', () => {
  it('contains at least one source', () => {
    expect(educationSources.length).toBeGreaterThan(0)
  })

  it('contains unique source IDs', () => {
    expectUniqueValues(educationSources.map((source) => source.id))
  })

  it.each(educationSources)('contains complete metadata for $id', (source) => {
    expectNonEmptyText(source.id)
    expectNonEmptyText(source.organization)
    expectNonEmptyText(source.title)
    expectNonEmptyText(source.url)
    expectNonEmptyText(source.reviewedAt)
  })

  it.each(educationSources)('uses a valid HTTPS URL for $id', (source) => {
    const url = new URL(source.url)

    expect(url.protocol).toBe('https:')
    expectNonEmptyText(url.hostname)
  })

  it.each(educationSources)('contains a valid review date for $id', (source) => {
    expect(source.reviewedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)

    const reviewDate = new Date(source.reviewedAt)

    expect(Number.isNaN(reviewDate.getTime())).toBe(false)
    expect(reviewDate.toISOString().slice(0, 10)).toBe(source.reviewedAt)
  })

  it.each(educationSources)('can retrieve source $id by its ID', (source) => {
    expect(getEducationSource(source.id)).toEqual(source)
  })

  it('returns undefined for an unknown source ID', () => {
    expect(getEducationSource('nonexistent-source')).toBeUndefined()
  })
})

describe.each(contentCollections)('$name content integrity', ({ entries }) => {
  it('contains at least one entry', () => {
    expect(entries.length).toBeGreaterThan(0)
  })

  it('contains unique entry IDs', () => {
    expectUniqueValues(entries.map((entry) => entry.id))
  })

  it.each(entries)('contains a valid ID for $id', (entry) => {
    expect(entry.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  })

  it.each(entries)('contains at least one source reference for $id', (entry) => {
    expect(entry.sourceIds.length).toBeGreaterThan(0)
  })

  it.each(entries)('contains only registered source references for $id', (entry) => {
    for (const sourceId of entry.sourceIds) {
      expect(
        getEducationSource(sourceId),
        `Missing source "${sourceId}" in "${entry.id}"`,
      ).toBeDefined()
    }
  })

  it.each(entries)('contains no duplicate source references for $id', (entry) => {
    expectUniqueValues(entry.sourceIds)
  })
})

describe('Insurance basics content', () => {
  it('contains unique concept numbers', () => {
    expectUniqueValues(insuranceBasics.map((concept) => concept.number))
  })

  it.each(insuranceBasics)('contains complete educational content for $id', (concept) => {
    expectNonEmptyText(concept.number)
    expectNonEmptyText(concept.title)
    expectNonEmptyText(concept.tagline)
    expectNonEmptyText(concept.definition)
    expectNonEmptyText(concept.explanation)
    expectNonEmptyText(concept.example)
    expectNonEmptyText(concept.finePrint)
  })
})

describe('Insurance coverage content', () => {
  const allCoverageTopics = [...coverageOptions, ...coverageTopics]

  it('contains unique IDs across all coverage content', () => {
    expectUniqueValues(allCoverageTopics.map((topic) => topic.id))
  })

  it.each(allCoverageTopics)('contains complete educational content for $id', (topic) => {
    expectNonEmptyText(topic.title)
    expectNonEmptyText(topic.summary)

    expect(topic.paragraphs.length).toBeGreaterThan(0)

    for (const paragraph of topic.paragraphs) {
      expectNonEmptyText(paragraph)
    }

    for (const keyPoint of topic.keyPoints ?? []) {
      expectNonEmptyText(keyPoint)
    }

    if (topic.finePrint !== undefined) {
      expectNonEmptyText(topic.finePrint)
    }
  })
})

describe('Glossary content', () => {
  it('contains unique glossary terms', () => {
    expectUniqueValues(glossaryEntries.map((entry) => entry.term.trim().toLowerCase()))
  })

  it.each(glossaryEntries)('contains complete glossary content for $id', (entry) => {
    expectNonEmptyText(entry.term)
    expectNonEmptyText(entry.definition)

    for (const alias of entry.aliases ?? []) {
      expectNonEmptyText(alias)
    }

    for (const keyword of entry.keywords ?? []) {
      expectNonEmptyText(keyword)
    }
  })
})

describe('FAQ content', () => {
  it('contains unique questions', () => {
    expectUniqueValues(faqs.map((faq) => faq.question.trim().toLowerCase()))
  })

  it.each(faqs)('contains a complete question and answer for $id', (faq) => {
    expectNonEmptyText(faq.question)
    expect(faq.answer.length).toBeGreaterThan(0)

    for (const paragraph of faq.answer) {
      expectNonEmptyText(paragraph)
    }
  })
})
