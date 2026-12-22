import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ArrowRight, Layers, BadgeCheck, Copy, FolderGit2, X } from 'lucide-react'
import { CERTIFICATES, LENSES, PROFILE, PROJECTS } from '../data/portfolioData'

export default function CommandPalette({ open, onClose, setLens, onSelectProject, onOpenCertificate, onCopy }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (!open) return
    setQuery('')
    setTimeout(() => inputRef.current?.focus(), 40)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const actions = useMemo(() => {
    const nav = [
      { id: 'n-overview', group: 'Navigate', label: 'Identity Matrix & Education', icon: ArrowRight, run: () => (window.location.hash = '#overview') },
      { id: 'n-labs', group: 'Navigate', label: 'Interactive Labs (MetroLens · RAG · ETL)', icon: ArrowRight, run: () => (window.location.hash = '#labs') },
      { id: 'n-projects', group: 'Navigate', label: 'Projects Showcase', icon: ArrowRight, run: () => (window.location.hash = '#projects') },
      { id: 'n-exp', group: 'Navigate', label: 'Experience & Internships', icon: ArrowRight, run: () => (window.location.hash = '#experience') },
      { id: 'n-skills', group: 'Navigate', label: 'Skills Constellation', icon: ArrowRight, run: () => (window.location.hash = '#skills') },
      { id: 'n-cli', group: 'Navigate', label: 'Interactive Terminal (CLI)', icon: ArrowRight, run: () => (window.location.hash = '#terminal') },
      { id: 'n-contact', group: 'Navigate', label: 'Contact Hub', icon: ArrowRight, run: () => (window.location.hash = '#contact') },
    ]
    const lenses = LENSES.map((l) => ({
      id: `l-${l.id}`,
      group: 'Switch Role Lens',
      label: `Lens: ${l.badge}`,
      icon: Layers,
      run: () => setLens(l.id),
    }))
    const proj = PROJECTS.map((p) => ({
      id: `p-${p.id}`,
      group: 'Open Project Case Study',
      label: `${p.index} · ${p.title}`,
      icon: FolderGit2,
      run: () => onSelectProject(p),
    }))
    const certs = CERTIFICATES.map((c) => ({
      id: `c-${c.id}`,
      group: 'Verified Certificates',
      label: `Certificate: ${c.shortTitle}`,
      icon: BadgeCheck,
      run: () => onOpenCertificate(c.id),
    }))
    const quick = [
      ...certs,
      { id: 'q-email', group: 'Quick Actions', label: `Copy Email (${PROFILE.email})`, icon: Copy, run: () => onCopy(PROFILE.email, 'Email copied to clipboard!') },
      { id: 'q-phone', group: 'Quick Actions', label: `Copy Phone (${PROFILE.phone})`, icon: Copy, run: () => onCopy(PROFILE.phone, 'Phone number copied!') },
    ]
    return [...lenses, ...nav, ...proj, ...quick]
  }, [setLens, onSelectProject, onOpenCertificate, onCopy])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q),
    )
  }, [actions, query])

  const grouped = useMemo(() => {
    const map = new Map()
    filtered.forEach((item) => {
      if (!map.has(item.group)) map.set(item.group, [])
      map.get(item.group).push(item)
    })
    return Array.from(map.entries())
  }, [filtered])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/75 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl overflow-hidden bg-[#0D1118] border border-white/15 shadow-2xl"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-4 h-4 text-accent shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, switch Role Lens, open project..."
                className="flex-1 bg-transparent text-sm text-[#F3F1EA] placeholder:text-[#667387] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-[#9AA6B8] cursor-pointer"
                aria-label="Close command palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[380px] overflow-y-auto p-2 space-y-3">
              {grouped.length === 0 ? (
                <div className="py-10 text-center text-xs text-[#667387] font-mono">
                  No matching commands for “{query}”
                </div>
              ) : (
                grouped.map(([groupName, items]) => (
                  <div key={groupName}>
                    <div className="px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#667387]">
                      {groupName}
                    </div>
                    <div className="space-y-0.5">
                      {items.map((item) => {
                        const Icon = item.icon
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              item.run()
                              onClose()
                            }}
                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm text-[#D8D4C9] hover:bg-accent-soft hover:text-[#F3F1EA] transition-colors cursor-pointer"
                          >
                            <Icon className="w-4 h-4 text-accent shrink-0" />
                            <span className="truncate">{item.label}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
