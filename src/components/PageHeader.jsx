import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

export default function PageHeader({ index, eyebrow, title, subtitle, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mb-10 pb-8 border-b border-white/8"
    >
      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#7E8BA0] mb-4">
        <Link to="/" className="hover:text-accent transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 opacity-50" />
        <span className="text-accent">{eyebrow}</span>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="max-w-3xl">
          <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-[#F3F1EA] leading-[1.06]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 text-sm sm:text-base text-[#9AA6B8] leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
        {children && <div className="shrink-0">{children}</div>}
      </div>
    </motion.div>
  )
}
