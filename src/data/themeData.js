/* ============================================================================
   THEME DATA  —  COLORS, SECTION TITLES & VISUAL MOOD
   ----------------------------------------------------------------------------
   This file controls the LOOK of the site and the TITLES of each section.

   ⚠️ NOTE ABOUT COLORS:
   The colors here are used by JavaScript (for the rain, glows, 3D scene, etc.).
   The Tailwind CSS classes (like "text-gold") get their colors from
   tailwind.config.js instead. If you change a color here AND want the whole
   site to match, change the same color in BOTH files:
       - src/data/themeData.js        (this file)
       - tailwind.config.js           (the "colors" section)
   ========================================================================== */

export const themeData = {
  /* ---- CORE NOIR PALETTE (used by JS animations & the 3D scene) ---- */
  colors: {
    ink: '#0a0a0b', // deepest background black
    charcoal: '#16161a', // dark panels / cards
    iron: '#3a3f47', // cold rusty grey-blue
    moss: '#5b6b4f', // mossy green
    gold: '#c9a24b', // dirty gold — MAIN ACCENT
    rust: '#8c2f2a', // deep red / rust
    ember: '#c8742f', // muted orange glow
    bone: '#e6ddc8', // paper color for comic captions
    mist: '#9aa0a6', // grey mist / fog
  },

  // The single accent color used for highlights, buttons, glows.
  accent: '#c9a24b',
  accentSecondary: '#8c2f2a',

  /* ---- VISUAL MOOD WORDS (just for your reference / future AI prompts) ---- */
  moodWords: [
    'dark Vietnamese noir',
    'Hà Nội Old Quarter',
    'rain-soaked alleys',
    'wet asphalt',
    'mossy walls',
    'rusty iron gates',
    'old Vietnamese signs',
    'tangled electrical wires',
    'temple gates',
    'incense smoke',
    'lanterns',
    'dirty gold and red neon',
    'cinematic shadows',
  ],

  /* ---- BACKGROUND / EFFECT SETTINGS ----
     Turn effects on/off or tune them here. Lower numbers = lighter on the
     computer. The rain & 3D are AUTOMATICALLY reduced on phones.            */
  effects: {
    rain: true, // animated rain overlay on the hero
    rainDropCount: 90, // how many raindrops (lower = lighter)
    mist: true, // soft drifting mist/fog
    grain: true, // gritty film-grain texture over everything
    enable3D: true, // the interactive 3D showcase section
    flickerNeon: true, // subtle neon flicker on accents
  },

  /* ---- SECTION TITLES & SUBTITLES ----
     These are the noir "chapter" names shown above each section.
     Change the wording freely — keep the keys (about, projects, etc.) the same. */
  sectionTitles: {
    about: { kicker: 'The Alley', title: 'About Me' },
    presentation: { kicker: 'The Broadcast', title: 'English Presentation' },
    mossAndIron: { kicker: 'The Heart', title: 'Moss and Iron' },
    projects: { kicker: 'The Wall of Evidence', title: 'Projects' },
    skills: { kicker: 'Tools on the Workbench', title: 'Skills' },
    showcase: { kicker: 'Explore the Street', title: 'The Portfolio Alley' },
    timeline: { kicker: 'The Road', title: 'My Journey' },
    contact: { kicker: 'The Signal', title: 'Contact' },
  },
}
