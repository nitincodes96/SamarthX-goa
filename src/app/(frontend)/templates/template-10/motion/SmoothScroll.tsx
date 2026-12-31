'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'

let instance: Lenis | null = null

/** Pause or resume smooth scrolling, e.g. while a full-screen menu is open. */
export const setScrollLocked = (locked: boolean) => (locked ? instance?.stop() : instance?.start())

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger animations
 * and the scroll stay in step. Skipped entirely with reduced motion. Dialogs and
 * the mobile menu keep native scrolling.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const header = document.querySelector<HTMLElement>('.t10-header')
    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 0.95,
      anchors: { offset: -(header?.offsetHeight || 0) },
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      prevent: (node) => Boolean(node.closest?.('dialog, .t10-mobile')),
    })
    instance = lenis

    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
      instance = null
    }
  }, [])

  return null
}
