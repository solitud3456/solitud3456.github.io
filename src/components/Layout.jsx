/* ============================================================================
   Layout  —  the frame that wraps the whole site.
   ----------------------------------------------------------------------------
   It provides:
     - the top navigation bar (links come from portfolioData.nav)
     - the gritty film-grain + vignette overlays
     - the footer
   ========================================================================== */

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { portfolioData } from '../data/portfolioData.js'
import { themeData } from '../data/themeData.js'
import { scrollToId } from '../lib/helpers.js'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    scrollToId(id)
    setMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 z-[60] w-full transition-all duration-300 ${
        scrolled ? 'bg-ink/85 backdrop-blur-md border-b border-gold/15' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        {/* Logo / name */}
        <button
          onClick={() => go('hero')}
          className="font-display text-2xl uppercase tracking-wide text-bone"
        >
          <span className="text-gold">Moss</span>
          <span className="text-mist"> & </span>
          <span className="text-rust">Iron</span>
        </button>

        {/* Desktop links */}
        <ul className="hidden items-center gap-6 md:flex">
          {portfolioData.nav.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => go(item.id)}
                className="font-mono text-xs uppercase tracking-widest text-bone/70 transition-colors hover:text-gold"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="text-bone md:hidden"
          aria-label="Toggle menu"
        >
          <div className="space-y-1.5">
            <span className={`block h-0.5 w-6 bg-gold transition-transform ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block h-0.5 w-6 bg-gold transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-6 bg-gold transition-transform ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
          </div>
        </button>
      </nav>

      {/* Mobile dropdown menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-gold/15 bg-ink/95 px-5 md:hidden"
          >
            {portfolioData.nav.map((item) => (
              <li key={item.id} className="border-b border-white/5 last:border-0">
                <button
                  onClick={() => go(item.id)}
                  className="block w-full py-3 text-left font-mono text-sm uppercase tracking-widest text-bone/80 hover:text-gold"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}

function Footer() {
  return (
    <footer className="relative border-t border-gold/15 bg-ink/80 px-5 py-10 text-center">
      <p className="font-display text-xl uppercase tracking-widest text-bone">
        {portfolioData.name}
      </p>
      <p className="mt-2 font-mono text-xs uppercase tracking-widest text-mist">
        {portfolioData.location} · {portfolioData.phone}
      </p>
      <p className="mt-4 font-mono text-[11px] text-mist/60">
        © {new Date().getFullYear()} {portfolioData.name}. Built in the world of Moss and Iron.
      </p>
    </footer>
  )
}

export default function Layout({ children }) {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>{children}</main>
      <Footer />

      {/* Gritty cinematic overlays (set in themeData.effects) */}
      {themeData.effects.grain && <div className="grain-overlay" />}
      <div className="vignette" />
    </div>
  )
}
