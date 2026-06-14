/* ============================================================================
   Skills  —  "Tools on the Workbench". Skill cards styled like evidence cards.
   Edit your skills in src/data/portfolioData.js -> skills.
   ========================================================================== */

import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper.jsx'
import { portfolioData } from '../data/portfolioData.js'
import { themeData } from '../data/themeData.js'

export default function Skills() {
  const t = themeData.sectionTitles.skills
  return (
    <SectionWrapper id="skills" kicker={t.kicker} title={t.title}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {portfolioData.skills.map((skill, i) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 24, rotate: -1 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
            whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }}
            className="noir-panel group relative flex flex-col p-5"
          >
            {/* "pinned" corner dot, like a tool tag on a workbench */}
            <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-rust shadow-[0_0_8px_rgba(140,47,42,0.8)]" />

            <span className="text-4xl">{skill.icon}</span>
            <h3 className="mt-4 font-display text-base font-semibold uppercase tracking-wide text-bone">
              {skill.name}
            </h3>
            <p className="mt-1 flex-1 text-xs leading-relaxed text-bone/55">{skill.note}</p>

            {/* Strength bar */}
            <div className="mt-4">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-iron/30">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-full rounded-full bg-gradient-to-r from-rust via-ember to-gold"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
