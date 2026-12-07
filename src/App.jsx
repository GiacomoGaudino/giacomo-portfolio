
import { Routes, Route } from 'react-router'

import MainLayout from './components/layout/MainLayout'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>

        <Route index element={<Home />} />

        <Route
          path="projects/:slug"
          element={<ProjectDetail />}
        />

        <Route
          path="privacy"
          element={<Privacy />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />

      </Route>
    </Routes>
  )
}

export default App
