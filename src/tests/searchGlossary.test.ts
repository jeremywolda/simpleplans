import { describe, expect, it } from 'vitest'
import { normalizeSearchText, searchGlossary } from '../utils/searchGlossary'
import { glossaryEntries } from '../content/glossary'
import type { GlossaryEntry } from '../types/education'

describe('normalizeSearchText', () => {
  it('converts uppercase text to lowercase', () => {
    expect(normalizeSearchText('PREMIUM')).toBe('premium')
  })

  it('removes leading and trailing whitespace', () => {
    expect(normalizeSearchText('  copay  ')).toBe('copay')
  })

  it('collapses consecutive whitespace', () => {
    expect(normalizeSearchText('family   deductible')).toBe('family deductible')
  })

  it('normalizes punctuation', () => {
    expect(normalizeSearchText('Out-of-pocket')).toBe('out of pocket')
  })

  it('handles empty strings', () => {
    expect(normalizeSearchText('')).toBe('')
  })
})

describe('searchGlossary', () => {
  it('matches insurance terms', () => {
    const results = searchGlossary(glossaryEntries, 'premium')

    expect(results.map((entry) => entry.id)).toContain('premium')
  })

  it('performs case-insensitive searches', () => {
    const results = searchGlossary(glossaryEntries, 'PREMIUM')

    expect(results.map((entry) => entry.id)).toContain('premium')
  })

  it('supports partial matches', () => {
    const results = searchGlossary(glossaryEntries, 'deduct')

    expect(results.map((entry) => entry.id)).toContain('deductible')
  })

  it('matches abbreviations', () => {
    const results = searchGlossary(glossaryEntries, 'OOPM')

    expect(results.map((entry) => entry.id)).toContain('out-of-pocket-maximum')
  })

  it('matches aliases', () => {
    const results = searchGlossary(glossaryEntries, 'drug list')

    expect(results.map((entry) => entry.id)).toContain('formulary')
  })

  it('matches keywords', () => {
    const results = searchGlossary(glossaryEntries, 'paycheck')

    expect(results.map((entry) => entry.id)).toContain('premium')
  })

  it('matches definition text', () => {
    const results = searchGlossary(glossaryEntries, 'piggy bank')

    expect(results.map((entry) => entry.id)).toContain('hsa')
  })

  it('handles punctuation differences', () => {
    const results = searchGlossary(glossaryEntries, 'out of pocket')

    expect(results.map((entry) => entry.id)).toContain('out-of-pocket-maximum')
  })

  it('handles extra whitespace', () => {
    expect(searchGlossary(glossaryEntries, '  copay  ')).toEqual(
      searchGlossary(glossaryEntries, 'copay'),
    )
  })

  it('supports multiple search words', () => {
    const results = searchGlossary(glossaryEntries, 'family deductible')

    const ids = results.map((entry) => entry.id)

    expect(ids).toContain('embedded-deductible')
    expect(ids).toContain('aggregate-deductible')
    expect(ids).not.toContain('premium')
  })

  it('supports search words in a different order', () => {
    expect(searchGlossary(glossaryEntries, 'family deductible')).toEqual(
      searchGlossary(glossaryEntries, 'deductible family'),
    )
  })

  it('returns all entries for an empty query', () => {
    expect(searchGlossary(glossaryEntries, '')).toHaveLength(glossaryEntries.length)
  })

  it('returns all entries for a whitespace-only query', () => {
    expect(searchGlossary(glossaryEntries, '   ')).toHaveLength(glossaryEntries.length)
  })

  it('returns all entries for a punctuation-only query', () => {
    expect(searchGlossary(glossaryEntries, '---')).toHaveLength(glossaryEntries.length)
  })

  it('returns an empty array when nothing matches', () => {
    expect(searchGlossary(glossaryEntries, 'xyz123')).toEqual([])
  })

  it('handles an empty glossary', () => {
    expect(searchGlossary([], 'premium')).toEqual([])
  })

  it('sorts matching entries alphabetically', () => {
    const entries: GlossaryEntry[] = [
      {
        id: 'zebra',
        term: 'Zebra',
        definition: 'Example definition.',
        sourceIds: [],
      },
      {
        id: 'apple',
        term: 'Apple',
        definition: 'Example definition.',
        sourceIds: [],
      },
    ]

    const results = searchGlossary(entries, '')

    expect(results.map((entry) => entry.term)).toEqual(['Apple', 'Zebra'])
  })

  it('does not mutate the original entries', () => {
    const entries = [...glossaryEntries].reverse()
    const originalOrder = entries.map((entry) => entry.id)

    searchGlossary(entries, '')

    expect(entries.map((entry) => entry.id)).toEqual(originalOrder)
  })

  it('handles entries without aliases or keywords', () => {
    const entries: GlossaryEntry[] = [
      {
        id: 'example',
        term: 'Example',
        definition: 'An example definition.',
        sourceIds: [],
      },
    ]

    expect(searchGlossary(entries, 'example')).toHaveLength(1)
  })
})
