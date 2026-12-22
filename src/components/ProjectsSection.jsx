import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import SpotlightCard from './SpotlightCard'
import { PROJECTS } from '../data/portfolioData'

const FILTERS = [
  { id: 'all', label: 'All (6)' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'data', label: 'Data Eng' },
  { id: 'aiml', label: 'AI / ML' },
]

const ROLE_COLORS = {
  fullstack: '#38BDF8',
  data: '#34D399',
  aiml: '#FB7185',
}

const ROLE_NAMES = {
  fullstack: 'Full Stack',
  data: 'Data Eng',
  aiml: 'AI / ML',
}

export default function ProjectsSection({ lens, onSelectProject }) {
  const [filter, setFilter] = useState('all')

  const displayedProjects = useMemo(() => {
    const filtered =
      filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.roles.includes(filter))
    if (lens === 'all') return filtered
    // Sort matching lens projects to the top without hiding anything
    return [...filtered].sort((a, b) => {
      const am = a.roles.includes(lens) ? 1 : 0
      const bm = b.roles.includes(lens) ? 1 : 0
      return bm - am
    })
  }, [filter, lens])

  return (
    <section id="projects" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent lens-transition mb-2">
            03 / Selected Work
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#F3F1EA]">
            Projects across web, data & AI.
          </h2>
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/8">
          {FILTERS.map((f) => {
            const active = filter === f.id
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg font-mono text-[11px] transition-all cursor-pointer ${
                  active
                    ? 'bg-accent text-[#07090D] font-semibold'
                    : 'text-[#9AA6B8] hover:text-[#F3F1EA]'
                }`}
              >
                {f.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayedProjects.map((project, idx) => {
          const matchesLens = lens === 'all' || project.roles.includes(lens)
          return (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
            >
              <SpotlightCard
                as="button"
                type="button"
                onClick={() => onSelectProject(project)}
                className={`w-full h-full p-6 text-left flex flex-col justify-between group cursor-pointer transition-opacity duration-300 ${
                  matchesLens ? 'opacity-100' : 'opacity-45 hover:opacity-90'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-accent font-semibold">
                        {project.index}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/10 font-mono text-[10px] text-[#C8D0DC]">
                        {project.badge}
                      </span>
                    </div>
                    <span className="p-2 rounded-lg bg-white/[0.04] border border-white/8 text-[#9AA6B8] group-hover:text-accent group-hover:border-accent transition-colors">
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  {lens !== 'all' && matchesLens && (
                    <div className="inline-flex items-center gap-1 font-mono text-[10px] text-accent mb-2">
                      <Sparkles className="w-3 h-3" />
                      Lens Match
                    </div>
                  )}

                  <h3 className="font-display font-bold text-xl text-[#F3F1EA] group-hover:text-accent transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#7E8BA0] font-mono mt-1">{project.origin}</p>
                  <p className="text-xs sm:text-sm text-[#9AA6B8] leading-relaxed mt-3 line-clamp-3">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/8 space-y-3">
                  {/* Role tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.roles.map((r) => (
                      <span
                        key={r}
                        className="px-2 py-0.5 rounded-md font-mono text-[10px] font-medium"
                        style={{
                          color: ROLE_COLORS[r],
                          backgroundColor: `${ROLE_COLORS[r]}14`,
                          border: `1px solid ${ROLE_COLORS[r]}30`,
                        }}
                      >
                        {ROLE_NAMES[r]}
                      </span>
                    ))}
                  </div>

                  {/* Stack preview */}
                  <div className="flex flex-wrap gap-1">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-white/[0.04] font-mono text-[10px] text-[#9AA6B8]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="px-1.5 py-0.5 font-mono text-[10px] text-[#667387]">
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
