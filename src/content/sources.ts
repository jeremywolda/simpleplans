import type { EducationSource } from '../types/education'

export const educationSources: EducationSource[] = [
  {
    id: 'healthcare-gov-premium',
    organization: 'HealthCare.gov',
    title: 'Premium',
    url: 'https://www.healthcare.gov/glossary/premium/',
    reviewedAt: '2026-12-05',
  },
  {
    id: 'healthcare-gov-deductible',
    organization: 'HealthCare.gov',
    title: 'Deductible',
    url: 'https://www.healthcare.gov/glossary/deductible/',
    reviewedAt: '2026-12-05',
  },
  {
    id: 'healthcare-gov-copayment',
    organization: 'HealthCare.gov',
    title: 'Copayment',
    url: 'https://www.healthcare.gov/glossary/co-payment/',
    reviewedAt: '2026-12-05',
  },
  {
    id: 'healthcare-gov-coinsurance',
    organization: 'HealthCare.gov',
    title: 'Coinsurance',
    url: 'https://www.healthcare.gov/glossary/co-insurance/',
    reviewedAt: '2026-12-05',
  },
  {
    id: 'healthcare-gov-out-of-pocket-maximum',
    organization: 'HealthCare.gov',
    title: 'Out-of-pocket maximum/limit',
    url: 'https://www.healthcare.gov/glossary/out-of-pocket-maximum-limit/',
    reviewedAt: '2026-12-05',
  },
]

export function getEducationSource(id: string): EducationSource | undefined {
  return educationSources.find((source) => source.id === id)
}
