import { useRef } from 'react'

export default function SpotlightCard({ children, className = '', onClick, as: Tag = 'div', ...rest }) {
  const ref = useRef(null)

  const handleMouseMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
  }

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`spotlight-card rounded-2xl ${className}`}
      {...rest}
    >
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  )
}
