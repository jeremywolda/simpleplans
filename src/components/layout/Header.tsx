import { useId, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import PageContainer from './PageContainer'

const navigationLinks = [
  {
    label: 'Learn',
    path: '/insurance-101',
    color: 'bg-lavender',
  },
  {
    label: 'Calculate',
    path: '/calculator',
    color: 'bg-coral',
  },
  {
    label: 'Explore',
    path: '/scenarios',
    color: 'bg-golden',
  },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  return (
    <header
      className="border-b-2 border-ink bg-cream"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false)
          menuButtonRef.current?.focus()
        }
      }}
    >
      <PageContainer size="wide">
        <div className="flex items-center justify-between gap-4 py-5">
          <Link
            to="/"
            aria-label="SimplePlans home"
            onClick={() => setMenuOpen(false)}
            className="font-display text-3xl font-bold tracking-tighter"
          >
            SimplePlans
            <span
              aria-hidden="true"
              className="ml-0.5 inline-block h-2.5 w-2.5 border-2 border-ink bg-lime"
            />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main navigation" className="hidden md:block">
            <ul className="flex items-center gap-3">
              {navigationLinks.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `inline-block border-2 px-4 py-2 font-display text-sm font-bold uppercase motion-safe:transition-colors ${
                        isActive
                          ? `border-ink shadow-brutal ${link.color}`
                          : 'border-transparent hover:border-ink hover:bg-white'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile menu button */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((previous) => !previous)}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border-2 border-ink bg-lime shadow-brutal md:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className="h-6 w-6"
              aria-hidden="true"
            >
              {menuOpen ? <path d="M6 6L18 18M18 6L6 18" /> : <path d="M3 6H21M3 12H21M3 18H21" />}
            </svg>
          </button>
        </div>

        {/* Mobile navigation */}
        <nav
          id={menuId}
          aria-label="Mobile navigation"
          className={`${menuOpen ? 'block' : 'hidden'} pb-5 md:hidden`}
        >
          <ul className="space-y-3">
            {navigationLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between border-2 border-ink p-4 font-display font-bold uppercase shadow-brutal ${link.color}`}
                >
                  {link.label}
                  <span aria-hidden="true">↗</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </PageContainer>
    </header>
  )
}

export default Header
