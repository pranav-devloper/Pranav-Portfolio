import { useState } from 'react'
import { Mail, Phone, MapPin, Copy, Github, Linkedin, ArrowUpRight, Send, CheckCircle2 } from 'lucide-react'
import SpotlightCard from './SpotlightCard'
import { PROFILE } from '../data/portfolioData'

export default function ContactHub({ onCopy }) {
  const [form, setForm] = useState({ name: '', email: '', role: 'Full Stack Developer', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return
    const subject = encodeURIComponent(`Portfolio Inquiry (${form.role}) — ${form.name}`)
    const body = encodeURIComponent(`Hi Pranav,\n\n${form.message}\n\nBest regards,\n${form.name}\n${form.email}`)
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <section id="contact" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent lens-transition mb-2">
          07 / Let’s Build Something
        </p>
        <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-[#F3F1EA] max-w-3xl">
          Ready for Full Stack, Data Engineering & AI/ML roles.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Direct Contact Channels */}
        <SpotlightCard className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-xl text-[#F3F1EA]">
              Direct Channels
            </h3>
            <p className="text-xs sm:text-sm text-[#9AA6B8] leading-relaxed">
              Open to entry-level software engineering, full stack, data engineering, and AI/ML opportunities for the 2027 graduate cohort.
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

        {/* Interactive Message Composer */}
        <SpotlightCard className="lg:col-span-7 p-6 sm:p-8">
          <h3 className="font-display font-semibold text-xl text-[#F3F1EA] mb-1">
            Send a Quick Message
          </h3>
          <p className="text-xs text-[#7E8BA0] mb-6">
            Select the role you’re reaching out about — submits straight to your email app pre-addressed to Pranav.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-widest text-[#7E8BA0] mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Hiring Manager / Founder"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#070A10] border border-white/10 focus:border-accent focus:outline-none text-sm text-[#F3F1EA] placeholder:text-[#556072] transition-colors"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-widest text-[#7E8BA0] mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#070A10] border border-white/10 focus:border-accent focus:outline-none text-sm text-[#F3F1EA] placeholder:text-[#556072] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-widest text-[#7E8BA0] mb-2">
                Role Focus
              </label>
              <div className="flex flex-wrap gap-2">
                {['Full Stack Developer', 'Data Engineer', 'AI / ML Engineer', 'All-Rounder / Intern'].map((r) => (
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
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Tell me about the team, project, or opportunity..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070A10] border border-white/10 focus:border-accent focus:outline-none text-sm text-[#F3F1EA] placeholder:text-[#556072] resize-none transition-colors"
              />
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
    </section>
  )
}
