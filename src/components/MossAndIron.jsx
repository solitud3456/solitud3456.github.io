/* ============================================================================
   MossAndIron  —  the emotional center of the portfolio.
   ----------------------------------------------------------------------------
   Edit the words + Substack link in src/data/portfolioData.js -> mossAndIron.
   ========================================================================== */

import { motion } from 'framer-motion'
import { portfolioData } from '../data/portfolioData.js'
import { themeData } from '../data/themeData.js'
import RainOverlay from './RainOverlay.jsx'

// Short atmospheric lines from the world of Moss and Iron.
const fragments = [
  'The city did not care. It went on.',
  'Sorrow had rooms.',
  'Neon broke into trembling colors on the pavement.',
  'He walked farther than before.',
]

export default function MossAndIron() {
  const { mossAndIron } = portfolioData
  const t = themeData.sectionTitles.mossAndIron

  return (
    <section id="moss-and-iron" className="relative w-full overflow-hidden py-24 sm:py-32">
      {/* Dramatic background layer */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-90"
          style={{
            background:
              'radial-gradient(ellipse at 30% 20%, rgba(140,47,42,0.35), transparent 55%), radial-gradient(ellipse at 80% 80%, rgba(201,162,75,0.22), transparent 55%), linear-gradient(180deg,#08080a,#120d0c,#08080a)',
          }}
        />
        <RainOverlay />
        {/* If you add a background image, drop it in public/images/backgrounds/
            and uncomment the next line (and set the file name):           */}
        {/* <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('/images/backgrounds/moss-iron.jpg')" }} /> */}
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="noir-kicker mb-4 inline-flex items-center gap-3"
        >
          <span className="h-px w-8 bg-gold/60" />
          {t.kicker}
          <span className="h-px w-8 bg-gold/60" />
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="noir-title animate-flicker text-6xl text-gold sm:text-8xl"
        >
          {mossAndIron.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 font-display text-lg uppercase tracking-[0.25em] text-bone/80 sm:text-2xl"
        >
          {mossAndIron.tagline}
        </motion.p>

        <span className="mt-6 inline-block border border-gold/40 bg-charcoal/60 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-gold">
          {mossAndIron.category}
        </span>

        <div className="mx-auto mt-8 max-w-2xl">
          {mossAndIron.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className="mb-4 text-base leading-relaxed text-bone/80"
            >
              {p}
            </motion.p>
          ))}
        </div>

        {/* Atmospheric comic fragments */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {fragments.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, rotate: -2, y: 16 }}
              whileInView={{ opacity: 1, rotate: i % 2 ? 2 : -2, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="comic-caption max-w-[240px] text-xs"
            >
              {f}
            </motion.div>
          ))}
        </div>

        {mossAndIron.substackUrl && (
          <motion.a
            href={mossAndIron.substackUrl}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="btn-gold mt-12 inline-flex items-center gap-2 text-sm"
          >
            ✒ {mossAndIron.buttonText}
          </motion.a>
        )}
      </div>
    </section>
  )
}
