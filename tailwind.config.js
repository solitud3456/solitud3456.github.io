/** @type {import('tailwindcss').Config} */

/*
  TAILWIND THEME CONFIG
  ---------------------
  These are the core "Moss and Iron" noir colors used all over the site.
  If you want to change the overall mood, this is one of the two main places
  to do it (the other is src/data/themeData.js).

  Color meanings:
    ink      -> the deepest near-black background
    charcoal -> dark grey panels / cards
    iron     -> cold grey-blue (rusty iron, wet metal)
    moss     -> muted green (mossy walls)
    gold     -> dirty gold (lanterns, old signs) -> MAIN ACCENT
    rust     -> deep red / rust (temple gates, neon)
    ember    -> muted orange glow (street fire, lamps)
*/

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0a0a0b',
        charcoal: '#16161a',
        iron: '#3a3f47',
        moss: '#5b6b4f',
        gold: '#c9a24b',
        rust: '#8c2f2a',
        ember: '#c8742f',
        bone: '#e6ddc8', // off-white paper color for comic captions
      },
      fontFamily: {
        // ⭐ COMIC-BOOK FONT SYSTEM (change here + in src/index.css to swap fonts).
        //   display = Bangers      -> big superhero titles, hero name, headings, logo, buttons
        //   body    = Comic Neue   -> readable body text, cards, descriptions, small UI
        //   (Comic Sans MS is the fallback because it covers Vietnamese accents,
        //    which Comic Neue does not.)
        display: ['"Bangers"', '"Comic Sans MS"', 'cursive'],
        body: ['"Comic Neue"', '"Comic Sans MS"', 'cursive'],
        mono: ['"Comic Neue"', '"Comic Sans MS"', 'cursive'],
      },
      boxShadow: {
        noir: '0 20px 60px -15px rgba(0,0,0,0.9)',
        gold: '0 0 25px -5px rgba(201,162,75,0.45)',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '1' },
          '45%': { opacity: '0.85' },
          '50%': { opacity: '0.55' },
          '55%': { opacity: '0.9' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        drift: {
          '0%': { transform: 'translateY(0) translateX(0)', opacity: '0' },
          '20%': { opacity: '0.5' },
          '100%': { transform: 'translateY(-120px) translateX(40px)', opacity: '0' },
        },
      },
      animation: {
        flicker: 'flicker 4s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        drift: 'drift 9s linear infinite',
      },
    },
  },
  plugins: [],
}
