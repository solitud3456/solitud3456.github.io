/* ============================================================================
   PortfolioAlley  —  "The Portfolio Alley".
   ----------------------------------------------------------------------------
   A FULL-WIDTH, immersive Vietnamese-noir background section. The alley image
   covers the whole browser width (no boxed-image look) and blends smoothly into
   the sections above and below it. Clickable hotspots sit on the objects.

   WHAT YOU EDIT (all in  src/data/sceneHotspots.js ):
     - alleyImage   -> the background image path + its size
     - alleyOverlay -> the small title/subtitle text shown over the scene
     - sceneHotspots-> the 4 clickable areas (label, link, left/top/width/height)

   A FEW DIALS you can tweak in THIS file (clearly marked below):
     - SECTION_HEIGHT  -> how tall the section is
     - IMAGE_BRIGHTNESS-> how bright/dark the image looks
     - PARALLAX        -> turn the gentle scroll movement on/off

   How the layout works (so future-you / AI understands it):
   The image is sized like a CSS "background cover" using an inner "stage" that
   keeps the image's real shape and is centered, so Thành (center) is always
   visible and the poster/billboard stay near the edges. The hotspots live on a
   second copy of that same stage, so they always move WITH the image and stay
   lined up — even with the parallax movement.
   ========================================================================== */

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import { sceneHotspots, alleyImage, alleyOverlay } from '../data/sceneHotspots.js'
import { scrollToId, useIsMobile, usePrefersReducedMotion } from '../lib/helpers.js'
import RainOverlay from './RainOverlay.jsx'

/* ---- DIALS YOU CAN TWEAK ------------------------------------------------- */
// How tall the section is. Try '100vh' (one screen) or '110vh' (a bit taller).
const SECTION_HEIGHT = '108vh'
// Image brightness: 1 = normal, lower = darker (e.g. 0.8), higher = brighter (1.1).
const IMAGE_BRIGHTNESS = 1.0
// Gentle scroll movement. Set to false to turn parallax off completely.
const PARALLAX = true
// THE SCROLL FADE.  "progress" goes 0 → 1 as the section passes through the
// screen (0 = just entering at the bottom, 0.5 = centered, 1 = just left at top).
// "opacity" is how visible the image is at each of those points.
//   - Raise the first/last numbers (0.2 / 0.15) to keep the image more visible.
//   - Widen the middle points (e.g. 0.10 and 0.90) to hold full visibility longer.
const FADE = {
  progress: [0, 0.18, 0.82, 1],
  opacity: [0.2, 1, 1, 0.15],
}
/* -------------------------------------------------------------------------- */

// Smooth scroll OR open a new tab, depending on the hotspot type.
function activate(hotspot) {
  if (hotspot.type === 'external' && hotspot.href) {
    window.open(hotspot.href, '_blank', 'noopener')
  } else if (hotspot.type === 'section' && hotspot.target) {
    scrollToId(hotspot.target.replace('#', ''))
  }
}

export default function PortfolioAlley() {
  const sectionRef = useRef(null)
  const isMobile = useIsMobile()
  const reduced = usePrefersReducedMotion()
  const [imgOk, setImgOk] = useState(true)

  const enableParallax = PARALLAX && !isMobile && !reduced
  const enableScrollFx = !reduced // the fade runs on all devices (incl. phones)

  // We compute the section's progress through the viewport ourselves and store it
  // in a motion value — this drives the fade + parallax by updating the DOM
  // directly, WITHOUT re-rendering React on every scroll (smooth + light).
  const progress = useMotionValue(0)
  const yDrift = useTransform(progress, [0, 1], ['-2.5%', '2.5%'])
  const y = enableParallax ? yDrift : '0%'
  const scaleClass = enableParallax ? 'scale-[1.12]' : 'scale-100'

  // The cinematic fade (and a tiny zoom-out as it settles into view).
  const opacityFx = useTransform(progress, FADE.progress, FADE.opacity)
  const scaleFx = useTransform(progress, [0, 0.5, 1], [1.04, 1, 1.04])
  const stageOpacity = enableScrollFx ? opacityFx : 1
  const stageScale = enableScrollFx ? scaleFx : 1

  useEffect(() => {
    if (!enableScrollFx) return
    let raf = 0
    const update = () => {
      const node = sectionRef.current
      if (!node) return
      const rect = node.getBoundingClientRect()
      const vh = window.innerHeight || 1
      // 0 when the section first enters at the bottom, 1 when it fully leaves the top.
      const p = (vh - rect.top) / (rect.height + vh)
      progress.set(Math.min(1, Math.max(0, p)))
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [enableScrollFx, progress])

  // This makes the inner "stage" behave like background-size: cover, centered,
  // while keeping the image's true shape (so hotspots line up).
  const coverStyle = {
    width: `max(100vw, calc(100vh * ${alleyImage.width} / ${alleyImage.height}))`,
    aspectRatio: `${alleyImage.width} / ${alleyImage.height}`,
  }

  return (
    <section id="showcase" ref={sectionRef} className="relative w-full bg-ink">
      {/* ===== THE IMMERSIVE STAGE (full browser width) ===== */}
      <div
        className="relative w-full overflow-hidden"
        style={{ height: SECTION_HEIGHT }}
      >
        {/* ===== The whole scene fades in/out together as you scroll past ===== */}
        <motion.div
          style={{ opacity: stageOpacity, scale: stageScale }}
          className="absolute inset-0"
        >
        {/* --- Layer 1: the image (parallax) --- */}
        <motion.div style={{ y }} className={`absolute inset-0 ${scaleClass}`}>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={coverStyle}>
            {imgOk ? (
              <img
                src={alleyImage.src}
                alt="The Portfolio Alley — a rainy Hà Nội scene of my work"
                onError={() => setImgOk(false)}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ filter: `brightness(${IMAGE_BRIGHTNESS})` }}
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-charcoal via-ink to-charcoal p-6 text-center">
                <span className="text-4xl">🏮</span>
                <p className="font-mono text-xs uppercase tracking-widest text-gold/80">
                  Add your alley image at
                </p>
                <code className="font-mono text-[11px] text-bone/70">
                  public/images/backgrounds/portfolio-alley.png
                </code>
              </div>
            )}
          </div>
        </motion.div>

        {/* --- Layer 2: cinematic blending overlays (don't block clicks) --- */}
        {/* gentle overall darken (kept light so the image isn't too dark) */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-ink/15" />
        {/* rain (auto-off on phones / reduced motion) */}
        <RainOverlay className="z-10" />
        {/* fade in from the section ABOVE */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-ink via-ink/70 to-transparent sm:h-40" />
        {/* fade out into the section BELOW */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-ink via-ink/80 to-transparent sm:h-44" />
        {/* soft left / right vignette */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/4 bg-gradient-to-r from-ink/80 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/4 bg-gradient-to-l from-ink/80 to-transparent" />

        {/* --- Layer 3: the hotspots (same stage + parallax, sits on top) --- */}
        <motion.div
          style={{ y }}
          className={`pointer-events-none absolute inset-0 z-20 ${scaleClass}`}
        >
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={coverStyle}>
            {sceneHotspots.map((h) => (
              <Hotspot key={h.id} hotspot={h} />
            ))}
          </div>
        </motion.div>

        {/* --- Layer 4: the small editable title overlay (bottom-left, safe spot) --- */}
        {(alleyOverlay.title || alleyOverlay.subtitle) && (
          <div className="pointer-events-none absolute bottom-6 left-5 z-30 sm:bottom-10 sm:left-10">
            {alleyOverlay.title && (
              <div className="noir-kicker mb-1 flex items-center gap-2">
                <span className="h-px w-6 bg-gold/60" />
                {alleyOverlay.title}
              </div>
            )}
            {alleyOverlay.subtitle && (
              <div className="font-display text-2xl uppercase tracking-wide text-bone/90 sm:text-3xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                {alleyOverlay.subtitle}
              </div>
            )}
          </div>
        )}
        </motion.div>
        {/* ===== end fading scene ===== */}
      </div>

      {/* ===== MOBILE: clickable destination cards under the scene ===== */}
      <div className="grid grid-cols-2 gap-3 px-5 pb-12 pt-2 md:hidden">
        {sceneHotspots.map((h) => (
          <button
            key={h.id}
            onClick={() => activate(h)}
            className="noir-panel flex flex-col items-start p-3 text-left transition-colors hover:border-gold/40"
          >
            <span className="font-display text-sm uppercase tracking-wide text-gold">
              {h.label}
            </span>
            <span className="mt-1 text-[11px] leading-snug text-bone/60">{h.description}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

/* ---------- One clickable hotspot area + glowing marker + hover label ---------- */
function Hotspot({ hotspot }) {
  return (
    <button
      onClick={() => activate(hotspot)}
      aria-label={`${hotspot.label} — ${hotspot.description}`}
      style={{
        left: hotspot.left,
        top: hotspot.top,
        width: hotspot.width,
        height: hotspot.height,
      }}
      className="group pointer-events-auto absolute hidden cursor-pointer md:block"
    >
      {/* soft gold glow on hover (no hard box edge) */}
      <span
        aria-hidden
        className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(60% 60% at 50% 70%, rgba(201,162,75,0.22), transparent 70%)',
        }}
      />

      {/* glowing marker dot near the bottom of the area (keeps faces clear) */}
      <span className="absolute bottom-3 left-1/2 flex h-4 w-4 -translate-x-1/2 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold/40 opacity-75" />
        <span className="relative inline-flex h-3 w-3 animate-flicker rounded-full bg-gold ring-2 ring-gold/40 shadow-[0_0_12px_3px_rgba(201,162,75,0.7)]" />
      </span>

      {/* comic-style tooltip on hover */}
      <span className="comic-caption pointer-events-none absolute bottom-9 left-1/2 hidden w-48 -translate-x-1/2 text-left text-xs group-hover:block">
        <strong className="block text-sm">{hotspot.label}</strong>
        <span className="text-[11px] leading-snug">{hotspot.description}</span>
        <span className="mt-1 block text-[10px] uppercase tracking-widest text-rust">
          {hotspot.type === 'external' ? 'opens in new tab ↗' : 'go to section ↓'}
        </span>
      </span>
    </button>
  )
}
