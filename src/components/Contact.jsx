/* ============================================================================
   Contact  —  "The Signal".
   ----------------------------------------------------------------------------
   A full-width cinematic section: a rooftop-over-Hà-Nội background image that
   fades in/out as you scroll, with rain, dark blending, and the contact details
   + form placed on dark glass panels on top.

   Edit your details + links + CV file in src/data/portfolioData.js -> contact
   (and the top-level name / location / phone / email).

   The form has NO backend yet. When submitted, it opens the visitor's own email
   app with the message pre-filled (a "mailto" link), addressed to your email.

   A few DIALS you can tweak are right below.
   ========================================================================== */

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import { portfolioData } from '../data/portfolioData.js'
import { themeData } from '../data/themeData.js'
import { usePrefersReducedMotion } from '../lib/helpers.js'
import RainOverlay from './RainOverlay.jsx'

/* ---- DIALS YOU CAN TWEAK ------------------------------------------------- */
// The background image. Put the file in public/images/backgrounds/ and keep the
// name, or change the name here AND there to use a different picture.
const CONTACT_IMAGE = '/images/backgrounds/contact-rooftop.png'
// How tall the section is. Try '100vh' (one screen) or '110vh' (a bit taller).
const SECTION_MIN_HEIGHT = '100vh'
// Image brightness: 1 = normal, lower = darker (e.g. 0.8), higher = brighter (1.1).
const IMAGE_BRIGHTNESS = 0.9
// Dark overlay over the image (0 = none, 1 = pure black). Higher = more readable
// text but a darker picture. (Slightly higher now that the glass panels are gone.)
const OVERLAY_DARKNESS = 0.55
// The scroll fade: image goes invisible → fully visible → invisible as the
// section passes. Raise the middle 1's range or the edge 0's to taste.
const FADE = {
  progress: [0, 0.22, 0.85, 1],
  opacity: [0, 1, 1, 0],
}
/* -------------------------------------------------------------------------- */

export default function Contact() {
  const { name, location, phone, email, contact } = portfolioData
  const t = themeData.sectionTitles.contact
  const sectionRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [imgOk, setImgOk] = useState(true)

  // Scroll-driven fade + tiny zoom (same light technique as the Portfolio Alley:
  // updates the DOM directly, no React re-render on scroll).
  const progress = useMotionValue(0)
  const opacityFx = useTransform(progress, FADE.progress, FADE.opacity)
  const scaleFx = useTransform(progress, [0, 0.5, 1], [1.05, 1, 1.05])
  const bgOpacity = reduced ? 1 : opacityFx
  const bgScale = reduced ? 1 : scaleFx

  useEffect(() => {
    if (reduced) return
    let raf = 0
    const update = () => {
      const node = sectionRef.current
      if (!node) return
      const rect = node.getBoundingClientRect()
      const vh = window.innerHeight || 1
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
  }, [reduced, progress])

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name || 'someone'}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    )
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  }

  // Only show social links that actually have a URL.
  const activeLinks = contact.links.filter((l) => l.href)

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative flex w-full items-center overflow-hidden bg-ink"
      style={{ minHeight: SECTION_MIN_HEIGHT }}
    >
      {/* ===== Fading background scene (image + darken + rain) ===== */}
      <motion.div style={{ opacity: bgOpacity, scale: bgScale }} className="absolute inset-0">
        {imgOk ? (
          <img
            src={CONTACT_IMAGE}
            alt=""
            aria-hidden="true"
            onError={() => setImgOk(false)}
            className="absolute inset-0 h-full w-full object-cover object-center"
            style={{ filter: `brightness(${IMAGE_BRIGHTNESS})` }}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-b from-charcoal via-ink to-charcoal p-6 text-center">
            <span className="text-3xl">🌆</span>
            <code className="font-mono text-[11px] text-bone/60">
              public/images/backgrounds/contact-rooftop.png
            </code>
          </div>
        )}
        {/* dark overlay so the text/form stay readable */}
        <div
          className="absolute inset-0"
          style={{ backgroundColor: `rgba(10,10,11,${OVERLAY_DARKNESS})` }}
        />
        {/* rain (reuses the site's RainOverlay; auto-off on phones) */}
        <RainOverlay />
      </motion.div>

      {/* ===== Static blending so it merges with the sections above/below ===== */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-32 bg-gradient-to-b from-ink via-ink/70 to-transparent sm:h-44" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-36 bg-gradient-to-t from-ink via-ink/85 to-transparent sm:h-52" />
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/4 bg-gradient-to-r from-ink/70 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/4 bg-gradient-to-l from-ink/70 to-transparent" />

      {/* ===== Content (always readable, on top) ===== */}
      <div className="relative z-20 mx-auto w-full max-w-6xl px-5 py-24 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="mb-10 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
        >
          <div className="noir-kicker mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-gold/60" />
            {t.kicker}
          </div>
          <h2 className="noir-title text-4xl sm:text-6xl">{t.title}</h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left: details (open layout — no glass panel) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:pr-8"
          >
            <p className="max-w-md text-base leading-relaxed text-bone/85">{contact.intro}</p>

            {/* thin dirty-gold divider */}
            <div className="mt-6 h-px w-20 bg-gold/40" />

            <div className="mt-6 space-y-4 font-mono text-sm">
              <DetailRow label="Name" value={name} />
              <DetailRow label="Location" value={location} />
              <DetailRow label="Phone" value={phone} href={`tel:${phone}`} />
              <DetailRow label="Email" value={email} href={`mailto:${email}`} />
            </div>

            {/* Social links */}
            {activeLinks.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-3">
                {activeLinks.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 border border-gold/30 bg-charcoal/60 px-4 py-2 font-mono text-xs uppercase tracking-widest text-bone/80 transition-colors hover:border-gold hover:text-gold"
                  >
                    <span className="text-gold">{l.icon}</span> {l.label}
                  </a>
                ))}
              </div>
            )}

            {/* CV download — only shows if you set a file path in portfolioData */}
            {contact.cvFile && (
              <a
                href={contact.cvFile}
                download
                className="btn-gold mt-7 inline-flex items-center gap-2"
              >
                ⬇ {contact.cvButtonText}
              </a>
            )}
          </motion.div>

          {/* Right: contact form (open layout — gold divider, no glass panel) */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 border-t border-gold/20 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
          >
            <Field
              label="Your Name"
              value={form.name}
              onChange={(v) => setForm({ ...form, name: v })}
            />
            <Field
              label="Your Email"
              type="email"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
            />
            <div>
              <label className="mb-1 block font-mono text-xs uppercase tracking-widest text-gold/80">
                Message
              </label>
              <textarea
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full resize-none border-b border-white/20 bg-transparent px-1 py-2 text-sm text-bone outline-none transition-colors placeholder:text-mist/50 focus:border-gold"
                placeholder="Tell me about your project, story, or role…"
              />
            </div>
            <button type="submit" className="btn-gold w-full">
              Send the Signal
            </button>
            <p className="text-center font-mono text-[10px] text-mist/70">
              This opens your email app with the message ready to send.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

function DetailRow({ label, value, href }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-20 shrink-0 uppercase tracking-widest text-gold/70">{label}</span>
      {href ? (
        <a href={href} className="text-bone/90 transition-colors hover:text-gold">
          {value}
        </a>
      ) : (
        <span className="text-bone/90">{value}</span>
      )}
    </div>
  )
}

function Field({ label, value, onChange, type = 'text' }) {
  return (
    <div>
      <label className="mb-1 block font-mono text-xs uppercase tracking-widest text-gold/80">
        {label}
      </label>
      <input
        type={type}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border-b border-white/20 bg-transparent px-1 py-2 text-sm text-bone outline-none transition-colors focus:border-gold"
      />
    </div>
  )
}
