import { useMemo, useState } from 'react'
import { Search, Sparkles } from 'lucide-react'
import SpotlightCard from './SpotlightCard'
import { SKILL_CATEGORIES, SOFT_SKILLS } from '../data/portfolioData'

export default function SkillsConstellation({ lens }) {
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('all')

  const totalMatches = useMemo(() => {
    const q = query.trim().toLowerCase()
    return SKILL_CATEGORIES.reduce((count, category) => {
      if (cat !== 'all' && category.id !== cat) return count
      return (
        count +
        category.items.filter(
          (item) =>
            (!q || item.name.toLowerCase().includes(q) || category.title.toLowerCase().includes(q)) &&
            (lens === 'all' || item.roles.includes(lens)),
        ).length
      )
    }, 0)
  }, [query, cat, lens])

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase()
    return SKILL_CATEGORIES.filter((c) => cat === 'all' || c.id === cat)
      .map((c) => ({
        ...c,
        items: c.items.filter(
          (item) => !q || item.name.toLowerCase().includes(q) || c.title.toLowerCase().includes(q),
        ),
      }))
      .filter((c) => c.items.length > 0)
  }, [query, cat])

  return (
    <section id="skills" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent lens-transition mb-2">
            05 / Technical Capability Matrix
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#F3F1EA]">
            Unified skills constellation.
          </h2>
        </div>

        {/* Search + Match counter */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#667387] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Python, RAG, SQL..."
              className="pl-9 pr-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 focus:border-accent focus:outline-none text-xs text-[#F3F1EA] placeholder:text-[#667387] w-56 transition-colors"
            />
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-accent-soft border border-accent font-mono text-[11px] text-accent">
            <Sparkles className="w-3 h-3" />
            {totalMatches} {lens === 'all' ? 'skills' : 'lens matches'}
          </span>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-1.5 mb-6">
        <button
          type="button"
          onClick={() => setCat('all')}
          className={`px-3 py-1.5 rounded-lg font-mono text-[11px] border transition-colors cursor-pointer ${
            cat === 'all'
              ? 'bg-accent text-[#07090D] border-transparent font-semibold'
              : 'bg-white/[0.03] border-white/10 text-[#9AA6B8] hover:text-[#F3F1EA]'
          }`}
        >
          All Categories
        </button>
        {SKILL_CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCat(c.id)}
            className={`px-3 py-1.5 rounded-lg font-mono text-[11px] border transition-colors cursor-pointer ${
              cat === c.id
                ? 'bg-accent text-[#07090D] border-transparent font-semibold'
                : 'bg-white/[0.03] border-white/10 text-[#9AA6B8] hover:text-[#F3F1EA]'
            }`}
          >
            {c.title}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCategories.map((category) => (
          <SpotlightCard key={category.id} className="p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-base text-[#F3F1EA]">{category.title}</h3>
              <span className="font-mono text-[10px] text-[#667387]">{category.items.length}</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.items.map((item) => {
                const active = lens === 'all' || item.roles.includes(lens)
                return (
                  <div
                    key={item.name}
                    className={`px-3 py-2 rounded-xl border text-xs transition-all duration-300 flex items-center gap-2 ${
                      active
                        ? 'bg-white/[0.05] border-white/12 text-[#F3F1EA]'
                        : 'bg-white/[0.015] border-white/5 text-[#556072] opacity-45'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        active ? 'bg-accent' : 'bg-white/20'
                      }`}
                    />
                    <span className="font-medium">{item.name}</span>
                  </div>
                )
              })}
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Soft Skills Ribbon */}
      <div className="mt-6 p-5 rounded-2xl bg-[#0C1017]/80 border border-white/8 flex flex-wrap items-center gap-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent mr-2">
          Core Mindset
        </span>
        {SOFT_SKILLS.map((s) => (
          <span
            key={s}
            className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs text-[#C8D0DC]"
          >
            {s}
          </span>
        ))}
      </div>
    </section>
  )
}
