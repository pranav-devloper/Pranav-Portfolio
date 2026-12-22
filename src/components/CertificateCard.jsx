import { Award, BadgeCheck, Calendar, Eye } from 'lucide-react'
import SpotlightCard from './SpotlightCard'

export default function CertificateCard({ cert, onInspect }) {
  return (
    <SpotlightCard className="p-5 sm:p-6 h-full">
      <div className="flex flex-col justify-between h-full">
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <span
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border font-medium"
            style={{
              color: cert.accentHex,
              backgroundColor: `${cert.accentHex}18`,
              borderColor: `${cert.accentHex}45`,
            }}
          >
            <Award className="w-3 h-3" />
            {cert.programLabel}
          </span>
          <BadgeCheck className="w-4 h-4 text-emerald-400 shrink-0" />
        </div>

        <h3 className="font-display font-bold text-lg text-[#F3F1EA] leading-snug">
          {cert.shortTitle}
        </h3>
        <div className="font-mono text-[11px] text-accent mt-1">{cert.issuer}</div>

        <p className="text-xs text-[#9AA6B8] mt-3 leading-relaxed">
          {cert.description || cert.program}
        </p>

        {cert.topics && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {cert.topics.slice(0, 4).map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/8 font-mono text-[10px] text-[#C8D0DC]"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-5 pt-4 border-t border-white/8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#7E8BA0]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3 h-3 text-accent" />
            {cert.dateIssued}
          </span>
          <span className="truncate max-w-[180px]">
            {cert.stuId ? `STU: ${cert.stuId}` : cert.certCode ? `ID: ${cert.certCode}` : `ID: ${cert.enrollment}`}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onInspect(cert.id)}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-200 font-display font-semibold text-xs transition-colors cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          Inspect Official Certificate
        </button>
      </div>
      </div>
    </SpotlightCard>
  )
}
