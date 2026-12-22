import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { LENSES } from '../data/portfolioData'

const NAV_ITEMS = [
  { to: '/Pranav-Portfolio', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/education', label: 'Education' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar({ lens, setLens }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3 no-print">
      <div
        className={`max-w-[1360px] mx-auto flex items-center justify-between gap-3 px-3.5 sm:px-4 py-2.5 rounded-2xl border transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0E14]/92 backdrop-blur-xl border-white/12 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.85)]'
            : 'bg-[#0B0E14]/72 backdrop-blur-md border-white/8'
        }`}
      >
        {/* Brand Monogram */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="Pranav Champaneri Home"
        >
          <span className="w-8 h-8 rounded-lg bg-accent-soft border border-accent flex items-center justify-center font-mono text-xs font-semibold text-accent lens-transition group-hover:scale-105">
            PC
          </span>
          <span className="hidden sm:inline font-display font-semibold text-sm tracking-tight text-[#F3F1EA]">
            Pranav<span className="text-accent lens-transition">.</span>
          </span>
        </Link>

        {/* Desktop 9-Page Navigation */}
        <nav className="hidden xl:flex items-center gap-0.5" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  isActive ? 'text-[#F3F1EA]' : 'text-[#9AA6B8] hover:text-[#F3F1EA]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      className="absolute inset-0 rounded-lg bg-accent-soft border border-accent -z-10"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Compact Role Lens Switcher + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-0.5 p-1 rounded-xl bg-white/[0.04] border border-white/8">
            {LENSES.map((l) => {
              const selected = lens === l.id
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLens(l.id)}
                  title={`Switch to ${l.label} lens`}
                  className={`relative px-2 py-1 rounded-lg font-mono text-[10px] font-medium tracking-wider transition-colors cursor-pointer ${
                    selected ? 'text-[#07090D]' : 'text-[#9AA6B8] hover:text-[#F3F1EA]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="navLensActive"
                      className="absolute inset-0 rounded-lg -z-10"
                      style={{ backgroundColor: l.accent }}
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  {l.id === 'all' ? 'ALL' : l.id === 'fullstack' ? 'FS' : l.id === 'data' ? 'DE' : 'AI'}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="xl:hidden p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-[#F3F1EA] cursor-pointer"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Tablet & Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden max-w-[1360px] mx-auto mt-2 p-4 rounded-2xl bg-[#0B0E14]/96 backdrop-blur-xl border border-white/12 shadow-2xl"
          >
            <div className="flex flex-wrap gap-1.5 mb-3 pb-3 border-b border-white/8 sm:hidden">
              {LENSES.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLens(l.id)}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-medium border cursor-pointer transition-all ${
                    lens === l.id
                      ? 'text-[#07090D] border-transparent'
                      : 'text-[#9AA6B8] border-white/10 bg-white/[0.03]'
                  }`}
                  style={lens === l.id ? { backgroundColor: l.accent } : undefined}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-accent-soft border border-accent text-[#F3F1EA]'
                        : 'text-[#C8D0DC] hover:bg-white/8 border border-transparent'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
