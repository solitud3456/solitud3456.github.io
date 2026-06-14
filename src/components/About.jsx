/* ============================================================================
   About  —  "The Alley".
   Edit the words in src/data/portfolioData.js -> about.
   ========================================================================== */

import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper.jsx'
import ComicCaption from './ComicCaption.jsx'
import { portfolioData } from '../data/portfolioData.js'
import { themeData } from '../data/themeData.js'

export default function About() {
  const { about } = portfolioData
  const t = themeData.sectionTitles.about

  return (
    <SectionWrapper id="about" kicker={t.kicker} title={t.title}>
      <div className="grid gap-10 md:grid-cols-5">
        {/* Left: the writing */}
        <div className="md:col-span-3">
          {about.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="mb-5 text-base leading-relaxed text-bone/80"
            >
              {p}
            </motion.p>
          ))}

          {/* Highlight chips */}
          <div className="mt-8 flex flex-wrap gap-2">
            {about.highlights.map((h, i) => (
              <motion.span
                key={h}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="border border-gold/30 bg-charcoal/60 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-gold/90"
              >
                {h}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Right: comic captions stacked like evidence */}
        <div className="flex flex-col items-start gap-5 md:col-span-2 md:items-end">
          <ComicCaption rotate={-2} delay={0.1}>
            In the alleys, sorrow had witnesses.
          </ComicCaption>
          <ComicCaption rotate={2} delay={0.25}>
            Here, nothing belonged only to itself.
          </ComicCaption>
          <ComicCaption rotate={-1} delay={0.4}>
            Every small event pulled threads from ten other lives.
          </ComicCaption>
        </div>
      </div>
    </SectionWrapper>
  )
}
