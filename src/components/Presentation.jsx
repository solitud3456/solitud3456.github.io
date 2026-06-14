/* ============================================================================
   Presentation  —  your YouTube video, featured.
   ----------------------------------------------------------------------------
   Paste your YouTube link in src/data/portfolioData.js -> presentation.youtubeUrl
   The video is embedded automatically. If the link is empty or can't be read,
   a button to YouTube is shown instead so the section never looks broken.
   ========================================================================== */

import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper.jsx'
import { portfolioData } from '../data/portfolioData.js'
import { themeData } from '../data/themeData.js'
import { youTubeEmbedUrl } from '../lib/helpers.js'

export default function Presentation() {
  const { presentation } = portfolioData
  const t = themeData.sectionTitles.presentation
  const embedUrl = youTubeEmbedUrl(presentation.youtubeUrl)

  return (
    <SectionWrapper id="presentation" kicker={t.kicker} title={t.title}>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        {/* Video frame */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="noir-panel relative overflow-hidden p-2"
        >
          {/* gold corner accents */}
          <span className="absolute left-0 top-0 z-10 h-6 w-6 border-l-2 border-t-2 border-gold" />
          <span className="absolute bottom-0 right-0 z-10 h-6 w-6 border-b-2 border-r-2 border-gold" />

          <div className="relative aspect-video w-full overflow-hidden bg-ink">
            {embedUrl ? (
              <iframe
                className="absolute inset-0 h-full w-full"
                src={embedUrl}
                title={presentation.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-4 text-center">
                <span className="text-5xl">▶</span>
                <p className="font-mono text-xs uppercase tracking-widest text-mist">
                  Paste your YouTube link in portfolioData.js
                </p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Text side */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <span className="inline-block border border-rust/50 bg-rust/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-ember">
            {presentation.category}
          </span>
          <h3 className="mt-5 font-display text-3xl font-semibold uppercase tracking-wide text-bone sm:text-4xl">
            {presentation.title}
          </h3>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-bone/75">
            {presentation.description}
          </p>

          {presentation.youtubeUrl && (
            <a
              href={presentation.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-gold mt-7 inline-flex items-center gap-2"
            >
              <span>▶</span> {presentation.buttonText}
            </a>
          )}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
