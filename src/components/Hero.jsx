/* ============================================================================
   Hero  —  "The Gate". The cinematic full-screen opening.
   ----------------------------------------------------------------------------
   Edit the words in src/data/portfolioData.js -> hero (name, headline, intro,
   buttons). The visuals below react to your mouse.
   ========================================================================== */

import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { portfolioData } from '../data/portfolioData.js'
import { scrollToId, useIsMobile } from '../lib/helpers.js'
import RainOverlay from './RainOverlay.jsx'

/* ---- HERO BACKGROUND DIALS YOU CAN TWEAK ----
   The image. Put the file in public/images/backgrounds/ and keep this name,
   or change the name here AND there to use a different picture.              */
const HERO_IMAGE = '/images/backgrounds/hero-street.png'
// Image brightness: 1 = normal, lower = darker (e.g. 0.8), higher = brighter (1.1).
const HERO_IMAGE_BRIGHTNESS = 0.9
// Dark overlay over the image (0 = none, 1 = pure black). Higher = darker image
// but more readable hero text.
const HERO_OVERLAY_DARKNESS = 0.45

// The floating comic "panels" behind the title. They drift and react to mouse.
const panels = [
  { text: 'The rain was heavier that night.', top: '14%', left: '6%', depth: 30, rotate: -4 },
  { text: 'Neon signs broke into trembling colors.', top: '22%', right: '6%', depth: 50, rotate: 3 },
  { text: 'He welcomed it with the seriousness of a penitent.', bottom: '26%', left: '8%', depth: 40, rotate: 2 },
  { text: 'He walked farther than before.', bottom: '16%', right: '8%', depth: 60, rotate: -3 },
]

export default function Hero() {
  const { hero } = portfolioData
  const isMobile = useIsMobile()
  const ref = useRef(null)
  const [imgOk, setImgOk] = useState(true)

  // Mouse position -> smooth spring values for parallax
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 50, damping: 20 })
  const sy = useSpring(my, { stiffness: 50, damping: 20 })

  const onMouseMove = (e) => {
    if (isMobile) return
    const rect = ref.current.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  return (
    <section
      id="hero"
      ref={ref}
      onMouseMove={onMouseMove}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-5 pt-20"
    >
      {/* Full-bleed rainy-street background image (bottom layer) */}
      <div className="pointer-events-none absolute inset-0">
        {imgOk && (
          <img
            src={HERO_IMAGE}
            alt=""
            aria-hidden="true"
            onError={() => setImgOk(false)}
            className="absolute inset-0 h-full w-full object-cover object-center"
            style={{ filter: `brightness(${HERO_IMAGE_BRIGHTNESS})` }}
          />
        )}
        {/* dark overlay so the hero text stays readable */}
        <div
          className="absolute inset-0"
          style={{ backgroundColor: `rgba(10,10,11,${HERO_OVERLAY_DARKNESS})` }}
        />
        {/* top/bottom blending so the hero merges with the navbar + next section */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-ink to-transparent" />
      </div>

      {/* Rain (above the image, behind the text) */}
      <RainOverlay />

      {/* Soft drifting glows (the "lanterns") */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/3 h-72 w-72 rounded-full bg-rust/20 blur-[120px]" />
        <div className="absolute right-1/4 bottom-1/4 h-72 w-72 rounded-full bg-gold/20 blur-[120px]" />
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-moss/10 blur-[140px]" />
      </div>

      {/* Floating comic panels (hidden on small phones to keep it clean) */}
      {!isMobile &&
        panels.map((p, i) => (
          <FloatingPanel key={i} panel={p} sx={sx} sy={sy} index={i} />
        ))}

      {/* Center content */}
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="noir-kicker mb-10 sm:mb-14 inline-flex items-center gap-3"
        >
          <span className="h-px w-8 bg-gold/60" />
          {hero.kicker}
          <span className="h-px w-8 bg-gold/60" />
        </motion.p>

        {/* Hero name as a 2-line comic-cover logo (edit the words in
            portfolioData.js -> hero.heroName). Line 1 is the big dominant line. */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="noir-title leading-[0.82]"
        >
          <span className="hero-name-main block text-6xl sm:text-8xl md:text-9xl">
            {hero.heroName.line1}
          </span>
          <span className="hero-name-sub mt-1 block text-4xl sm:text-6xl md:text-7xl">
            {hero.heroName.line2}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mx-auto mt-7 max-w-2xl font-body text-sm font-bold uppercase tracking-[0.18em] text-gold sm:text-lg"
        >
          {hero.headline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-bone/75 sm:text-base"
        >
          {hero.intro}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          {hero.buttons.map((btn) => {
            const className = btn.primary ? 'btn-gold' : 'btn-outline'
            if (btn.href) {
              return (
                <a key={btn.label} href={btn.href} target="_blank" rel="noreferrer" className={className}>
                  {btn.label}
                </a>
              )
            }
            return (
              <button key={btn.label} onClick={() => scrollToId(btn.scrollTo)} className={className}>
                {btn.label}
              </button>
            )
          })}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-center"
      >
        <div className="mx-auto h-10 w-6 rounded-full border border-gold/40 p-1">
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="mx-auto h-2 w-1 rounded-full bg-gold"
          />
        </div>
      </motion.div>
    </section>
  )
}

/* One floating comic panel that drifts and reacts to the mouse. */
function FloatingPanel({ panel, sx, sy, index }) {
  // Each panel moves a different amount based on its "depth"
  const x = useTransform(sx, (v) => v * panel.depth)
  const y = useTransform(sy, (v) => v * panel.depth)

  return (
    <motion.div
      style={{ x, y, top: panel.top, left: panel.left, right: panel.right, bottom: panel.bottom }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.4 + index * 0.15 }}
      className="absolute hidden lg:block"
    >
      <div
        style={{ rotate: `${panel.rotate}deg` }}
        className="comic-caption max-w-[220px] animate-floaty text-xs"
      >
        {panel.text}
      </div>
    </motion.div>
  )
}
