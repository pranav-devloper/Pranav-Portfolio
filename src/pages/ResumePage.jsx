import { Download, Github, Linkedin, Mail, MapPin, Phone, BadgeCheck } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { CERTIFICATES, EXPERIENCES, LENSES, PROFILE, PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData'

export default function ResumePage({ lens, setLens, onOpenCertificate }) {
  const activeLens = LENSES.find((l) => l.id === lens) || LENSES[0]

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14">
      <div className="no-print">
        <PageHeader
          index="07"
          eyebrow="Resume"
          title="Formatted unified resume."
          subtitle="Switch Role Lens to tailor the headline summary, then click Download Resume PDF to save a clean, print-formatted A4 PDF directly from your browser."
        >
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-accent text-[#07090D] font-display font-semibold text-sm hover:brightness-110 transition-all cursor-pointer shadow-[0_12px_32px_-10px_rgba(var(--accent-rgb),0.55)]"
          >
            <Download className="w-4 h-4" />
            Download Resume PDF
          </button>
        </PageHeader>

        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="font-mono text-[11px] text-[#7E8BA0] mr-1">Summary lens:</span>
          {LENSES.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setLens(l.id)}
              className={`px-3 py-1 rounded-lg font-mono text-[11px] border cursor-pointer transition-colors ${
                lens === l.id
                  ? 'bg-accent text-[#07090D] border-transparent font-semibold'
                  : 'bg-white/[0.03] border-white/10 text-[#9AA6B8] hover:text-[#F3F1EA]'
              }`}
            >
              {l.badge}
            </button>
          ))}
        </div>
      </div>

      {/* Print-Friendly A4 Sheet */}
      <article className="print-sheet rounded-3xl bg-[#0D1118] border border-white/12 p-6 sm:p-10 space-y-7 shadow-2xl">
        {/* Header */}
        <div className="pb-5 border-b border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F3F1EA] tracking-tight">
              {PROFILE.fullName}
            </h2>
            <p className="font-mono text-xs sm:text-sm text-accent print-accent mt-1">
              {activeLens.badge === 'Unified Engineer'
                ? 'Full Stack Developer · Data Engineer · AI/ML Engineer'
                : activeLens.badge}
            </p>
          </div>
          <div className="space-y-1 text-xs text-[#C8D0DC] print-muted sm:text-right font-mono">
            <div className="inline-flex sm:justify-end items-center gap-1.5 w-full">
              <Mail className="w-3 h-3 text-accent" />
              {PROFILE.email}
            </div>
            <div className="inline-flex sm:justify-end items-center gap-1.5 w-full">
              <Phone className="w-3 h-3 text-accent" />
              {PROFILE.phone}
            </div>
            <div className="inline-flex sm:justify-end items-center gap-1.5 w-full">
              <MapPin className="w-3 h-3 text-accent" />
              {PROFILE.locationShort}, India
            </div>
            <div className="flex sm:justify-end gap-3 pt-1 text-[11px]">
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
                <Github className="w-3 h-3" /> github.com/{PROFILE.githubHandle}
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
                <Linkedin className="w-3 h-3" /> LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Summary */}
        <section>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent print-accent mb-2">
            Professional Summary
          </h3>
          <p className="text-xs sm:text-sm text-[#C8D0DC] leading-relaxed">{activeLens.summary}</p>
        </section>

        {/* Education */}
        <section>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent print-accent mb-3">
            Education
          </h3>
          <div className="space-y-2.5 text-xs sm:text-sm">
            <div className="flex flex-wrap justify-between gap-2">
              <div>
                <div className="font-semibold text-[#F3F1EA]">{PROFILE.degree}</div>
                <div className="text-[#9AA6B8] print-muted">
                  {PROFILE.college}, {PROFILE.university} · Enrollment {PROFILE.enrollment}
                </div>
              </div>
              <div className="font-mono text-xs text-[#9AA6B8] print-muted sm:text-right">
                <div>{PROFILE.eduPeriod}</div>
                <div className="font-semibold text-[#F3F1EA]">CGPA: {PROFILE.cgpa} / {PROFILE.cgpaMax}</div>
              </div>
            </div>
            <div className="flex flex-wrap justify-between gap-2 pt-2 border-t border-white/6">
              <div>
                <div className="font-medium text-[#F3F1EA]">{PROFILE.highSchool.title}</div>
                <div className="text-[#9AA6B8] print-muted">{PROFILE.highSchool.board}</div>
              </div>
              <div className="font-mono text-xs text-[#9AA6B8] print-muted">{PROFILE.highSchool.period}</div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent print-accent mb-3">
            Internship Experience
          </h3>
          <div className="space-y-4">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="text-xs sm:text-sm">
                <div className="flex flex-wrap justify-between gap-1">
                  <div>
                    <span className="font-semibold text-[#F3F1EA]">{exp.role}</span>{' '}
                    <span className="text-accent print-accent">— {exp.company}</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#9AA6B8] print-muted">{exp.period}</span>
                </div>
                <ul className="mt-1.5 space-y-1 text-xs text-[#9AA6B8] print-muted list-disc pl-4">
                  {exp.details.slice(0, 2).map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent print-accent mb-3">
            Selected Projects
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {PROJECTS.map((p) => (
              <div key={p.id} className="p-3 rounded-xl bg-white/[0.025] border border-white/8 print-chip">
                <div className="font-semibold text-[#F3F1EA]">
                  {p.title} <span className="font-mono text-[10px] text-[#7E8BA0] print-muted">({p.year})</span>
                </div>
                <div className="text-[11px] text-[#9AA6B8] print-muted mt-1 leading-relaxed">
                  {p.summary}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent print-accent mb-3">
            Technical Skills
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.id} className="leading-relaxed">
                <span className="font-semibold text-[#F3F1EA]">{cat.title}: </span>
                <span className="text-[#9AA6B8] print-muted">
                  {cat.items.map((i) => i.name).join(', ')}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications & Languages */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/8">
          <section>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent print-accent mb-2.5">
              Verified Certifications
            </h3>
            <ul className="space-y-1.5 text-xs text-[#C8D0DC] print-muted">
              {CERTIFICATES.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-2">
                  <span>• {c.shortTitle} ({c.dateIssued})</span>
                  <button
                    type="button"
                    onClick={() => onOpenCertificate(c.id)}
                    className="no-print text-emerald-300 hover:underline inline-flex items-center gap-1 font-mono text-[10px] cursor-pointer"
                  >
                    <BadgeCheck className="w-3 h-3" /> Verify
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent print-accent mb-2.5">
              Languages
            </h3>
            <div className="flex flex-wrap gap-2 text-xs">
              {PROFILE.languages.map((l) => (
                <span
                  key={l.name}
                  className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[#C8D0DC] print-chip"
                >
                  {l.name} — {l.level}
                </span>
              ))}
            </div>
          </section>
        </div>
      </article>
    </div>
  )
}
