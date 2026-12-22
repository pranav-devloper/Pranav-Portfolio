import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, MapPin, Globe2, BookOpen, Cpu, Database, Code2, Sparkles } from 'lucide-react'
import SpotlightCard from './SpotlightCard'
import { LENSES, PROFILE } from '../data/portfolioData'

function LiveISTClock() {
  const [time, setTime] = useState('')
  const [date, setDate] = useState('')

  useEffect(() => {
    const update = () => {
      const now = new Date()
      setTime(
        now.toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }),
      )
      setDate(
        now.toLocaleDateString('en-IN', {
          timeZone: 'Asia/Kolkata',
          weekday: 'short',
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
      )
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div>
      <div className="font-mono text-2xl sm:text-[26px] font-semibold text-[#F3F1EA] tracking-tight tabular-nums">
        {time || '--:--:--'}
      </div>
      <div className="font-mono text-[11px] text-[#7E8BA0] mt-1">{date} · IST (UTC+5:30)</div>
    </div>
  )
}

function CgpaRing({ value = 8.17, max = 10 }) {
  const pct = value / max
  const r = 42
  const circumference = 2 * Math.PI * r
  const offset = circumference * (1 - pct)

  return (
    <div className="relative w-28 h-28 shrink-0">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="7" />
        <motion.circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display font-bold text-2xl text-[#F3F1EA] leading-none">{value}</span>
        <span className="font-mono text-[10px] text-[#7E8BA0] mt-1">/ {max}</span>
      </div>
    </div>
  )
}

const ROLE_CARDS = [
  { id: 'fullstack', title: 'Full Stack Dev', icon: Code2, note: 'React · Node · Flask · REST', color: '#38BDF8' },
  { id: 'data', title: 'Data Engineer', icon: Database, note: 'Python · SQL · ETL · Warehousing', color: '#34D399' },
  { id: 'aiml', title: 'AI / ML Engineer', icon: Cpu, note: 'RAG · LLaMA-2 · SVM · k-NN', color: '#FB7185' },
]

export default function IdentityBento({ lens, setLens }) {
  const activeLens = LENSES.find((l) => l.id === lens) || LENSES[0]

  return (
    <section id="overview" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent lens-transition mb-2">
            01 / Identity Matrix
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#F3F1EA]">
            Built across the stack.
          </h2>
        </div>
        <p className="font-mono text-xs text-[#7E8BA0]">
          Enrollment <span className="text-[#C8D0DC]">{PROFILE.enrollment}</span> · GTU
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Main Profile Narrative (7 cols) */}
        <SpotlightCard className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-soft border border-accent text-accent font-mono text-[11px] mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              {activeLens.badge} View
            </div>
            <h3 className="font-display text-2xl sm:text-[28px] font-semibold leading-snug text-[#F3F1EA]">
              Turning complex data, APIs, and models into products people actually use.
            </h3>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#9AA6B8]">
              {activeLens.summary}
            </p>
          </div>

          {/* Interactive Role Triad */}
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {ROLE_CARDS.map((rc) => {
              const Icon = rc.icon
              const isSelected = lens === rc.id
              return (
                <button
                  key={rc.id}
                  type="button"
                  onClick={() => setLens(lens === rc.id ? 'all' : rc.id)}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer group ${
                    isSelected
                      ? 'bg-white/[0.08] border-white/25'
                      : 'bg-white/[0.02] border-white/8 hover:bg-white/[0.05] hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Icon className="w-4 h-4" style={{ color: rc.color }} />
                    <span
                      className={`w-2 h-2 rounded-full transition-opacity ${
                        isSelected ? 'opacity-100' : 'opacity-25 group-hover:opacity-60'
                      }`}
                      style={{ backgroundColor: rc.color }}
                    />
                  </div>
                  <div className="font-display font-semibold text-sm text-[#F3F1EA]">{rc.title}</div>
                  <div className="font-mono text-[10px] text-[#7E8BA0] mt-1">{rc.note}</div>
                </button>
              )
            })}
          </div>
        </SpotlightCard>

        {/* Education + CGPA Ring (5 cols) */}
        <SpotlightCard className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#9AA6B8]">
              <GraduationCap className="w-4 h-4 text-accent" />
              Education
            </span>
            <span className="font-mono text-[11px] text-[#667387]">{PROFILE.eduPeriod}</span>
          </div>

          <div className="flex items-center gap-5 my-2">
            <CgpaRing value={8.17} max={10} />
            <div>
              <div className="font-display font-semibold text-lg leading-tight text-[#F3F1EA]">
                B.E. Computer Engineering
              </div>
              <div className="text-xs sm:text-sm text-[#9AA6B8] mt-1.5">{PROFILE.college}</div>
              <div className="font-mono text-[11px] text-accent mt-1">{PROFILE.university}</div>
              <div className="font-mono text-[10px] text-[#667387] mt-0.5">{PROFILE.collegeLocation}</div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-white/8 flex items-center justify-between text-xs">
            <div>
              <span className="text-[#C8D0DC] font-medium">{PROFILE.highSchool.title}</span>
              <span className="block text-[11px] text-[#667387]">GSHSEB · {PROFILE.highSchool.period}</span>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 font-mono text-[10px] text-[#9AA6B8]">
              Class ’{PROFILE.gradYear}
            </span>
          </div>
        </SpotlightCard>

        {/* Location & Live IST Clock (4 cols) */}
        <SpotlightCard className="md:col-span-4 p-6 flex flex-col justify-between min-h-[168px]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#9AA6B8]">
              <MapPin className="w-4 h-4 text-accent" />
              Base Location
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/12 border border-emerald-500/30 font-mono text-[10px] text-emerald-300">
              LIVE
            </span>
          </div>
          <div className="mt-5">
            <LiveISTClock />
            <p className="text-xs text-[#9AA6B8] mt-2">{PROFILE.locationShort}, India</p>
          </div>
        </SpotlightCard>

        {/* Languages (4 cols) */}
        <SpotlightCard className="md:col-span-4 p-6 flex flex-col justify-between min-h-[168px]">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#9AA6B8] mb-4">
            <Globe2 className="w-4 h-4 text-accent" />
            Languages
          </div>
          <div className="space-y-4">
            {PROFILE.languages.map((lang) => (
              <div key={lang.name}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-display font-semibold text-sm text-[#F3F1EA]">{lang.name}</span>
                  <span className="font-mono text-[11px] text-accent">{lang.level}</span>
                </div>
                <div className="flex gap-1.5">
                  {Array.from({ length: lang.max }).map((_, i) => {
                    const fillPct = i + 1 <= Math.floor(lang.score) ? 100 : i < lang.score ? 50 : 0
                    return (
                      <div
                        key={i}
                        className="h-2 flex-1 rounded-full overflow-hidden bg-white/[0.1]"
                      >
                        <motion.div
                          initial={{ width: '0%' }}
                          whileInView={{ width: `${fillPct}%` }}
                          viewport={{ once: true, amount: 'some' }}
                          transition={{ duration: 0.65, delay: i * 0.08, ease: 'easeOut' }}
                          className="h-full rounded-full lens-transition"
                          style={{ backgroundColor: 'var(--accent)' }}
                        />
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </SpotlightCard>

        {/* Relevant Coursework (4 cols) */}
        <SpotlightCard className="md:col-span-4 p-6 flex flex-col justify-between min-h-[168px]">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#9AA6B8] mb-4">
            <BookOpen className="w-4 h-4 text-accent" />
            GTU Coursework
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PROFILE.coursework.map((course) => (
              <span
                key={course}
                className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-accent-soft border border-white/8 hover:border-accent text-[11px] text-[#C8D0DC] hover:text-[#F3F1EA] transition-colors"
              >
                {course}
              </span>
            ))}
          </div>
        </SpotlightCard>
      </div>
    </section>
  )
}
