import { motion } from 'framer-motion'
import { BadgeCheck, BookOpen, GraduationCap, MapPin, Calendar } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import SpotlightCard from '../components/SpotlightCard'
import { CERTIFICATES, PROFILE } from '../data/portfolioData'

function CgpaRing({ value = 8.17, max = 10 }) {
  const pct = value / max
  const r = 42
  const circumference = 2 * Math.PI * r
  const offset = circumference * (1 - pct)

  return (
    <div className="relative w-32 h-32 shrink-0">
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
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display font-bold text-3xl text-[#F3F1EA] leading-none">{value}</span>
        <span className="font-mono text-[10px] text-[#7E8BA0] mt-1">/ {max} CGPA</span>
      </div>
    </div>
  )
}

export default function EducationPage({ onOpenCertificate }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 space-y-12">
      <PageHeader
        index="05"
        eyebrow="Education"
        title="Academic foundation & coursework."
        subtitle="Pursuing a Bachelor of Engineering in Computer Engineering under Gujarat Technological University (GTU), complemented by verified industry training."
      />

      {/* Primary Degree Card */}
      <SpotlightCard className="p-6 sm:p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <CgpaRing value={8.17} max={10} />
          <div className="flex-1 space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-accent">
              <GraduationCap className="w-4 h-4" />
              Undergraduate Degree
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F3F1EA]">
              {PROFILE.degree}
            </h2>
            <div className="text-sm sm:text-base text-[#C8D0DC]">{PROFILE.college}</div>
            <div className="text-sm text-accent font-medium">{PROFILE.university}</div>
            <div className="flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-xs text-[#7E8BA0] pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {PROFILE.eduPeriod}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {PROFILE.collegeLocation}
              </span>
              <span>Enrollment: {PROFILE.enrollment}</span>
            </div>
          </div>
        </div>
      </SpotlightCard>

      {/* Secondary Education + Coursework */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <SpotlightCard className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-accent mb-3">
              Higher Secondary
            </div>
            <h3 className="font-display font-bold text-xl text-[#F3F1EA]">
              {PROFILE.highSchool.title}
            </h3>
            <p className="text-sm text-[#C8D0DC] mt-1.5">{PROFILE.highSchool.board}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-[#7E8BA0] mt-3">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {PROFILE.highSchool.period}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {PROFILE.highSchool.location}
              </span>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-white/8 text-xs text-[#7E8BA0]">
            Academic milestone leading to B.E. Computer Engineering (Class of {PROFILE.gradYear}).
          </div>
        </SpotlightCard>

        <SpotlightCard className="lg:col-span-7 p-6 sm:p-7">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-accent mb-4">
            <BookOpen className="w-4 h-4" />
            Relevant Coursework
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {PROFILE.coursework.map((course) => (
              <div
                key={course}
                className="px-4 py-3 rounded-xl bg-white/[0.03] border border-white/8 text-sm text-[#E2E0D8] flex items-center gap-2.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                {course}
              </div>
            ))}
          </div>
        </SpotlightCard>
      </div>

      {/* Certified Training Programs */}
      <SpotlightCard className="p-6 sm:p-8">
        <div className="font-mono text-[11px] uppercase tracking-widest text-accent mb-5">
          Verified Certifications & Training
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CERTIFICATES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onOpenCertificate(c.id)}
              className="p-4 rounded-2xl bg-white/[0.03] hover:bg-emerald-500/10 border border-white/10 hover:border-emerald-500/35 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-display font-semibold text-sm text-[#F3F1EA]">{c.shortTitle}</span>
                <BadgeCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              </div>
              <div className="font-mono text-[10px] text-accent">{c.dateIssued}</div>
              <p className="text-xs text-[#9AA6B8] mt-1.5 line-clamp-2">{c.program}</p>
            </button>
          ))}
        </div>
      </SpotlightCard>
    </div>
  )
}
