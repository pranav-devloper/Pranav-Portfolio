import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import SpotlightCard from '../components/SpotlightCard'
import { PROFILE } from '../data/portfolioData'

export default function ContactPage({ onCopy }) {
  const [form, setForm] = useState({ name: '', email: '', role: 'Full Stack Developer', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Please enter a valid email address.'
    if (form.message.trim().length < 10) next.message = 'Please write at least 10 characters.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const subject = encodeURIComponent(`Portfolio Inquiry (${form.role}) — ${form.name}`)
    const body = encodeURIComponent(`Hi Pranav,\n\n${form.message}\n\nBest regards,\n${form.name}\n${form.email}`)
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12">
      <PageHeader
        index="08"
        eyebrow="Contact"
        title="Let’s build something meaningful."
        subtitle="Open to entry-level Full Stack Developer, Data Engineer, and AI/ML Engineer roles as well as collaborative projects and internships."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Direct Channels */}
        <SpotlightCard className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="font-display font-semibold text-xl text-[#F3F1EA]">
              Direct Channels
            </h2>
            <p className="text-xs sm:text-sm text-[#9AA6B8] leading-relaxed">
              Feel free to reach out via email, phone, LinkedIn, or GitHub. I reply quickly to engineering opportunities and project collaborations.
            </p>

            <div className="space-y-2.5 pt-2">
              <div className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-white/[0.03] border border-white/8">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-accent shrink-0" />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] text-[#667387]">EMAIL</div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-xs sm:text-sm text-[#F3F1EA] hover:text-accent transition-colors truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onCopy(PROFILE.email, 'Email copied to clipboard!')}
                  className="p-2 rounded-lg bg-white/[0.05] hover:bg-accent-soft text-[#9AA6B8] hover:text-accent transition-colors cursor-pointer shrink-0"
                  aria-label="Copy email address"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-white/[0.03] border border-white/8">
                <div className="flex items-center gap-3 min-w-0">
                  <Phone className="w-4 h-4 text-accent shrink-0" />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] text-[#667387]">PHONE</div>
                    <a
                      href={`tel:${PROFILE.phoneRaw}`}
                      className="text-xs sm:text-sm text-[#F3F1EA] hover:text-accent transition-colors block"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onCopy(PROFILE.phone, 'Phone number copied!')}
                  className="p-2 rounded-lg bg-white/[0.05] hover:bg-accent-soft text-[#9AA6B8] hover:text-accent transition-colors cursor-pointer shrink-0"
                  aria-label="Copy phone number"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/8">
                <MapPin className="w-4 h-4 text-accent shrink-0" />
                <div>
                  <div className="font-mono text-[10px] text-[#667387]">LOCATION</div>
                  <div className="text-xs sm:text-sm text-[#C8D0DC]">{PROFILE.locationFull}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-white/8 grid grid-cols-2 gap-2.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-xs font-medium text-[#F3F1EA] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <Github className="w-4 h-4" />
                GitHub
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-xs font-medium text-[#F3F1EA] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>
          </div>
        </SpotlightCard>

        {/* Contact Form with Validation */}
        <SpotlightCard className="lg:col-span-7 p-6 sm:p-8">
          <h2 className="font-display font-semibold text-xl text-[#F3F1EA] mb-1">
            Send a Message
          </h2>
          <p className="text-xs text-[#7E8BA0] mb-6">
            Client-side validated form — prepares a pre-addressed email to {PROFILE.email} (no backend database configured).
          </p>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-widest text-[#7E8BA0] mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, name: e.target.value }))
                    setErrors((prev) => ({ ...prev, name: undefined }))
                  }}
                  placeholder="Hiring Manager / Founder"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#070A10] border border-white/10 focus:border-accent focus:outline-none text-sm text-[#F3F1EA] placeholder:text-[#556072] transition-colors"
                />
                {errors.name && <p className="text-[11px] text-rose-400 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-widest text-[#7E8BA0] mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, email: e.target.value }))
                    setErrors((prev) => ({ ...prev, email: undefined }))
                  }}
                  placeholder="you@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#070A10] border border-white/10 focus:border-accent focus:outline-none text-sm text-[#F3F1EA] placeholder:text-[#556072] transition-colors"
                />
                {errors.email && <p className="text-[11px] text-rose-400 mt-1">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-widest text-[#7E8BA0] mb-2">
                Role Focus
              </label>
              <div className="flex flex-wrap gap-2">
                {['Full Stack Developer', 'Data Engineer', 'AI / ML Engineer', 'Collaboration / Intern'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, role: r }))}
                    className={`px-3 py-1.5 rounded-lg font-mono text-[11px] border transition-colors cursor-pointer ${
                      form.role === r
                        ? 'bg-accent text-[#07090D] border-transparent font-semibold'
                        : 'bg-white/[0.03] border-white/10 text-[#9AA6B8] hover:text-[#F3F1EA]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-widest text-[#7E8BA0] mb-1.5">
                Message
              </label>
              <textarea
                rows={5}
                value={form.message}
                onChange={(e) => {
                  setForm((f) => ({ ...f, message: e.target.value }))
                  setErrors((prev) => ({ ...prev, message: undefined }))
                }}
                placeholder="Tell me about the team, project, or opportunity..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070A10] border border-white/10 focus:border-accent focus:outline-none text-sm text-[#F3F1EA] placeholder:text-[#556072] resize-none transition-colors"
              />
              {errors.message && <p className="text-[11px] text-rose-400 mt-1">{errors.message}</p>}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-accent text-[#07090D] font-display font-semibold text-sm hover:brightness-110 transition-all cursor-pointer shadow-[0_12px_32px_-10px_rgba(var(--accent-rgb),0.55)]"
              >
                <Send className="w-4 h-4" />
                Draft Email to Pranav
              </button>

              {sent && (
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-300 font-mono">
                  <CheckCircle2 className="w-4 h-4" />
                  Opening email client...
                </span>
              )}
            </div>
          </form>
        </SpotlightCard>
      </div>
    </div>
  )
}
