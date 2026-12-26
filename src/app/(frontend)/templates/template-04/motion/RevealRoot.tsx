'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Fades `[data-t4-reveal]` elements in as they enter the viewport. Without JS,
 * or with reduced motion, nothing is hidden.
 */
export default function RevealRoot() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    // Whatever is already on screen stays put; only what scrolls in fades.
    if (!root.classList.contains('t4-motion')) {
      document.querySelectorAll('[data-t4-reveal]').forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in')
      })
    }
    root.classList.add('t4-motion')

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          io.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    const scan = () =>
      document.querySelectorAll('[data-t4-reveal]:not(.is-in)').forEach((el) => io.observe(el))
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
      root.classList.remove('t4-motion')
    }
  }, [pathname])

  return null
}
