/* ============================================================================
   SMALL HELPERS  —  reusable utility functions.
   You usually don't need to edit this file.
   ========================================================================== */

import { useEffect, useState } from 'react'

/* Smoothly scrolls the page to a section by its id (e.g. "projects"). */
export function scrollToId(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/* Returns true when the screen is small (phone-sized). Used to lighten
   heavy effects (3D / rain) on mobile for performance. */
export function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < breakpoint : false,
  )
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < breakpoint)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [breakpoint])
  return isMobile
}

/* Returns true if the user asked their device to reduce motion. */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

/* Turns any YouTube link into the embeddable form for an <iframe>.
   Accepts:  https://youtu.be/ID   or   https://www.youtube.com/watch?v=ID
   Returns:  https://www.youtube.com/embed/ID   (or '' if it can't parse). */
export function youTubeEmbedUrl(url) {
  if (!url) return ''
  try {
    let id = ''
    if (url.includes('youtu.be/')) {
      id = url.split('youtu.be/')[1].split(/[?&]/)[0]
    } else if (url.includes('watch?v=')) {
      id = url.split('watch?v=')[1].split(/[?&]/)[0]
    } else if (url.includes('/embed/')) {
      id = url.split('/embed/')[1].split(/[?&]/)[0]
    }
    return id ? `https://www.youtube.com/embed/${id}` : ''
  } catch {
    return ''
  }
}
