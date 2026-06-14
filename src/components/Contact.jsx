/* ============================================================================
   Contact  —  "The Signal".
   ----------------------------------------------------------------------------
   Edit your details + links + CV file in src/data/portfolioData.js -> contact
   (and the top-level name / location / phone / email).

   The form has NO backend yet. When submitted, it opens the visitor's own email
   app with the message pre-filled (a "mailto" link), addressed to your email.
   This is the simplest option that works with no server. You can later connect
   a real form service (Formspree, Getform, etc.) if you want.
   ========================================================================== */

import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper.jsx'
import { portfolioData } from '../data/portfolioData.js'
import { themeData } from '../data/themeData.js'

export default function Contact() {
  const { name, location, phone, email, contact } = portfolioData
  const t = themeData.sectionTitles.contact

  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name || 'someone'}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    )
    // Opens the visitor's email app, pre-addressed to you.
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  }

  // Only show social links that actually have a URL.
  const activeLinks = contact.links.filter((l) => l.href)

  return (
    <SectionWrapper id="contact" kicker={t.kicker} title={t.title}>
      <div className="grid gap-10 lg:grid-cols-2">
        {/* Left: details */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="max-w-md text-base leading-relaxed text-bone/75">{contact.intro}</p>

          <div className="mt-8 space-y-4 font-mono text-sm">
            <DetailRow label="Name" value={name} />
            <DetailRow label="Location" value={location} />
            <DetailRow label="Phone" value={phone} href={`tel:${phone}`} />
            <DetailRow label="Email" value={email} href={`mailto:${email}`} />
          </div>

          {/* Social links */}
          {activeLinks.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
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
            <a href={contact.cvFile} download className="btn-gold mt-8 inline-flex items-center gap-2">
              ⬇ {contact.cvButtonText}
            </a>
          )}
        </motion.div>

        {/* Right: contact form (UI only — opens email app) */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="noir-panel space-y-4 p-6"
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
              className="w-full resize-none border border-white/10 bg-ink/60 px-3 py-2 text-sm text-bone outline-none transition-colors focus:border-gold"
              placeholder="Tell me about your project, story, or role…"
            />
          </div>
          <button type="submit" className="btn-gold w-full">
            Send the Signal
          </button>
          <p className="text-center font-mono text-[10px] text-mist/60">
            This opens your email app with the message ready to send.
          </p>
        </motion.form>
      </div>
    </SectionWrapper>
  )
}

function DetailRow({ label, value, href }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-20 shrink-0 uppercase tracking-widest text-gold/70">{label}</span>
      {href ? (
        <a href={href} className="text-bone/85 transition-colors hover:text-gold">
          {value}
        </a>
      ) : (
        <span className="text-bone/85">{value}</span>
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
        className="w-full border border-white/10 bg-ink/60 px-3 py-2 text-sm text-bone outline-none transition-colors focus:border-gold"
      />
    </div>
  )
}
