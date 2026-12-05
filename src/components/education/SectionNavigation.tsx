import PageContainer from '../layout/PageContainer'

const sections = [
  { label: 'The Basics', id: 'basics' },
  { label: 'Coverage', id: 'coverage' },
  { label: 'Glossary', id: 'glossary' },
  { label: 'FAQs', id: 'faqs' },
] as const

function SectionNavigation() {
  return (
    <nav aria-label="Health Insurance 101 sections" className="bg-ink text-cream">
      <PageContainer size="wide">
        <ul className="grid grid-cols-2 gap-3 py-4 sm:grid-cols-4">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="flex items-center justify-center gap-3 border-2 border-cream/30 px-3 py-3 font-display text-sm font-bold uppercase motion-safe:transition-colors hover:border-lime hover:text-lime focus-visible:outline-lime"
              >
                {section.label}
                <span aria-hidden="true">↓</span>
              </a>
            </li>
          ))}
        </ul>
      </PageContainer>
    </nav>
  )
}

export default SectionNavigation
