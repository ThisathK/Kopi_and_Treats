import { useEffect } from 'react'
import { useLocation } from 'react-router'

/**
 * Fades and lifts every `[data-reveal]` element in as it scrolls into view (once each).
 * Elements revealed in the same frame are staggered top-to-bottom, left-to-right.
 *
 * Only runs when the head script in root.tsx added `.reveal` to <html> (JS on, motion allowed),
 * so the prerendered HTML stays fully visible to crawlers and reduced-motion users.
 * Re-scans on every page change, because client-side navigation mounts new elements.
 */
export function useScrollReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (!document.documentElement.classList.contains('reveal')) return
    const pending = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)')

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
          .forEach((entry, i) => {
            const el = entry.target as HTMLElement
            el.style.setProperty('--reveal-delay', `${Math.min(i, 6) * 90}ms`)
            el.classList.add('is-revealed')
            observer.unobserve(el)
          })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
    )
    pending.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])
}
