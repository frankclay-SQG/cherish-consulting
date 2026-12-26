import { useEffect, useRef, type ReactNode } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import App from './app/App'
import BooksPage from './app/pages/BooksPage'
import ESAPage from './app/pages/ESAPage'
import LabyrinthsPage from './app/pages/LabyrinthsPage'
import ToSPage from './app/pages/ToSPage'
import PrivacyPage from './app/pages/PrivacyPage'
import BlogPage from './app/pages/BlogPage'
import BlogPostPage from './app/pages/BlogPostPage'
import DOTEvaluationsPage from './app/pages/DOTEvaluationsPage'
import VeteransEvaluationsPage from './app/pages/VeteransEvaluationsPage'
import AssessmentsPage from './app/pages/AssessmentsPage'
import ClinicalSupervisionPage from './app/pages/ClinicalSupervisionPage'
import ResourcesPage from './app/pages/ResourcesPage'
import NotFoundPage from './app/pages/NotFoundPage'
import { applyMeta, pageMeta } from './seo'

/** Keeps the head right as visitors move around. The first page arrives with its head already set. */
function PageHead() {
  const { pathname } = useLocation()
  const shown = useRef(pathname)
  useEffect(() => {
    if (shown.current === pathname && document.title) return
    shown.current = pathname
    // Blog posts and the Studio set their own.
    if (/^\/(blog\/.+|studio)/.test(pathname)) return
    applyMeta(pageMeta(pathname))
  }, [pathname])
  return null
}

/** Shared by the browser and the server. `studio` is browser-only, so it is passed in. */
export function AppRoutes({ studio = null }: { studio?: ReactNode }) {
  return (
    <>
      <PageHead />
      <Routes>
        <Route path="/"           element={<App />} />
        <Route path="/books"      element={<BooksPage />} />
        <Route path="/esa"        element={<ESAPage />} />
        <Route path="/labyrinths" element={<LabyrinthsPage />} />
        <Route path="/studio/*"   element={studio} />
        <Route path="/tos"        element={<ToSPage />} />
        <Route path="/privacy"    element={<PrivacyPage />} />
        <Route path="/blog"                   element={<BlogPage />} />
        <Route path="/blog/:slug"             element={<BlogPostPage />} />
        <Route path="/dot-evaluations"        element={<DOTEvaluationsPage />} />
        <Route path="/veterans-evaluations"   element={<VeteransEvaluationsPage />} />
        <Route path="/assessments"            element={<AssessmentsPage />} />
        <Route path="/clinical-supervision"   element={<ClinicalSupervisionPage />} />
        <Route path="/resources"              element={<ResourcesPage />} />
        <Route path="*"                       element={<NotFoundPage />} />
      </Routes>
    </>
  )
}
