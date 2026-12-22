import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowLeft, ArrowRight, Github, CheckCircle2, Layers } from 'lucide-react'

const ROLE_LABELS = {
  fullstack: { label: 'Full Stack', color: '#38BDF8' },
  data: { label: 'Data Eng', color: '#34D399' },
  aiml: { label: 'AI / ML', color: '#FB7185' },
}

export default function ProjectModal({ project, onClose, onNavigate }) {
  useEffect(() => {
    if (!project) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate(1)
      if (e.key === 'ArrowLeft') onNavigate(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose, onNavigate])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#0D1118] border border-white/14 shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 p-6 bg-[#0D1118]/92 backdrop-blur-xl border-b border-white/8">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-mono text-xs text-accent">{project.index} / Case Study</span>
                  <span className="px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[10px] text-[#C8D0DC]">
                    {project.badge}
                  </span>
                  {project.roles.map((r) => (
                    <span
                      key={r}
                      className="px-2 py-0.5 rounded-full font-mono text-[10px] font-medium"
                      style={{
                        color: ROLE_LABELS[r].color,
                        backgroundColor: `${ROLE_LABELS[r].color}18`,
                      }}
                    >
                      {ROLE_LABELS[r].label}
                    </span>
                  ))}
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F3F1EA]">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#9AA6B8] mt-1">{project.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-[#C8D0DC] cursor-pointer shrink-0"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/8">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-rose-300 mb-2">
                    Problem
                  </div>
                  <p className="text-xs sm:text-sm text-[#C8D0DC] leading-relaxed">{project.problem}</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/8">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-emerald-300 mb-2">
                    Approach
                  </div>
                  <p className="text-xs sm:text-sm text-[#C8D0DC] leading-relaxed">{project.solution}</p>
                </div>
              </div>

              {/* Architecture flow */}
              <div>
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#7E8BA0] mb-3">
                  <Layers className="w-3.5 h-3.5 text-accent" />
                  System Architecture Flow
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  {project.architecture.map((step, i) => (
                    <div
                      key={step}
                      className="p-3 rounded-xl bg-[#070A10] border border-white/10 relative"
                    >
                      <span className="font-mono text-[10px] text-accent">0{i + 1}</span>
                      <div className="text-xs font-medium text-[#F3F1EA] mt-1">{step}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#7E8BA0] mb-3">
                  Key Deliverables & Capabilities
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.025] border border-white/6 text-xs text-[#C8D0DC]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Impact & Stack */}
              <div className="p-4 rounded-2xl bg-accent-soft border border-accent">
                <div className="font-mono text-[10px] uppercase tracking-widest text-accent mb-1">
                  Outcome / Origin · {project.origin}
                </div>
                <p className="text-xs sm:text-sm text-[#F3F1EA] leading-relaxed">{project.impact}</p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 font-mono text-[11px] text-[#C8D0DC]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer nav */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-5 border-t border-white/8 bg-[#0A0E15]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate(-1)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs text-[#C8D0DC] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(1)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs text-[#C8D0DC] cursor-pointer"
                >
                  Next
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-[#07090D] font-display font-semibold text-xs hover:brightness-110 transition-all"
              >
                <Github className="w-3.5 h-3.5" />
                View GitHub Profile
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
