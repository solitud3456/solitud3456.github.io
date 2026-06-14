/* ============================================================================
   Timeline  —  "The Road". Your journey, with comic-style caption boxes.
   Edit the steps in src/data/portfolioData.js -> timeline.
   ========================================================================== */

import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper.jsx'
import { portfolioData } from '../data/portfolioData.js'
import { themeData } from '../data/themeData.js'

export default function Timeline() {
  const t = themeData.sectionTitles.timeline
  return (
    <SectionWrapper id="timeline" kicker={t.kicker} title={t.title}>
      <div className="relative mx-auto max-w-3xl">
        {/* The vertical "road" line */}
        <div className="absolute left-4 top-0 h-full w-0.5 bg-gradient-to-b from-rust via-gold to-moss sm:left-1/2 sm:-translate-x-1/2" />

        <div className="space-y-10">
          {portfolioData.timeline.map((step, i) => {
            const leftSide = i % 2 === 0
            return (
              <div
                key={i}
                className={`relative flex flex-col pl-12 sm:flex-row sm:pl-0 ${
                  leftSide ? 'sm:justify-start' : 'sm:justify-end'
                }`}
              >
                {/* node dot */}
                <span className="absolute left-4 top-2 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_12px_rgba(201,162,75,0.9)] sm:left-1/2" />

                <motion.div
                  initial={{ opacity: 0, x: leftSide ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5 }}
                  className={`sm:w-[45%] ${leftSide ? '' : 'sm:text-right'}`}
                >
                  <div className="noir-panel p-5">
                    <span className="font-mono text-xs uppercase tracking-widest text-gold">
                      {step.year}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold uppercase tracking-wide text-bone">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-bone/65">{step.text}</p>
                  </div>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
