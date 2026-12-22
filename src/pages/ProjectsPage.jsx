import { useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import ProjectCard from '../components/ProjectCard'
import InteractiveLabs from '../components/InteractiveLabs'
import { PROJECTS } from '../data/portfolioData'

const FILTERS = [
  { id: 'all', label: `All (${PROJECTS.length})` },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'data', label: 'Data Eng' },
  { id: 'aiml', label: 'AI / ML' },
]

export default function ProjectsPage({ lens }) {
  const [filter, setFilter] = useState('all')

  const displayedProjects = useMemo(() => {
    const filtered =
      filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.roles.includes(filter))
    if (lens === 'all') return filtered
    return [...filtered].sort((a, b) => {
      const am = a.roles.includes(lens) ? 1 : 0
      const bm = b.roles.includes(lens) ? 1 : 0
      return bm - am
    })
  }, [filter, lens])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 space-y-16">
      <div>
        <PageHeader
          index="03"
          eyebrow="Projects"
          title="Work across web, data & applied AI."
          subtitle="Click View Details on any card to open its dedicated architecture & engineering case study page."
        >
          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/8">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg font-mono text-[11px] transition-all cursor-pointer ${
                  filter === f.id
                    ? 'bg-accent text-[#07090D] font-semibold'
                    : 'text-[#9AA6B8] hover:text-[#F3F1EA]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </PageHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedProjects.map((project) => (
            <ProjectCard key={project.id} project={project} lens={lens} />
          ))}
        </div>
      </div>

      {/* Interactive Project Simulators */}
      <div className="pt-4">
        <InteractiveLabs />
      </div>
    </div>
  )
}
