import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle2, Github, Layers } from 'lucide-react'
import SpotlightCard from '../components/SpotlightCard'
import { PROJECTS } from '../data/portfolioData'

const ROLE_LABELS = {
  fullstack: { label: 'Full Stack', color: '#38BDF8' },
  data: { label: 'Data Eng', color: '#34D399' },
  aiml: { label: 'AI / ML', color: '#FB7185' },
}

export default function ProjectDetailPage() {
  const { id } = useParams()
  const idx = PROJECTS.findIndex((p) => p.id === id)
  const project = idx >= 0 ? PROJECTS[idx] : null

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-28 text-center space-y-4">
        <div className="font-mono text-xs text-accent">404 / PROJECT NOT FOUND</div>
        <h1 className="font-display font-bold text-3xl text-[#F3F1EA]">Project does not exist.</h1>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-[#07090D] font-display font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>
      </div>
    )
  }

  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]
  const next = PROJECTS[(idx + 1) % PROJECTS.length]

  return (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 space-y-8"
    >
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 font-mono text-xs text-[#9AA6B8] hover:text-accent transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to all projects
      </Link>

      {/* Header */}
      <div className="pb-8 border-b border-white/8">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="font-mono text-xs text-accent font-semibold">Case Study</span>
          <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[10px] text-[#C8D0DC]">
            {project.badge}
          </span>
          <span className="font-mono text-[11px] text-[#7E8BA0]">· {project.year}</span>
          {project.roles.map((r) => (
            <span
              key={r}
              className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-medium"
              style={{
                color: ROLE_LABELS[r].color,
                backgroundColor: `${ROLE_LABELS[r].color}18`,
              }}
            >
              {ROLE_LABELS[r].label}
            </span>
          ))}
        </div>

        <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#F3F1EA] leading-tight">
          {project.title}
        </h1>
        <p className="text-base sm:text-lg text-[#9AA6B8] mt-2">{project.subtitle}</p>
        <p className="font-mono text-xs text-accent mt-2">{project.origin}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-[#07090D] font-display font-semibold text-sm hover:brightness-110 transition-all"
          >
            <Github className="w-4 h-4" />
            GitHub Repository
          </a>
        </div>
      </div>

      {/* Overview */}
      <p className="text-sm sm:text-base text-[#C8D0DC] leading-relaxed">{project.summary}</p>

      {/* Problem & Solution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SpotlightCard className="p-6">
          <div className="font-mono text-[10px] uppercase tracking-widest text-rose-300 mb-2">
            Problem Statement
          </div>
          <p className="text-sm text-[#C8D0DC] leading-relaxed">{project.problem}</p>
        </SpotlightCard>
        <SpotlightCard className="p-6">
          <div className="font-mono text-[10px] uppercase tracking-widest text-emerald-300 mb-2">
            Engineering Approach
          </div>
          <p className="text-sm text-[#C8D0DC] leading-relaxed">{project.solution}</p>
        </SpotlightCard>
      </div>

      {/* System Architecture Flow */}
      <SpotlightCard className="p-6 sm:p-7">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-accent mb-4">
          <Layers className="w-4 h-4" />
          System Architecture Flow
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {project.architecture.map((step, i) => (
            <div
              key={step}
              className="p-4 rounded-xl bg-[#070A10] border border-white/10"
            >
              <span className="font-mono text-[10px] text-accent">STAGE 0{i + 1}</span>
              <div className="text-sm font-medium text-[#F3F1EA] mt-1">{step}</div>
            </div>
          ))}
        </div>
      </SpotlightCard>

      {/* Key Deliverables */}
      <SpotlightCard className="p-6 sm:p-7">
        <div className="font-mono text-[11px] uppercase tracking-widest text-accent mb-4">
          Key Features & Deliverables
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {project.features.map((feat) => (
            <div
              key={feat}
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/[0.03] border border-white/8 text-xs sm:text-sm text-[#C8D0DC]"
            >
              <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </SpotlightCard>

      {/* Impact & Stack */}
      <div className="p-6 rounded-2xl bg-accent-soft border border-accent">
        <div className="font-mono text-[10px] uppercase tracking-widest text-accent mb-1">
          Impact & Origin
        </div>
        <p className="text-sm text-[#F3F1EA] leading-relaxed">{project.impact}</p>
      </div>

      <div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-[#7E8BA0] mb-3">
          Technologies Used
        </div>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/10 font-mono text-xs text-[#F3F1EA]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Prev / Next Project Navigation */}
      <div className="pt-8 border-t border-white/8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          to={`/projects/${prev.id}`}
          className="p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 transition-colors flex items-center gap-3"
        >
          <ArrowLeft className="w-4 h-4 text-accent shrink-0" />
          <div className="min-w-0">
            <div className="font-mono text-[10px] text-[#7E8BA0]">PREVIOUS PROJECT</div>
            <div className="font-display font-semibold text-sm text-[#F3F1EA] truncate">{prev.title}</div>
          </div>
        </Link>
        <Link
          to={`/projects/${next.id}`}
          className="p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 transition-colors flex items-center justify-end gap-3 text-right"
        >
          <div className="min-w-0">
            <div className="font-mono text-[10px] text-[#7E8BA0]">NEXT PROJECT</div>
            <div className="font-display font-semibold text-sm text-[#F3F1EA] truncate">{next.title}</div>
          </div>
          <ArrowRight className="w-4 h-4 text-accent shrink-0" />
        </Link>
      </div>
    </motion.div>
  )
}
