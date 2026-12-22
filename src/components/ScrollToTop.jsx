import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const META_MAP = {
  '/': {
    title: 'Pranav Champaneri — Full Stack · Data Engineering · AI/ML',
    desc: 'Interactive multi-page portfolio of Pranav Champaneri — B.E. Computer Engineering (GTU ’27, CGPA 8.17) spanning Full Stack, Data Engineering, and AI/ML.',
  },
  '/about': {
    title: 'About — Pranav Champaneri',
    desc: 'Learn about Pranav Champaneri’s background, career goals, interests, currently learning track, and languages.',
  },
  '/skills': {
    title: 'Skills — Pranav Champaneri',
    desc: 'Technical capabilities across Programming Languages, Frontend, Backend, Databases, AI/ML, Data Science, Tools, and Cloud.',
  },
  '/projects': {
    title: 'Projects — Pranav Champaneri',
    desc: 'Selected Full Stack, Data Engineering, and AI/ML projects including MetroLens (SIH 2025), AI Medical Chatbot, and News Trend Engine.',
  },
  '/experience': {
    title: 'Experience — Pranav Champaneri',
    desc: 'Four 2026 industry internships (IBM SkillsBuild AICTE, Rhino Machines, BrainyBeam, NOVITECH R&D), Smart India Hackathon 2025, and training programs.',
  },
  '/education': {
    title: 'Education — Pranav Champaneri',
    desc: 'B.E. Computer Engineering at Sardar Patel College of Engineering (GTU ’27, CGPA 8.17), coursework, Class XII, and certified training.',
  },
  '/achievements': {
    title: 'Achievements & Certifications — Pranav Champaneri',
    desc: 'Verified certificates (IBM SkillsBuild AICTE, BrainyBeam DS/ML, SAP Code Unnati), Smart India Hackathon 2025, and awards.',
  },
  '/resume': {
    title: 'Resume — Pranav Champaneri',
    desc: 'Formatted resume of Pranav Rajeshbhai Champaneri with one-click PDF download/print.',
  },
  '/contact': {
    title: 'Contact — Pranav Champaneri',
    desc: 'Get in touch with Pranav Champaneri for Full Stack, Data Engineering, and AI/ML opportunities.',
  },
}

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    const meta = META_MAP[pathname] || (pathname.startsWith('/projects/')
      ? {
          title: 'Project Case Study — Pranav Champaneri',
          desc: 'Detailed engineering case study covering architecture, deliverables, tech stack, and outcomes.',
        }
      : META_MAP['/'])

    document.title = meta.title
    const descTag = document.querySelector('meta[name="description"]')
    if (descTag) descTag.setAttribute('content', meta.desc)
  }, [pathname])

  return null
}
