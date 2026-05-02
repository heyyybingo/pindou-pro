import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { I18nProvider } from './i18n'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Projects } from './pages/Projects'
import { ProjectDetail } from './pages/ProjectDetail'
import { Editor } from './pages/Editor'

function App() {
  return (
    <I18nProvider>
      <Router basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
            <Route path="/project/:projectId/image/:imageId" element={<Editor />} />
            <Route path="/editor" element={<Editor />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </Router>
    </I18nProvider>
  )
}

export default App
