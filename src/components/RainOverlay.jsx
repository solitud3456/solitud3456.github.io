/* ============================================================================
   RainOverlay  —  lightweight animated rain drawn on a <canvas>.
   ----------------------------------------------------------------------------
   It is performance-friendly: it uses one canvas, a limited number of drops,
   and automatically turns OFF on phones or when the user prefers reduced motion.
   Tune the amount of rain in src/data/themeData.js -> effects.rainDropCount.
   ========================================================================== */

import { useEffect, useRef } from 'react'
import { themeData } from '../data/themeData.js'
import { useIsMobile, usePrefersReducedMotion } from '../lib/helpers.js'

export default function RainOverlay({ className = '' }) {
  const canvasRef = useRef(null)
  const isMobile = useIsMobile()
  const reducedMotion = usePrefersReducedMotion()

  // Don't draw rain at all on phones / reduced-motion / if disabled in theme.
  const disabled = !themeData.effects.rain || isMobile || reducedMotion

  useEffect(() => {
    if (disabled) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationId
    let drops = []

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      const count = themeData.effects.rainDropCount || 80
      drops = Array.from({ length: count }, () => makeDrop(canvas))
    }

    const makeDrop = (c) => ({
      x: Math.random() * c.width,
      y: Math.random() * c.height,
      len: 10 + Math.random() * 18,
      speed: 6 + Math.random() * 10,
      thickness: Math.random() < 0.2 ? 1.4 : 0.7,
      opacity: 0.15 + Math.random() * 0.35,
    })

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (const d of drops) {
        ctx.beginPath()
        ctx.strokeStyle = `rgba(201, 162, 75, ${d.opacity * 0.5})` // dirty-gold tinted rain
        ctx.lineWidth = d.thickness
        ctx.moveTo(d.x, d.y)
        ctx.lineTo(d.x - 1, d.y + d.len)
        ctx.stroke()

        d.y += d.speed
        d.x -= 1
        if (d.y > canvas.height) {
          d.y = -d.len
          d.x = Math.random() * canvas.width
        }
      }
      animationId = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [disabled])

  if (disabled) return null

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  )
}
