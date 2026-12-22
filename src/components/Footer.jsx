import { Link } from 'react-router-dom'
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/education', label: 'Education' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/8 mt-16 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto no-print">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-5">
          <Link to="/" className="font-display font-bold text-lg text-[#F3F1EA]">
            {PROFILE.name}<span className="text-accent">.</span>
          </Link>
          <p className="text-xs sm:text-sm text-[#7E8BA0] mt-2 max-w-sm leading-relaxed">
            B.E. Computer Engineering (GTU ’{PROFILE.gradYear}, CGPA {PROFILE.cgpa}) · Full Stack Development, Data Engineering & AI/ML.
          </p>
          <div className="flex items-center gap-2 mt-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-white/[0.04] hover:bg-accent-soft border border-white/10 hover:border-accent text-[#9AA6B8] hover:text-accent transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-white/[0.04] hover:bg-accent-soft border border-white/10 hover:border-accent text-[#9AA6B8] hover:text-accent transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="p-2 rounded-xl bg-white/[0.04] hover:bg-accent-soft border border-white/10 hover:border-accent text-[#9AA6B8] hover:text-accent transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="md:col-span-6">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#667387] mb-3">
            Pages
          </div>
          <div className="grid grid-cols-3 gap-x-4 gap-y-2 text-xs">
            {FOOTER_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-[#9AA6B8] hover:text-accent transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="md:col-span-1 flex md:justify-end">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-accent-soft border border-white/10 hover:border-accent text-[#9AA6B8] hover:text-accent transition-colors cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] text-[#667387]">
        <span>© {new Date().getFullYear()} {PROFILE.fullName}</span>
        <span>{PROFILE.locationShort}, India</span>
      </div>
    </footer>
  )
}
