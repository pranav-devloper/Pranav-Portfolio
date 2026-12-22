import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Code2,
  Cpu,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react'
import SpotlightCard from '../components/SpotlightCard'
import ProjectCard from '../components/ProjectCard'
import { ACHIEVEMENTS, LENSES, PROFILE, PROJECTS } from '../data/portfolioData'

const SKILLS_PREVIEW = [
  { label: 'Full Stack Web', icon: Code2, items: ['React', 'JavaScript', 'Node.js', 'Flask', 'REST APIs', 'Tailwind CSS'], color: '#38BDF8' },
  { label: 'Data & Databases', icon: Database, items: ['Python', 'SQL', 'ETL/ELT', 'MySQL', 'PostgreSQL', 'MongoDB'], color: '#34D399' },
  { label: 'AI / ML & Cloud', icon: Cpu, items: ['RAG', 'LLaMA-2', 'SVM & k-NN', 'Agentic AI', 'IBM Cloud', 'Edge Computing'], color: '#FB7185' },
]

export default function HomePage({ lens, setLens, onOpenCertificate }) {
  const activeLens = LENSES.find((l) => l.id === lens) || LENSES[0]
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 3)
  const latestAchievements = ACHIEVEMENTS.slice(0, 3)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 space-y-24">
      {/* HERO SECTION */}
      <section className="min-h-[76svh] flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center gap-3 mb-7"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[11px] text-[#D8D4C9]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            {PROFILE.availability}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Intro */}
          <div className="lg:col-span-8">
            <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-accent lens-transition mb-4 leading-relaxed">
              <span className="block">{PROFILE.fullName}</span>
              <span className="block mt-1 text-[#C8D0DC]">GTU B.E.–CE ’{PROFILE.gradYear}</span>
            </p>

            <h1 className="font-display font-bold text-[clamp(2.7rem,6.6vw,5.6rem)] leading-[0.96] tracking-[-0.035em] text-[#F3F1EA]">
              One engineer.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F3F1EA] via-[var(--accent)] to-[#F3F1EA] lens-transition">
                Every layer.
              </span>
            </h1>

            <div className="mt-6 min-h-[104px] sm:min-h-[92px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLens.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="inline-flex items-center gap-2 mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-accent" />
                    <span className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                      {activeLens.badge}
                    </span>
                  </div>
                  <p className="text-base sm:text-lg text-[#9AA6B8] max-w-2xl leading-relaxed">
                    {activeLens.tagline}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-accent text-[#07090D] font-display font-semibold text-sm hover:brightness-110 transition-all shadow-[0_12px_32px_-10px_rgba(var(--accent-rgb),0.55)]"
              >
                View Projects
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/resume"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/12 text-[#F3F1EA] font-medium text-sm transition-colors"
              >
                <Download className="w-4 h-4 text-accent" />
                Download Resume
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-[#C8D0DC] hover:text-[#F3F1EA] font-medium text-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </Link>
            </div>

            {/* Compact Role Lens Switcher */}
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#667387] mr-1">
                Role Lens:
              </span>
              {LENSES.map((item) => {
                const selected = lens === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLens(item.id)}
                    className={`px-3 py-1.5 rounded-lg font-mono text-[11px] font-medium border transition-all cursor-pointer ${
                      selected
                        ? 'text-[#07090D] border-transparent'
                        : 'text-[#9AA6B8] border-white/10 bg-white/[0.03] hover:text-[#F3F1EA] hover:bg-white/[0.07]'
                    }`}
                    style={selected ? { backgroundColor: item.accent } : undefined}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right Profile Photo Card — Fixed Size & Fixed Position */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <SpotlightCard className="w-[300px] sm:w-[320px] shrink-0 p-5 text-center">
              <div className="w-[220px] h-[260px] mx-auto rounded-2xl overflow-hidden border border-accent bg-[#0B0E14] shadow-[0_18px_45px_-20px_rgba(var(--accent-rgb),0.55)] lens-transition">
                <img
                  src="https://res.cloudinary.com/jckkg4w5/image/upload/f_auto,q_auto/56101"
                  alt="Pranav Champaneri portrait"
                  width="220"
                  height="260"
                  className="w-full h-full object-cover object-top select-none"
                />
              </div>

              <h2 className="font-display font-bold text-xl text-[#F3F1EA] mt-4">
                {PROFILE.name}
              </h2>
              <p className="font-mono text-[11px] text-accent mt-1">
                Full Stack · Data Eng · AI/ML
              </p>
              <p className="text-xs text-[#9AA6B8] mt-1.5 inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-accent" />
                {PROFILE.locationShort}, India
              </p>

              <div className="mt-4 pt-3.5 border-t border-white/8 grid grid-cols-2 gap-2.5 text-left">
                <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/6">
                  <div className="font-display font-bold text-lg text-[#F3F1EA]">{PROFILE.cgpa}</div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-[#7E8BA0]">GTU CGPA</div>
                </div>
                <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/6">
                  <div className="font-display font-bold text-lg text-[#F3F1EA]">4</div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-[#7E8BA0]">Internships</div>
                </div>
              </div>

              <div className="mt-3.5 flex items-center justify-center gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-xs text-[#C8D0DC] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-xs text-[#C8D0DC] transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
              </div>
            </SpotlightCard>
          </div>
        </div>

        {/* Dynamic Metrics Strip */}
        <div className="mt-14 pt-8 border-t border-white/8 grid grid-cols-2 md:grid-cols-4 gap-5">
          {activeLens.heroMetrics.map((m) => (
            <div key={`${activeLens.id}-${m.label}`}>
              <div className="font-display font-bold text-2xl sm:text-3xl text-[#F3F1EA]">
                {m.value}
              </div>
              <div className="text-xs sm:text-sm text-[#C8D0DC] mt-0.5">{m.label}</div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#667387]">
                {m.sub}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SELECTED SKILLS PREVIEW */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-2">
              Selected Skills
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-4xl text-[#F3F1EA]">
              Built across web, data & AI.
            </h2>
          </div>
          <Link
            to="/skills"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
          >
            View all 8 categories
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SKILLS_PREVIEW.map((group) => {
            const Icon = group.icon
            return (
              <SpotlightCard key={group.label} className="p-6">
                <div className="flex items-center gap-2.5 mb-4">
                  <Icon className="w-4 h-4" style={{ color: group.color }} />
                  <h3 className="font-display font-semibold text-base text-[#F3F1EA]">
                    {group.label}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/8 font-mono text-[11px] text-[#C8D0DC]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            )
          })}
        </div>
      </section>

      {/* FEATURED PROJECTS PREVIEW */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-2">
              Featured Projects
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-4xl text-[#F3F1EA]">
              Highlights from the build log.
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
          >
            Explore all {PROJECTS.length} projects & live labs
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} lens={lens} />
          ))}
        </div>
      </section>

      {/* LATEST ACHIEVEMENTS PREVIEW */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-2">
              Latest Achievements
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-4xl text-[#F3F1EA]">
              Hackathons & verified credentials.
            </h2>
          </div>
          <Link
            to="/achievements"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
          >
            See all achievements & certificates
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {latestAchievements.map((ach) => (
            <SpotlightCard key={ach.title} className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Award className="w-4 h-4 text-accent" />
                  <span className="px-2 py-0.5 rounded bg-white/[0.05] border border-white/10 font-mono text-[10px] text-[#C8D0DC]">
                    {ach.tag}
                  </span>
                </div>
                <h3 className="font-display font-bold text-base text-[#F3F1EA]">{ach.title}</h3>
                <div className="font-mono text-[11px] text-accent mt-1">{ach.subtitle}</div>
                <p className="text-xs text-[#9AA6B8] mt-2.5 leading-relaxed">{ach.detail}</p>
              </div>
              {ach.certId && (
                <button
                  type="button"
                  onClick={() => onOpenCertificate(ach.certId)}
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300 hover:underline cursor-pointer w-fit"
                >
                  <BadgeCheck className="w-3.5 h-3.5" />
                  Inspect certificate
                </button>
              )}
            </SpotlightCard>
          ))}
        </div>
      </section>
    </div>
  )
}
