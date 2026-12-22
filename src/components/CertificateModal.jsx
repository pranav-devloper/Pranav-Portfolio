import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Award, BadgeCheck, MapPin, Calendar, UserCheck, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react'
import { CERTIFICATES } from '../data/portfolioData'

export default function CertificateModal({ activeCertId, onSelectCert, onClose }) {
  const index = CERTIFICATES.findIndex((c) => c.id === activeCertId)
  const cert = index >= 0 ? CERTIFICATES[index] : null

  useEffect(() => {
    if (!cert) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') {
        const next = (index + 1) % CERTIFICATES.length
        onSelectCert(CERTIFICATES[next].id)
      }
      if (e.key === 'ArrowLeft') {
        const prev = (index - 1 + CERTIFICATES.length) % CERTIFICATES.length
        onSelectCert(CERTIFICATES[prev].id)
      }
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [cert, index, onClose, onSelectCert])

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/82 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Verified certificates viewer"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0D1118] border border-white/15 shadow-2xl"
          >
            {/* Top Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-5 sm:px-6 py-4 bg-[#111722] border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <BadgeCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <div className="font-display font-semibold text-sm text-[#F3F1EA]">
                    Verified Credentials Vault ({index + 1}/{CERTIFICATES.length})
                  </div>
                  <div className="font-mono text-[10px] text-[#7E8BA0]">
                    Transcribed directly from official PDF certificates
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-[#C8D0DC] cursor-pointer"
                aria-label="Close certificate preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Switcher Tabs */}
            <div className="flex flex-wrap gap-1.5 px-5 sm:px-6 py-3 bg-[#0A0E15] border-b border-white/8">
              {CERTIFICATES.map((c) => {
                const active = c.id === cert.id
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onSelectCert(c.id)}
                    className={`px-3 py-1.5 rounded-lg font-mono text-[11px] border transition-colors cursor-pointer ${
                      active
                        ? 'bg-accent text-[#07090D] border-transparent font-semibold'
                        : 'bg-white/[0.03] border-white/10 text-[#9AA6B8] hover:text-[#F3F1EA]'
                    }`}
                  >
                    {c.shortTitle}
                  </button>
                )
              })}
            </div>

            {/* Authentic Paper-Style Certificate Render */}
            <div className="p-5 sm:p-8 bg-gradient-to-br from-[#F7F4EC] via-[#F2EDE1] to-[#ECE6D8] text-[#14171F]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl p-6 sm:p-8 bg-white/85 backdrop-blur-sm shadow-inner border-2"
                  style={{ borderColor: `${cert.accentHex}38` }}
                >
                  {/* Certificate Top Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-black/10">
                    <div>
                      <div
                        className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider font-semibold"
                        style={{ color: cert.accentHex }}
                      >
                        <Award className="w-3.5 h-3.5" />
                        {cert.recognitions.join(' · ')}
                      </div>
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-[#14171F] mt-1">
                        {cert.issuer}
                      </h3>
                      <p className="text-xs italic text-[#4B5563] mt-0.5">{cert.tagline}</p>
                    </div>
                    <div className="text-right font-mono text-xs text-[#374151]">
                      <div className="text-[10px] uppercase tracking-widest text-[#6B7280]">
                        {cert.id === 'sap-code-unnati' ? 'Period' : 'Issued / Completed'}
                      </div>
                      <div className="font-semibold text-[#14171F]">{cert.dateIssued}</div>
                    </div>
                  </div>

                  {/* Body per certificate type */}
                  {cert.id === 'brainybeam' && (
                    <div className="my-6 text-center">
                      <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#6B7280] mb-3">
                        To Whom It May Concern
                      </div>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#1F2937]">
                        This is to certify that{' '}
                        <strong className="font-bold text-[#0F172A]">{cert.recipient}</strong>{' '}
                        (<span className="font-mono text-xs font-semibold">{cert.enrollment}</span>),
                        student of <strong>{cert.college}</strong>, has successfully completed{' '}
                        <strong>{cert.program}</strong> during the period of{' '}
                        <strong>{cert.period}</strong>.
                      </p>
                      <p className="text-xs sm:text-sm text-[#4B5563] mt-3 italic">
                        “During the period of this internship program with us, student of your College/University exposed to different processes and found sincere and hardworking.”
                      </p>
                    </div>
                  )}

                  {cert.id === 'sap-code-unnati' && (
                    <div className="my-6 text-center">
                      <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#0284C7] font-semibold mb-2">
                        {cert.programLabel}
                      </div>
                      <div className="text-xs uppercase tracking-widest text-[#6B7280] mb-2">
                        This certificate is proudly presented to
                      </div>
                      <div className="font-display font-bold text-2xl sm:text-3xl text-[#0284C7] mb-3">
                        {cert.recipient}
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed text-[#1F2937]">
                        from <strong>{cert.college}</strong> — {cert.description}
                      </p>
                      <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                        {cert.topics.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-[#0284C7]/10 text-[#0369A1] border border-[#0284C7]/25"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {cert.id === 'ibm-aicte' && (
                    <div className="my-6 text-center">
                      <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#2563EB] font-semibold mb-2">
                        {cert.programLabel}
                      </div>
                      <div className="text-xs uppercase tracking-widest text-[#6B7280] mb-2">
                        This is to certify that
                      </div>
                      <div className="font-display font-bold text-xl sm:text-2xl text-[#0F172A] bg-slate-100/90 border border-slate-200 rounded-xl py-2.5 px-4 mb-4">
                        {cert.recipient}
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed text-[#1F2937]">
                        {cert.description}
                      </p>
                      <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                        {cert.topics.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-[#2563EB]/10 text-[#1D4ED8] border border-[#2563EB]/25"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="mt-4 text-left p-3 rounded-xl bg-slate-100/90 border border-slate-200 font-mono text-[10px] sm:text-[11px] text-[#334155] space-y-1">
                        <div><strong>Student’s STU ID:</strong> {cert.stuId}</div>
                        <div className="break-all"><strong>Internship ID:</strong> {cert.certCode}</div>
                        <div><strong>Email ID:</strong> {cert.email}</div>
                      </div>
                    </div>
                  )}

                  {/* Bottom Signatory Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-black/10 text-xs">
                    {cert.signatory ? (
                      <div className="flex items-start gap-2.5">
                        <UserCheck className="w-4 h-4 shrink-0 mt-0.5" style={{ color: cert.accentHex }} />
                        <div>
                          <div className="font-bold text-[#14171F]">{cert.signatory}</div>
                          <div className="text-[#4B5563]">{cert.signatoryRole}</div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-[#475569]">
                        <ShieldCheck className="w-4 h-4 text-slate-700 shrink-0" />
                        <span className="font-mono text-[11px]">Verified via Moodle system of record</span>
                      </div>
                    )}

                    <div className="flex items-start gap-2.5 sm:justify-end sm:text-right">
                      {cert.address ? (
                        <>
                          <MapPin className="w-4 h-4 shrink-0 mt-0.5 sm:order-2" style={{ color: cert.accentHex }} />
                          <div className="text-[#4B5563] leading-snug">{cert.address}</div>
                        </>
                      ) : cert.certCode ? (
                        <div className="font-mono text-[10px] sm:text-[11px] font-semibold text-[#1E293B] px-3 py-1.5 rounded-lg bg-black/5 border border-black/10 break-all">
                          {cert.stuId ? `STU: ${cert.stuId}` : `ID: ${cert.certCode}`}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer Controls */}
            <div className="px-5 sm:px-6 py-3.5 bg-[#0A0E15] flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-[#7E8BA0]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelectCert(CERTIFICATES[(index - 1 + CERTIFICATES.length) % CERTIFICATES.length].id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-[#C8D0DC] cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => onSelectCert(CERTIFICATES[(index + 1) % CERTIFICATES.length].id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-[#C8D0DC] cursor-pointer"
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-accent" />
                {cert.footerLeft}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
