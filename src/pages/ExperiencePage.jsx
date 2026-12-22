import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BadgeCheck, Briefcase, Calendar, ChevronDown, MapPin, Sparkles, Trophy } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import SpotlightCard from '../components/SpotlightCard'
import { EXPERIENCES, TRAINING_AND_HACKATHONS } from '../data/portfolioData'

const ROLE_DOTS = {
  fullstack: '#38BDF8',
  data: '#34D399',
  aiml: '#FB7185',
}

export default function ExperiencePage({ lens, onOpenCertificate }) {
  const [openId, setOpenId] = useState(EXPERIENCES[0].id)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 space-y-14">
      <PageHeader
        index="04"
        eyebrow="Experience"
        title="Internships, hackathons & training."
        subtitle="Four 2026 industry internships spanning AI/ML, Data Science, Cloud/RAG, and Full Stack Development — click any entry to inspect deliverables."
      />

      {/* Internships Timeline */}
      <div className="relative pl-6 sm:pl-8 border-l border-white/10 space-y-4">
        {EXPERIENCES.map((exp) => {
          const expanded = openId === exp.id
          const matchesLens = lens === 'all' || exp.roles.includes(lens)

          return (
            <div key={exp.id} className="relative">
              {/* Timeline Dot */}
              <span
                className="w-3 h-3 rounded-full absolute -left-[31px] sm:-left-[39px] top-7 border-2 border-[#07090D]"
                style={{ backgroundColor: matchesLens ? 'var(--accent)' : '#334155' }}
              />

              <SpotlightCard
                className={`transition-all duration-300 ${
                  matchesLens ? 'opacity-100' : 'opacity-50 hover:opacity-95'
                } ${expanded ? 'border-accent' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(expanded ? null : exp.id)}
                  className="w-full p-5 sm:p-6 text-left cursor-pointer"
                  aria-expanded={expanded}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[#C8D0DC]">
                          <Briefcase className="w-3 h-3 text-accent" />
                          {exp.status}
                        </span>
                        {lens !== 'all' && matchesLens && (
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-accent">
                            <Sparkles className="w-3 h-3" />
                            Lens Match
                          </span>
                        )}
                        <div className="flex items-center gap-1">
                          {exp.roles.map((r) => (
                            <span
                              key={r}
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: ROLE_DOTS[r] }}
                              title={r}
                            />
                          ))}
                        </div>
                      </div>

                      <h2 className="font-display font-bold text-lg sm:text-xl text-[#F3F1EA]">
                        {exp.role}
                      </h2>
                      <div className="text-sm font-medium text-accent">{exp.company}</div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-[#7E8BA0]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3 h-3" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3 h-3" />
                          {exp.mode}
                        </span>
                      </div>
                    </div>

                    <ChevronDown
                      className={`w-4 h-4 text-[#9AA6B8] transition-transform duration-300 ${
                        expanded ? 'rotate-180 text-accent' : ''
                      }`}
                    />
                  </div>

                  <div className="mt-3 text-xs sm:text-sm text-[#D8D4C9] font-medium">
                    Key Build: <span className="text-[#9AA6B8] font-normal">{exp.highlight}</span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.26 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-white/8 space-y-4">
                        <ul className="space-y-2">
                          {exp.details.map((d) => (
                            <li key={d} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#9AA6B8] leading-relaxed">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <div className="flex flex-wrap gap-1.5">
                            {exp.tags.map((t) => (
                              <span
                                key={t}
                                className="px-2.5 py-0.5 rounded-lg bg-white/[0.04] border border-white/8 font-mono text-[10px] text-[#C8D0DC]"
                              >
                                {t}
                              </span>
                            ))}
                          </div>

                          {exp.certificateId && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                onOpenCertificate(exp.certificateId)
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-300 font-mono text-[11px] font-medium cursor-pointer transition-colors"
                            >
                              <BadgeCheck className="w-3.5 h-3.5" />
                              Inspect Certificate
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </SpotlightCard>
            </div>
          )
        })}
      </div>

      {/* Hackathons & Training Programs */}
      <section>
        <div className="mb-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-1">
            Hackathons & Training Programs
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F3F1EA]">
            Beyond internships.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TRAINING_AND_HACKATHONS.map((item) => (
            <SpotlightCard key={item.id} className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-accent-soft border border-accent text-accent">
                    <Trophy className="w-3 h-3" />
                    {item.type}
                  </span>
                  <span className="font-mono text-[11px] text-[#7E8BA0]">{item.period}</span>
                </div>
                <h3 className="font-display font-bold text-xl text-[#F3F1EA]">{item.title}</h3>
                <div className="font-mono text-xs text-accent mt-1">{item.org}</div>
                <p className="text-xs sm:text-sm text-[#9AA6B8] leading-relaxed mt-3">{item.summary}</p>
              </div>
              {item.certificateId && (
                <button
                  type="button"
                  onClick={() => onOpenCertificate(item.certificateId)}
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300 hover:underline cursor-pointer w-fit"
                >
                  <BadgeCheck className="w-3.5 h-3.5" />
                  Inspect verified certificate
                </button>
              )}
            </SpotlightCard>
          ))}
        </div>
      </section>
    </div>
  )
}
