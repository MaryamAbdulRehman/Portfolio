import { useEffect, useRef } from 'react'

// Soft smoke trail that follows the pointer. Tune the numbers below.
const SmokeCursor = () => {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')

    // one pre-drawn puff, reused for every particle
    const puff = document.createElement('canvas')
    puff.width = puff.height = 128
    const p = puff.getContext('2d')
    const g = p.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, 'rgba(220,220,230,0.5)')
    g.addColorStop(0.4, 'rgba(200,200,215,0.2)')
    g.addColorStop(1, 'rgba(200,200,215,0)')
    p.fillStyle = g
    p.fillRect(0, 0, 128, 128)

    let parts = []
    let last = null
    let frame = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      parts = parts.filter((s) => s.life > 0)
      for (const s of parts) {
        s.x += s.vx
        s.y += s.vy
        s.vx += (Math.random() - 0.5) * 0.12
        s.size += 0.9
        s.life -= 0.016
        ctx.globalAlpha = Math.max(s.life, 0) * 0.45
        ctx.drawImage(puff, s.x - s.size / 2, s.y - s.size / 2, s.size, s.size)
      }
      frame = parts.length ? requestAnimationFrame(draw) : 0
    }

    const move = (e) => {
      const from = last || { x: e.clientX, y: e.clientY }
      const dx = e.clientX - from.x
      const dy = e.clientY - from.y
      const steps = Math.min(Math.ceil(Math.hypot(dx, dy) / 8) || 1, 20)
      for (let i = 1; i <= steps; i++) {
        parts.push({
          x: from.x + (dx * i) / steps,
          y: from.y + (dy * i) / steps,
          vx: (Math.random() - 0.5) * 0.6 + dx * 0.01,
          vy: -0.3 - Math.random() * 0.7,
          size: 18 + Math.random() * 14,
          life: 1,
        })
      }
      if (parts.length > 500) parts.splice(0, parts.length - 500)
      last = { x: e.clientX, y: e.clientY }
      if (!frame) frame = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="smoke"
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 100, mixBlendMode: 'screen' }}
    />
  )
}

export default SmokeCursor
