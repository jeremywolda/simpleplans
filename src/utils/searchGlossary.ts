import type { GlossaryEntry } from '../types/education'

export function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function searchGlossary(entries: readonly GlossaryEntry[], query: string): GlossaryEntry[] {
  const normalizedQuery = normalizeSearchText(query)

  const searchWords = normalizedQuery.split(' ').filter(Boolean)

  const matchingEntries = entries.filter((entry) => {
    const searchableText = normalizeSearchText(
      [entry.term, entry.definition, ...(entry.aliases ?? []), ...(entry.keywords ?? [])].join(' '),
    )

    return searchWords.every((word) => searchableText.includes(word))
  })

  return matchingEntries.sort((a, b) => a.term.localeCompare(b.term, 'en-US'))
}
