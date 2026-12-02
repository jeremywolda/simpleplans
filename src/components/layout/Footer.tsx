import { Link } from 'react-router'
import PageContainer from './PageContainer'

const footerLinks = [
  { label: 'About', path: '/about' },
  { label: 'Sources', path: '/sources' },
  { label: 'Methodology', path: '/methodology' },
  { label: 'Privacy', path: '/privacy' },
  { label: 'Disclaimer', path: '/disclaimer' },
]

function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-ink text-cream">
      <PageContainer size="wide">
        <div className="grid gap-10 py-12 md:grid-cols-2">
          <div className="space-y-4">
            <Link
              to="/"
              aria-label="SimplePlans home"
              className="inline-block font-display text-3xl font-bold tracking-tighter focus-visible:outline-lime"
            >
              SimplePlans
              <span aria-hidden="true" className="ml-0.5 inline-block h-2.5 w-2.5 bg-lime" />
            </Link>

            <p className="font-display text-xl font-bold">Health insurance, made human.</p>

            <p className="max-w-sm text-sm">Free. Independent. Built to help you figure it out.</p>
          </div>

          <nav aria-label="Footer navigation" className="space-y-4 md:justify-self-end">
            <p className="font-display text-sm font-bold uppercase text-lime">The fine print.</p>

            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-flex items-center gap-2 text-sm underline-offset-4 hover:text-lime hover:underline focus-visible:outline-lime"
                  >
                    {link.label}
                    <span aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-4 border-t border-cream/30 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs">Made for humans, by a human.</p>

          <p className="font-display text-xs font-bold uppercase text-lime">
            No B.S. Just the basics. ★
          </p>
        </div>
      </PageContainer>
    </footer>
  )
}

export default Footer
