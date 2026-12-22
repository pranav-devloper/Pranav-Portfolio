import { useMemo, useState } from 'react'
import { Search, Sparkles } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import SkillCard from '../components/SkillCard'
import { SKILL_CATEGORIES, SOFT_SKILLS } from '../data/portfolioData'

export default function SkillsPage({ lens }) {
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12">
      <PageHeader
        index="02"
        eyebrow="Skills"
        title="Technical capabilities across 8 core domains."
        subtitle="Qualitative labels (Core, Working, Trained, Foundational) reflect hands-on usage across projects, coursework, and verified internships — with no invented percentages."
      >
        <div className="flex flex-wrap items-center gap-2.5">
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
      </PageHeader>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-1.5 mb-8">
        <button
          type="button"
          onClick={() => setCat('all')}
          className={`px-3 py-1.5 rounded-lg font-mono text-[11px] border transition-colors cursor-pointer ${
            cat === 'all'
              ? 'bg-accent text-[#07090D] border-transparent font-semibold'
              : 'bg-white/[0.03] border-white/10 text-[#9AA6B8] hover:text-[#F3F1EA]'
          }`}
        >
          All Categories ({SKILL_CATEGORIES.length})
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

      {/* 8-Category Grid */}
      {filteredCategories.length === 0 ? (
        <div className="py-16 text-center font-mono text-xs text-[#7E8BA0] border border-white/8 rounded-2xl bg-white/[0.02]">
          No skills match “{query}”.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCategories.map((category) => (
            <SkillCard key={category.id} category={category} lens={lens} />
          ))}
        </div>
      )}

      {/* Soft Skills Ribbon */}
      <div className="mt-8 p-5 rounded-2xl bg-[#0C1017]/80 border border-white/8 flex flex-wrap items-center gap-2.5">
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
    </div>
  )
}
