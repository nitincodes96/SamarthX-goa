'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export { gsap, ScrollTrigger }

type Setup<T extends HTMLElement> = (el: T, reduced: boolean) => void | (() => void)

/**
 * Runs a GSAP setup scoped to one element. Everything it creates is reverted on
 * unmount, and re-run when the reduced-motion preference changes.
 * The first call marks <html data-t2-motion>, which tells the stylesheet that
 * JavaScript is in charge of revealing content (see `.t2-reveal`).
 */
export function useGsap<T extends HTMLElement = HTMLDivElement>(setup: Setup<T>, deps: unknown[] = []) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    document.documentElement.dataset.t2Motion = ''
    const mm = gsap.matchMedia()
    mm.add(
      { reduced: '(prefers-reduced-motion: reduce)', full: '(prefers-reduced-motion: no-preference)' },
      (context) => setup(el, Boolean(context.conditions?.reduced)),
      el,
    )
    return () => mm.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ref
}
