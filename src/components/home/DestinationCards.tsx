import { Link } from 'react-router'
import PageContainer from '../layout/PageContainer'
import Card from '../common/Card'
import Doodle from '../common/Doodle'

const destinations = [
  {
    number: '01',
    title: 'Health Insurance 101',
    description: "No idea what any of this means? You're in the right place.",
    action: 'Teach me',
    path: '/insurance-101',
    color: 'lavender',
    doodle: 'question',
  },
  {
    number: '02',
    title: 'The Calculator',
    description: 'Find out what your insurance might actually cost you.',
    action: 'Crunch numbers',
    path: '/calculator',
    color: 'coral',
    doodle: 'lightning',
  },
  {
    number: '03',
    title: 'Common Scenarios',
    description: "New job? New baby? Life happens. Let's talk about it.",
    action: 'Explore',
    path: '/scenarios',
    color: 'golden',
    doodle: 'arrow',
  },
] as const

function DestinationCards() {
  return (
    <section
      id="get-started"
      aria-labelledby="destinations-heading"
      className="scroll-mt-6 bg-cream"
    >
      <PageContainer size="wide">
        <div className="space-y-10 py-16 md:py-24">
          <div className="space-y-3">
            <h2 id="destinations-heading" className="text-4xl tracking-tight md:text-5xl">
              Where do we start?
            </h2>

            <p className="text-lg">Pick your adventure. There's no wrong answer.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {destinations.map((destination) => (
              <Link
                key={destination.path}
                to={destination.path}
                aria-labelledby={`destination-${destination.number}`}
                className="group block h-full"
              >
                <Card
                  variant={destination.color}
                  className="flex h-full flex-col gap-6 motion-safe:transition-transform motion-safe:group-hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold">/{destination.number}</span>

                    <Doodle variant={destination.doodle} className="h-10 w-10 text-ink" />
                  </div>

                  <h3
                    id={`destination-${destination.number}`}
                    className="text-3xl leading-tight tracking-tight"
                  >
                    {destination.title}
                  </h3>

                  <p className="flex-1 leading-relaxed">{destination.description}</p>

                  <div className="flex items-center justify-between gap-2 border-t-2 border-ink pt-4">
                    <span className="font-display text-sm font-bold uppercase">
                      {destination.action}
                    </span>

                    <span
                      aria-hidden="true"
                      className="text-2xl motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                    >
                      ↗
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  )
}

export default DestinationCards
