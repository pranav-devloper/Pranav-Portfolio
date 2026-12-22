import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Award, BadgeCheck, Briefcase, ChevronDown, MapPin, Calendar, Sparkles, Eye } from 'lucide-react'
import SpotlightCard from './SpotlightCard'
import { ACHIEVEMENTS, CERTIFICATES, EXPERIENCES } from '../data/portfolioData'

const ROLE_DOTS = {
  fullstack: '#38BDF8',
  data: '#34D399',
  aiml: '#FB7185',
}

export default function ExperienceTimeline({ lens, onOpenCertificate }) {
  const [openId, setOpenId] = useState(EXPERIENCES[0].id)

  return (
    <section id="experience" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent lens-transition mb-2">
            04 / Experience & Credentials
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#F3F1EA]">
            4 industry internships in 2026.
          </h2>
        </div>
        <p className="text-sm text-[#9AA6B8] max-w-md">
          Click any role to inspect deliverables across AI/ML, Data Science, RAG, and Full Stack Development.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Expandable Timeline */}
        <div className="lg:col-span-8 space-y-3">
          {EXPERIENCES.map((exp, i) => {
            const expanded = openId === exp.id
            const matchesLens = lens === 'all' || exp.roles.includes(lens)

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <SpotlightCard
                  className={`transition-all duration-300 ${
                    matchesLens ? 'opacity-100' : 'opacity-45 hover:opacity-90'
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
                              Relevant to lens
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

                        <h3 className="font-display font-bold text-lg sm:text-xl text-[#F3F1EA]">
                          {exp.role}
                        </h3>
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

                      <div className="flex items-center gap-2">
                        <ChevronDown
                          className={`w-4 h-4 text-[#9AA6B8] transition-transform duration-300 ${
                            expanded ? 'rotate-180 text-accent' : ''
                          }`}
                        />
                      </div>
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
                        transition={{ duration: 0.28 }}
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
              </motion.div>
            )
          })}
        </div>

        {/* Right: Achievements & Verified Credentials Vault */}
        <div className="lg:col-span-4 space-y-4">
          <SpotlightCard className="p-5 sm:p-6 border-emerald-500/25">
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-emerald-300">
                <BadgeCheck className="w-3.5 h-3.5" />
                Verified Credentials
              </span>
              <span className="font-mono text-[10px] text-[#7E8BA0]">{CERTIFICATES.length} PDFs</span>
            </div>
            <h3 className="font-display font-bold text-lg text-[#F3F1EA]">
              Certificate Vault
            </h3>
            <p className="text-xs text-[#9AA6B8] mt-1 leading-relaxed">
              Click any credential below to inspect the official verified details.
            </p>
            <div className="mt-4 space-y-2">
              {CERTIFICATES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onOpenCertificate(c.id)}
                  className="w-full p-3 rounded-xl bg-white/[0.03] hover:bg-emerald-500/10 border border-white/8 hover:border-emerald-500/35 text-left transition-colors cursor-pointer flex items-center justify-between gap-2 group"
                >
                  <div className="min-w-0">
                    <div className="font-display font-semibold text-xs text-[#F3F1EA] truncate">
                      {c.shortTitle}
                    </div>
                    <div className="font-mono text-[10px] text-[#7E8BA0] truncate mt-0.5">
                      {c.stuId ? `STU: ${c.stuId}` : c.certCode ? `ID: ${c.certCode}` : c.enrollment ? `ID: ${c.enrollment}` : c.dateIssued}
                    </div>
                  </div>
                  <Eye className="w-3.5 h-3.5 text-emerald-400 shrink-0 opacity-70 group-hover:opacity-100" />
                </button>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-5 sm:p-6">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-accent mb-4">
              <Award className="w-4 h-4" />
              Achievements
            </div>
            <div className="space-y-4">
              {ACHIEVEMENTS.map((ach) => (
                <div key={ach.title} className="pb-3.5 border-b border-white/6 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display font-semibold text-sm text-[#F3F1EA]">{ach.title}</h4>
                    <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-white/[0.05] text-[#9AA6B8] shrink-0">
                      {ach.tag}
                    </span>
                  </div>
                  <div className="font-mono text-[10px] text-accent mt-0.5">{ach.subtitle}</div>
                  <p className="text-xs text-[#8C99AC] mt-1.5 leading-relaxed">{ach.detail}</p>
                  {ach.certId && (
                    <button
                      type="button"
                      onClick={() => onOpenCertificate(ach.certId)}
                      className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] text-emerald-300 hover:underline cursor-pointer"
                    >
                      <BadgeCheck className="w-3 h-3" />
                      View certificate
                    </button>
                  )}
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  )
}
