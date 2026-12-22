import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Sparkles, Terminal, Layers } from 'lucide-react'
import { LENSES, PROFILE } from '../data/portfolioData'

export default function Hero({ lens, setLens, onOpenPalette }) {
  const activeLens = LENSES.find((l) => l.id === lens) || LENSES[0]

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Top status bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="flex flex-wrap items-center gap-3 mb-8"
      >
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[11px] text-[#D8D4C9]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          {PROFILE.availability}
        </span>
        <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-[#667387]">
          <Layers className="w-3.5 h-3.5 text-accent lens-transition" />
          Interactive Role Lens — switch below to reshape the entire portfolio
        </span>
      </motion.div>

      {/* Main Split Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
        <div className="lg:col-span-8">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="font-mono text-xs sm:text-sm tracking-[0.22em] uppercase text-accent lens-transition mb-4"
          >
            {PROFILE.fullName} · B.E. CE ’{PROFILE.gradYear}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="font-display font-bold text-[clamp(2.85rem,7.2vw,6.2rem)] leading-[0.94] tracking-[-0.035em] text-[#F3F1EA]"
          >
            One engineer.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F3F1EA] via-[var(--accent)] to-[#F3F1EA] lens-transition">
              Every layer.
            </span>
          </motion.h1>

          {/* Animated active lens tagline */}
          <div className="mt-6 min-h-[76px] sm:min-h-[68px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLens.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
              >
                <div className="inline-flex items-center gap-2 mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-accent" />
                  <span className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                    Active Lens · {activeLens.badge}
                  </span>
                </div>
                <p className="text-base sm:text-lg text-[#9AA6B8] max-w-2xl leading-relaxed">
                  {activeLens.tagline}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side: Interactive Role Lens Console */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22 }}
          className="lg:col-span-4"
        >
          <div className="p-4 sm:p-5 rounded-2xl bg-[#0D1118]/85 backdrop-blur-xl border border-white/10 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#667387]">
                Role Lens Selector
              </span>
              <span className="font-mono text-[10px] text-accent">
                4 / 4 Active
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Switch portfolio role lens">
              {LENSES.map((item) => {
                const isSelected = lens === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setLens(item.id)}
                    className={`relative px-3.5 py-3 rounded-xl text-left transition-all cursor-pointer border overflow-hidden ${
                      isSelected
                        ? 'text-[#07090D] border-transparent font-semibold shadow-lg'
                        : 'text-[#C8D0DC] border-white/8 bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/15'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="heroLensFill"
                        className="absolute inset-0 -z-10"
                        style={{ backgroundColor: item.accent }}
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      />
                    )}
                    <span className="block font-mono text-[10px] tracking-widest opacity-80">
                      {item.shortLabel}
                    </span>
                    <span className="block font-display text-sm font-semibold mt-0.5">
                      {item.label}
                    </span>
                  </button>
                )
              })}
            </div>

            <p className="mt-3 pt-3 border-t border-white/8 text-[11px] leading-relaxed text-[#7E8BA0]">
              All roles belong to Pranav. Toggling a lens dynamically highlights matching projects, skills, internships, and canvas physics.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Action Buttons + Socials */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.28 }}
        className="mt-10 flex flex-wrap items-center gap-3"
      >
        <a
          href="#projects"
          className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-accent text-[#07090D] font-display font-semibold text-sm hover:brightness-110 transition-all shadow-[0_12px_32px_-10px_rgba(var(--accent-rgb),0.55)]"
        >
          Explore Projects
          <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
        </a>
        <a
          href="#labs"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/12 text-[#F3F1EA] font-medium text-sm transition-colors"
        >
          Try Interactive Labs
        </a>
        <a
          href="#terminal"
          className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-[#9AA6B8] hover:text-[#F3F1EA] font-mono text-xs transition-colors"
        >
          <Terminal className="w-3.5 h-3.5 text-accent" />
          pranav@gtu:~$
        </a>
        <button
          type="button"
          onClick={onOpenPalette}
          className="hidden sm:inline-flex items-center gap-2 px-4 py-3 rounded-xl text-[#9AA6B8] hover:text-[#F3F1EA] font-mono text-xs transition-colors cursor-pointer"
        >
          Press <kbd className="px-1.5 py-0.5 rounded bg-white/8 border border-white/12 text-[#F3F1EA]">Ctrl+K</kbd> to jump
        </button>

        <div className="flex items-center gap-2 ml-auto">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-xs text-[#C8D0DC] hover:text-white transition-colors"
            aria-label="GitHub profile"
          >
            <Github className="w-4 h-4" />
            <span className="hidden sm:inline">GitHub</span>
            <ArrowUpRight className="w-3 h-3 opacity-60" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-xs text-[#C8D0DC] hover:text-white transition-colors"
            aria-label="LinkedIn profile"
          >
            <Linkedin className="w-4 h-4" />
            <span className="hidden sm:inline">LinkedIn</span>
            <ArrowUpRight className="w-3 h-3 opacity-60" />
          </a>
        </div>
      </motion.div>

      {/* Dynamic Telemetry Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.36 }}
        className="mt-14 pt-8 border-t border-white/8 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
      >
        {activeLens.heroMetrics.map((m, i) => (
          <motion.div
            key={`${activeLens.id}-${m.label}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="group"
          >
            <div className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#F3F1EA] group-hover:text-accent transition-colors">
              {m.value}
            </div>
            <div className="text-xs sm:text-sm font-medium text-[#C8D0DC] mt-1">{m.label}</div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#667387] mt-0.5">
              {m.sub}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
