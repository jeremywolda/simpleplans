export type EducationColor = 'lime' | 'lavender' | 'coral' | 'golden' | 'cream'

export interface EducationSource {
  id: string
  organization: string
  title: string
  url: string
  reviewedAt: string
}

export interface InsuranceConcept {
  id: string
  number: string
  title: string
  tagline: string
  definition: string
  explanation: string
  example: string
  finePrint: string
  color: EducationColor
  sourceIds: string[]
}

export interface CoverageTopic {
  id: string
  title: string
  summary: string
  paragraphs: string[]
  keyPoints?: string[]
  finePrint?: string
  sourceIds: string[]
}

export interface GlossaryEntry {
  id: string
  term: string
  definition: string
  aliases?: string[]
  keywords?: string[]
  sourceIds: string[]
}

export interface FAQEntry {
  id: string
  question: string
  answer: string[]
  sourceIds: string[]
}
