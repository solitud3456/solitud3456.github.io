/* ============================================================================
   Projects  —  "The Wall of Evidence". Interactive tilting project cards.
   ----------------------------------------------------------------------------
   Edit your projects in src/data/portfolioData.js -> projects.
   Project images go in  public/images/projects/  (if an image is missing, the
   card shows a textured placeholder so nothing ever looks broken).
   ========================================================================== */

import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import SectionWrapper from './SectionWrapper.jsx'
import { portfolioData } from '../data/portfolioData.js'
import { themeData } from '../data/themeData.js'
import { useIsMobile } from '../lib/helpers.js'

export default function Projects() {
  const t = themeData.sectionTitles.projects
  return (
    <SectionWrapper id="projects" kicker={t.kicker} title={t.title}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {portfolioData.projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </SectionWrapper>
  )
}

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const isMobile = useIsMobile()
  const [imgOk, setImgOk] = useState(true)

  // Tilt effect from mouse position
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 15 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 15 })

  const onMove = (e) => {
    if (isMobile) return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="noir-panel group relative flex h-full flex-col overflow-hidden"
      >
        {/* Image / placeholder */}
        <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-iron/40 via-charcoal to-ink">
          {project.image && imgOk ? (
            <img
              src={project.image}
              alt={project.title}
              onError={() => setImgOk(false)}
              className="h-full w-full object-cover opacity-80 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
              loading="lazy"
            />
          ) : (
            // Textured placeholder shown when there is no image yet
            <div className="flex h-full w-full items-center justify-center">
              <span className="font-display text-5xl uppercase tracking-widest text-gold/20">
                M&I
              </span>
            </div>
          )}
          {/* gradient fade into the card */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
          <span className="absolute left-3 top-3 border border-gold/40 bg-ink/70 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-gold">
            {project.category}
          </span>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-bone">
            {project.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-bone/65">
            {project.description}
          </p>

          {/* Skills used */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.skills.map((s) => (
              <span
                key={s}
                className="bg-iron/30 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-mist"
              >
                {s}
              </span>
            ))}
          </div>

          {/* Link button */}
          <div className="mt-5">
            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="btn-outline w-full text-center"
              >
                {project.buttonText}
              </a>
            ) : (
              <span className="block w-full cursor-default border border-white/10 px-5 py-3 text-center font-mono text-xs uppercase tracking-widest text-mist/50">
                {project.buttonText}
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
