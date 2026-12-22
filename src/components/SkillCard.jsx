import SpotlightCard from './SpotlightCard'

const LEVEL_STYLES = {
  Core: 'bg-emerald-500/12 text-emerald-300 border-emerald-500/25',
  Working: 'bg-sky-500/12 text-sky-300 border-sky-500/25',
  Trained: 'bg-amber-500/12 text-amber-300 border-amber-500/25',
  Foundational: 'bg-white/[0.06] text-[#C8D0DC] border-white/12',
}

export default function SkillCard({ category, lens = 'all' }) {
  return (
    <SpotlightCard className="p-5 sm:p-6 h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-base text-[#F3F1EA]">{category.title}</h3>
        <span className="font-mono text-[10px] text-[#667387]">{category.items.length} skills</span>
      </div>

      <div className="space-y-2">
        {category.items.map((item) => {
          const active = lens === 'all' || item.roles.includes(lens)
          return (
            <div
              key={item.name}
              className={`px-3 py-2.5 rounded-xl border text-xs transition-all duration-300 flex items-center justify-between gap-2 ${
                active
                  ? 'bg-white/[0.04] border-white/10 text-[#F3F1EA]'
                  : 'bg-white/[0.015] border-white/5 text-[#556072] opacity-45'
              }`}
            >
              <span className="flex items-center gap-2 min-w-0">
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: active ? 'var(--accent)' : 'rgba(255,255,255,0.2)' }}
                />
                <span className="font-medium truncate">{item.name}</span>
              </span>
              {item.level && (
                <span
                  className={`px-2 py-0.5 rounded-md border font-mono text-[9px] uppercase tracking-wider shrink-0 ${
                    LEVEL_STYLES[item.level] || LEVEL_STYLES.Foundational
                  }`}
                >
                  {item.level}
                </span>
              )}
            </div>
          )
        })}
      </div>
    </SpotlightCard>
  )
}
