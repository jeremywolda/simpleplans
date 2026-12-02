import { Route, Routes } from 'react-router'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import HomePage from './pages/HomePage'
import Insurance101Page from './pages/Insurance101Page'
import CalculatorPage from './pages/CalculatorPage'
import ScenariosPage from './pages/ScenariosPage'
import AboutPage from './pages/AboutPage'
import SourcesPage from './pages/SourcesPage'
import MethodologyPage from './pages/MethodologyPage'
import PrivacyPage from './pages/PrivacyPage'
import DisclaimerPage from './pages/DisclaimerPage'
import NotFoundPage from './pages/NotFoundPage'
import RouteManager from './components/layout/RouteManager'

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      <RouteManager />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:border-2 focus:border-ink focus:bg-lime focus:px-4 focus:py-3 focus:font-bold"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" tabIndex={-1} className="min-w-0 flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/insurance-101" element={<Insurance101Page />} />
          <Route path="/calculator" element={<CalculatorPage />} />
          <Route path="/scenarios" element={<ScenariosPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/sources" element={<SourcesPage />} />
          <Route path="/methodology" element={<MethodologyPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App
