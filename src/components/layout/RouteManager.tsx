import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

const pageTitles: Record<string, string> = {
  '/': 'Health Insurance Without the Headache',
  '/insurance-101': 'Health Insurance 101',
  '/calculator': 'The Calculator',
  '/scenarios': 'Common Scenarios',
  '/about': 'About',
  '/sources': 'Sources',
  '/methodology': 'Methodology',
  '/privacy': 'Privacy',
  '/disclaimer': 'Disclaimer',
}

function RouteManager() {
  const { pathname } = useLocation()
  const previousPath = useRef(pathname)

  useEffect(() => {
    const pageTitle = pageTitles[pathname] ?? 'Page Not Found'

    document.title = `SimplePlans | ${pageTitle}`

    if (previousPath.current !== pathname) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })

      document.getElementById('main-content')?.focus({ preventScroll: true })

      previousPath.current = pathname
    }
  }, [pathname])

  return null
}

export default RouteManager
