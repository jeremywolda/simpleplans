import { getEducationSource } from '../../content/sources'
import type { EducationSource } from '../../types/education'

interface SourceLinksProps {
  sourceIds: string[]
  className?: string
}

function SourceLinks({ sourceIds, className = '' }: SourceLinksProps) {
  const sources = sourceIds
    .map(getEducationSource)
    .filter((source): source is EducationSource => source !== undefined)

  if (sources.length === 0) {
    return null
  }

  return (
    <div className={`space-y-2 text-sm ${className}`}>
      <p className="font-mono text-xs font-bold uppercase">Sources & further reading</p>

      <ul className="space-y-2">
        {sources.map((source) => (
          <li key={source.id}>
            <a href={source.url} className="underline underline-offset-4 hover:no-underline">
              {source.organization}: {source.title}
              <span aria-hidden="true"> ↗</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SourceLinks
