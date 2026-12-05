import Callout from '../common/Callout'
import SourceLinks from '../common/SourceLinks'
import type { CoverageTopic } from '../../types/education'

interface CoverageTopicContentProps {
  topic: CoverageTopic
}

function CoverageTopicContent({ topic }: CoverageTopicContentProps) {
  return (
    <div className="space-y-5">
      <p className="font-display text-xl font-bold tracking-tight">{topic.summary}</p>

      {topic.paragraphs.map((paragraph, index) => (
        <p key={`${topic.id}-paragraph-${index}`} className="leading-relaxed">
          {paragraph}
        </p>
      ))}

      {topic.keyPoints && topic.keyPoints.length > 0 && (
        <ul className="space-y-3">
          {topic.keyPoints.map((point, index) => (
            <li key={`${topic.id}-point-${index}`} className="flex items-start gap-3">
              <span aria-hidden="true" className="shrink-0 font-bold">
                →
              </span>

              <span className="leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
      )}

      {topic.finePrint && (
        <Callout variant="info">
          <p className="leading-relaxed">{topic.finePrint}</p>
        </Callout>
      )}

      <SourceLinks sourceIds={topic.sourceIds} className="border-t-2 border-ink pt-4" />
    </div>
  )
}

export default CoverageTopicContent
