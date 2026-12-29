'use client'

import React from 'react'
import { gsap, useGsap } from './gsap'

/**
 * One card of a sticky stack: it pins below the header (CSS sticky) and, as the
 * next card slides over it, shrinks and dims slightly. The last card stays put.
 */
export default function StackCard({ children, last = false }: { children: React.ReactNode; last?: boolean }) {
  const ref = useGsap<HTMLDivElement>(
    (el, reduced) => {
      const card = el.firstElementChild
      const next = el.nextElementSibling
      if (reduced || last || !card || !next) return
      gsap.to(card, {
        scale: 0.93,
        filter: 'brightness(0.94)',
        ease: 'none',
        scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top+=120', scrub: true },
      })
    },
    [last],
  )

  return (
    <div ref={ref} className="t5-stack__item">
      {children}
    </div>
  )
}
