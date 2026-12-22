import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Compass, Globe2, GraduationCap, MapPin, Sparkles, Target } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import SpotlightCard from '../components/SpotlightCard'
import TerminalSandbox from '../components/TerminalSandbox'
import { ABOUT_DETAILS, PROFILE, SOFT_SKILLS } from '../data/portfolioData'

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
      <div className="font-mono text-2xl font-semibold text-[#F3F1EA] tabular-nums">{time || '--:--:--'}</div>
      <div className="font-mono text-[11px] text-[#7E8BA0] mt-1">{date} · IST (UTC+5:30)</div>
    </div>
  )
}

export default function AboutPage({ lens, setLens, onOpenCertificate }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 space-y-12">
      <PageHeader
        index="01"
        eyebrow="About Me"
        title="Engineer focused on reliable software, clean data & applied AI."
        subtitle={ABOUT_DETAILS.intro}
      >
        <Link
          to="/resume"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-[#07090D] font-display font-semibold text-xs hover:brightness-110 transition-all"
        >
          View Full Resume
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </PageHeader>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Background */}
        <SpotlightCard className="lg:col-span-7 p-6 sm:p-8 space-y-5">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-accent">
            <Compass className="w-4 h-4" />
            My Background
          </div>
          <p className="text-sm sm:text-base text-[#C8D0DC] leading-relaxed">
            {ABOUT_DETAILS.background}
          </p>
          <p className="text-sm text-[#9AA6B8] leading-relaxed">
            I enjoy working across the full engineering lifecycle — understanding a problem, structuring the database or data pipeline, building clean APIs and responsive interfaces, and integrating practical machine learning or RAG models where they genuinely add value.
          </p>

          <div className="pt-3 border-t border-white/8">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#7E8BA0] mb-3">
              Professional Interests
            </div>
            <div className="flex flex-wrap gap-2">
              {ABOUT_DETAILS.interests.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs text-[#C8D0DC]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </SpotlightCard>

        {/* Right Side Cards */}
        <div className="lg:col-span-5 space-y-5">
          <SpotlightCard className="p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-accent">
                <GraduationCap className="w-4 h-4" />
                Education Snapshot
              </span>
              <span className="font-mono text-[11px] text-[#7E8BA0]">CGPA {PROFILE.cgpa}</span>
            </div>
            <div className="font-display font-bold text-lg text-[#F3F1EA]">{PROFILE.degree}</div>
            <div className="text-xs text-[#9AA6B8] mt-1">{PROFILE.college}</div>
            <div className="font-mono text-[11px] text-accent mt-1">{PROFILE.university} · {PROFILE.eduPeriod}</div>
            <Link
              to="/education"
              className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-[#C8D0DC] hover:text-accent transition-colors"
            >
              View coursework & full education
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </SpotlightCard>

          <SpotlightCard className="p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-accent">
                <MapPin className="w-4 h-4" />
                Location & Time
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/12 border border-emerald-500/30 font-mono text-[10px] text-emerald-300">
                LIVE
              </span>
            </div>
            <LiveISTClock />
            <div className="text-xs text-[#9AA6B8] mt-2">{PROFILE.locationFull}</div>
          </SpotlightCard>
        </div>

        {/* Career Goals */}
        <SpotlightCard className="lg:col-span-6 p-6 sm:p-7">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-accent mb-4">
            <Target className="w-4 h-4" />
            Career Goals
          </div>
          <ul className="space-y-3">
            {ABOUT_DETAILS.careerGoals.map((goal) => (
              <li key={goal} className="flex items-start gap-2.5 text-sm text-[#C8D0DC] leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </SpotlightCard>

        {/* Currently Learning */}
        <SpotlightCard className="lg:col-span-6 p-6 sm:p-7">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-accent mb-4">
            <Sparkles className="w-4 h-4" />
            Currently Learning
          </div>
          <ul className="space-y-3">
            {ABOUT_DETAILS.currentlyLearning.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#C8D0DC] leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </SpotlightCard>

        {/* Languages */}
        <SpotlightCard className="lg:col-span-7 p-6 sm:p-7">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-accent mb-5">
            <Globe2 className="w-4 h-4" />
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
                      <div key={i} className="h-2 flex-1 rounded-full overflow-hidden bg-white/[0.1]">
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

        {/* Working Style / Soft Skills */}
        <SpotlightCard className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-accent mb-4">
              How I Work
            </div>
            <div className="flex flex-wrap gap-2">
              {SOFT_SKILLS.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-[#C8D0DC]"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          <p className="text-xs text-[#7E8BA0] mt-5 pt-4 border-t border-white/8">
            Enrollment No. <span className="font-mono text-[#C8D0DC]">{PROFILE.enrollment}</span> · {PROFILE.locationShort}
          </p>
        </SpotlightCard>
      </div>

      {/* Interactive CLI Terminal */}
      <div className="pt-4">
        <TerminalSandbox
          lens={lens}
          setLens={setLens}
          onOpenCertificate={onOpenCertificate}
        />
      </div>
    </div>
  )
}
