import { useCallback, useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import SkillsPage from './pages/SkillsPage'
import ProjectsPage from './pages/ProjectsPage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import ExperiencePage from './pages/ExperiencePage'
import EducationPage from './pages/EducationPage'
import AchievementsPage from './pages/AchievementsPage'
import ResumePage from './pages/ResumePage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  const [lens, setLens] = useState('all')
  const [activeCertId, setActiveCertId] = useState(null)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-lens', lens)
  }, [lens])

  const showToast = useCallback((message) => {
    setToast(message)
    setTimeout(() => setToast(null), 2600)
  }, [])

  const handleCopy = useCallback(
    async (text, message) => {
      try {
        await navigator.clipboard.writeText(text)
      } catch {
        const area = document.createElement('textarea')
        area.value = text
        document.body.appendChild(area)
        area.select()
        document.execCommand('copy')
        document.body.removeChild(area)
      }
      showToast(message)
    },
    [showToast],
  )

  const openCert = useCallback((id) => setActiveCertId(id || 'ibm-aicte'), [])

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route
          element={
            <Layout
              lens={lens}
              setLens={setLens}
              activeCertId={activeCertId}
              setActiveCertId={setActiveCertId}
              toast={toast}
            />
          }
        >
          <Route
            path="/Pranav-Portfolio"
            element={<HomePage lens={lens} setLens={setLens} onOpenCertificate={openCert} />}
          />
          <Route
            path="/about"
            element={<AboutPage lens={lens} setLens={setLens} onOpenCertificate={openCert} />}
          />
          <Route path="/skills" element={<SkillsPage lens={lens} />} />
          <Route path="/projects" element={<ProjectsPage lens={lens} />} />
          <Route path="/projects/:id" element={<ProjectDetailPage />} />
          <Route
            path="/experience"
            element={<ExperiencePage lens={lens} onOpenCertificate={openCert} />}
          />
          <Route path="/education" element={<EducationPage onOpenCertificate={openCert} />} />
          <Route
            path="/achievements"
            element={<AchievementsPage onOpenCertificate={openCert} />}
          />
          <Route
            path="/resume"
            element={<ResumePage lens={lens} setLens={setLens} onOpenCertificate={openCert} />}
          />
          <Route path="/contact" element={<ContactPage onCopy={handleCopy} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
