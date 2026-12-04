import PageContainer from '../layout/PageContainer'

const statements = ['No accounts.', 'No sales pitches.', 'No B.S.']

function BrandStrip() {
  return (
    <div className="bg-ink text-cream">
      <PageContainer size="wide">
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-4 font-mono text-xs font-bold tracking-wide uppercase sm:text-sm">
          {statements.map((statement, index) => (
            <li key={statement} className="flex items-center gap-6">
              {index > 0 && (
                <span aria-hidden="true" className="text-lime">
                  ★
                </span>
              )}

              {statement}
            </li>
          ))}
        </ul>
      </PageContainer>
    </div>
  )
}

export default BrandStrip
