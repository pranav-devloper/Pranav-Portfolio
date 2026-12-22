import { Award, BadgeCheck } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import CertificateCard from '../components/CertificateCard'
import SpotlightCard from '../components/SpotlightCard'
import { ACHIEVEMENTS, CERTIFICATES } from '../data/portfolioData'

export default function AchievementsPage({ onOpenCertificate }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 space-y-14">
      <PageHeader
        index="06"
        eyebrow="Achievements & Certifications"
        title="Verified credentials & milestones."
        subtitle="Inspect official internship and training certificates transcribed directly from PDF records, alongside national hackathon participation."
      />

      {/* Verified Certificates Grid */}
      <section>
        <div className="flex items-center justify-between gap-3 mb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400 mb-1">
              Verified Credentials Vault
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F3F1EA]">
              Official Certificates ({CERTIFICATES.length})
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CERTIFICATES.map((cert) => (
            <CertificateCard
              key={cert.id}
              cert={cert}
              onInspect={onOpenCertificate}
            />
          ))}
        </div>
      </section>

      {/* Full Achievements & Recognition List */}
      <section>
        <div className="mb-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-1">
            Recognition & Participation
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F3F1EA]">
            Hackathons, programs & completions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ACHIEVEMENTS.map((ach) => (
            <SpotlightCard key={ach.title} className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[#C8D0DC]">
                    <Award className="w-3 h-3 text-accent" />
                    {ach.tag}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-[#F3F1EA]">{ach.title}</h3>
                <div className="font-mono text-xs text-accent mt-1">{ach.subtitle}</div>
                <p className="text-xs sm:text-sm text-[#9AA6B8] leading-relaxed mt-2.5">{ach.detail}</p>
              </div>
              {ach.certId && (
                <button
                  type="button"
                  onClick={() => onOpenCertificate(ach.certId)}
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300 hover:underline cursor-pointer w-fit"
                >
                  <BadgeCheck className="w-3.5 h-3.5" />
                  Open official certificate
                </button>
              )}
            </SpotlightCard>
          ))}
        </div>
      </section>
    </div>
  )
}
