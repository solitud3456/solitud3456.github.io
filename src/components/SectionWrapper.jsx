/* ============================================================================
   SectionWrapper  —  a consistent shell around every section.
   ----------------------------------------------------------------------------
   It gives each section:
     - an id (so the navbar can scroll to it)
     - consistent padding / max width
     - the noir "chapter" kicker + big title at the top
     - a gentle fade-in on scroll
   You usually won't edit this — change section titles in themeData.js instead.
   ========================================================================== */

import { motion } from 'framer-motion'

export default function SectionWrapper({
  id,
  kicker,
  title,
  children,
  className = '',
  titleAlign = 'left',
}) {
  return (
    <section id={id} className={`relative w-full py-20 sm:py-28 px-5 sm:px-8 ${className}`}>
      <div className="mx-auto max-w-6xl">
        {(kicker || title) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6 }}
            className={`mb-10 sm:mb-14 ${titleAlign === 'center' ? 'text-center' : ''}`}
          >
            {kicker && (
              <div className="noir-kicker mb-3 flex items-center gap-3">
                <span className="h-px w-8 bg-gold/60" />
                {kicker}
              </div>
            )}
            {title && (
              <h2 className="noir-title text-4xl sm:text-6xl">{title}</h2>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  )
}
