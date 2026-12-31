'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export { gsap, ScrollTrigger }

type Setup<T extends HTMLElement> = (el: T, reduced: boolean, wide: boolean) => void | (() => void)

/**
 * Runs a GSAP setup scoped to one element. Everything it creates is reverted on
 * unmount, and re-run when the reduced-motion preference or the desktop breakpoint changes.
 * The first call marks <html data-t10-motion>, which tells the stylesheet that
 * JavaScript is in charge of revealing content (see `.t10-reveal`).
 */
export function useGsap<T extends HTMLElement = HTMLDivElement>(setup: Setup<T>, deps: unknown[] = []) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    document.documentElement.dataset.t10Motion = ''
    const mm = gsap.matchMedia()
    mm.add(
      {
        reduced: '(prefers-reduced-motion: reduce)',
        full: '(prefers-reduced-motion: no-preference)',
        wide: '(min-width: 1024px)',
      },
      (context) => setup(el, Boolean(context.conditions?.reduced), Boolean(context.conditions?.wide)),
      el,
    )
    return () => mm.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ref
}
