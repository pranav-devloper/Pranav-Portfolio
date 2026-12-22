import { Link } from 'react-router-dom'
import { ArrowRight, Github, Layers, Sparkles } from 'lucide-react'
import SpotlightCard from './SpotlightCard'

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

export default function ProjectCard({ project, lens = 'all' }) {
  const matchesLens = lens === 'all' || project.roles.includes(lens)

  return (
    <SpotlightCard
      className={`h-full group transition-opacity duration-300 ${
        matchesLens ? 'opacity-100' : 'opacity-50 hover:opacity-95'
      }`}
    >
      <div className="h-full flex flex-col justify-between">
      {/* Architectural Schematic Visual Banner (No fake screenshots) */}
      <div className="p-5 pb-4 border-b border-white/6 bg-white/[0.015]">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-accent font-semibold">{project.index}</span>
            <span className="px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[10px] text-[#C8D0DC]">
              {project.badge}
            </span>
          </div>
          {lens !== 'all' && matchesLens && (
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-accent">
              <Sparkles className="w-3 h-3" />
              Match
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 font-mono text-[9px] text-[#7E8BA0] overflow-hidden">
          <Layers className="w-3 h-3 text-accent shrink-0" />
          <span className="truncate">{project.architecture.slice(0, 3).join(' → ')}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display font-bold text-xl text-[#F3F1EA] group-hover:text-accent transition-colors leading-snug">
            {project.title}
          </h3>
          <p className="text-[11px] font-mono text-[#7E8BA0] mt-1">{project.origin}</p>
          <p className="text-xs sm:text-sm text-[#9AA6B8] leading-relaxed mt-3 line-clamp-3">
            {project.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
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

          <div className="mt-3 flex flex-wrap gap-1">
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

        {/* Actions */}
        <div className="mt-5 pt-4 border-t border-white/8 flex items-center justify-between gap-2">
          <Link
            to={`/projects/${project.id}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-accent-soft hover:bg-accent border border-accent text-accent hover:text-[#07090D] font-display font-semibold text-xs transition-all"
          >
            View Details
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-xs text-[#C8D0DC] transition-colors"
            aria-label={`${project.title} GitHub`}
          >
            <Github className="w-3.5 h-3.5" />
            Code
          </a>
        </div>
      </div>
      </div>
    </SpotlightCard>
  )
}
