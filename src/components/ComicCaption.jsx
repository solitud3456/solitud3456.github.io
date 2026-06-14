/* ============================================================================
   ComicCaption  —  the cream "comic narration box" used around the site.
   ----------------------------------------------------------------------------
   Usage:  <ComicCaption>The rain was heavier that night.</ComicCaption>
   It fades + slides in when scrolled into view.
   ========================================================================== */

import { motion } from 'framer-motion'

export default function ComicCaption({ children, className = '', delay = 0, rotate = -1 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: rotate * 2 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={`comic-caption inline-block text-sm sm:text-base max-w-md ${className}`}
    >
      {children}
    </motion.div>
  )
}
