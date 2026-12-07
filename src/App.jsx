
import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router'

import LocalizedLayout, {
  LegacyRedirect,
} from './components/layout/LocalizedLayout'

import Home from './pages/Home'
import PageLoader from './components/ui/PageLoader'

const ProjectDetail = lazy(
  () => import('./pages/ProjectDetail')
)

const Privacy = lazy(
  () => import('./pages/Privacy')
)

const NotFound = lazy(
  () => import('./pages/NotFound')
)

export default function App() {
  return (
    <Routes>

      {/* Default language redirect */}

      <Route
        path="/"
        element={<LegacyRedirect />}
      />

      {/* Legacy routes */}

      <Route
        path="/privacy"
        element={<LegacyRedirect />}
      />

      <Route
        path="/projects/:slug"
        element={<LegacyRedirect />}
      />

      {/* Localized website */}

      <Route
        path="/:language"
        element={<LocalizedLayout />}
      >

        <Route
          index
          element={<Home />}
        />

        <Route
          path="projects/:slug"
          element={
            <Suspense fallback={<PageLoader />}>
              <ProjectDetail />
            </Suspense>
          }
        />

        <Route
          path="privacy"
          element={
            <Suspense fallback={<PageLoader />}>
              <Privacy />
            </Suspense>
          }
        />

        <Route
          path="*"
          element={
            <Suspense fallback={<PageLoader />}>
              <NotFound />
            </Suspense>
          }
        />

      </Route>

      {/* Fallback redirect */}

      <Route
        path="*"
        element={<LegacyRedirect />}
      />

    </Routes>
  )
}
