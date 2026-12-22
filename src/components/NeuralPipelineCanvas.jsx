import { useEffect, useRef } from 'react'

const LENS_COLORS = {
  all: { r: 244, g: 184, b: 96, secondary: '56, 189, 248' },
  fullstack: { r: 56, g: 189, b: 248, secondary: '129, 140, 248' },
  data: { r: 52, g: 211, b: 153, secondary: '45, 212, 191' },
  aiml: { r: 251, g: 113, b: 133, secondary: '244, 184, 96' },
}

export default function NeuralPipelineCanvas({ lens }) {
  const canvasRef = useRef(null)
  const lensRef = useRef(lens)

  useEffect(() => {
    lensRef.current = lens
  }, [lens])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let rafId
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const count = Math.min(Math.floor((width * height) / 26000), 58)
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (reducedMotion ? 0.05 : 0.36),
      vy: (Math.random() - 0.5) * (reducedMotion ? 0.05 : 0.36),
      r: Math.random() * 1.7 + 0.9,
      phase: Math.random() * Math.PI * 2,
    }))

    const mouse = { x: -9999, y: -9999 }

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    const handleMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    const handleLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('mousemove', handleMove, { passive: true })
    window.addEventListener('mouseleave', handleLeave)

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const c = LENS_COLORS[lensRef.current] || LENS_COLORS.all
      const mode = lensRef.current
      const maxDist = mode === 'data' ? 165 : mode === 'aiml' ? 155 : 138

      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i]
        // Data lens biases slight horizontal flow like an ETL stream
        const flowBoost = mode === 'data' && !reducedMotion ? 0.22 : 0
        p.x += p.vx + flowBoost
        p.y += p.vy
        p.phase += 0.02

        if (p.x > width + 10) p.x = -10
        if (p.x < -10) p.x = width + 10
        if (p.y > height + 10) p.y = -10
        if (p.y < -10) p.y = height + 10

        const dxm = p.x - mouse.x
        const dym = p.y - mouse.y
        const distM = Math.hypot(dxm, dym)
        if (distM < 150 && distM > 1) {
          const force = (150 - distM) / 150
          p.x += (dxm / distM) * force * 1.15
          p.y += (dym / distM) * force * 1.15
        }

        // Draw connecting edges
        for (let j = i + 1; j < nodes.length; j++) {
          const q = nodes[j]
          const dist = Math.hypot(p.x - q.x, p.y - q.y)
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.14
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(${c.r}, ${c.g}, ${c.b}, ${alpha})`
            ctx.lineWidth = mode === 'fullstack' ? 0.85 : 0.75
            ctx.stroke()
          }
        }

        // Cursor tether
        if (distM < 185) {
          const alpha = (1 - distM / 185) * 0.26
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.strokeStyle = `rgba(${c.secondary}, ${alpha})`
          ctx.lineWidth = 0.8
          ctx.stroke()
        }

        const pulse = 0.55 + 0.35 * Math.sin(p.phase)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${c.r}, ${c.g}, ${c.b}, ${pulse * 0.55})`
        ctx.fill()
      }

      rafId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-85"
    />
  )
}
