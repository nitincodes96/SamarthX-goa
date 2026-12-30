'use client'

import React from 'react'
import { gsap, useGsap } from './gsap'

/**
 * A row of cards that starts as a staircase, each card a step below the one
 * before it, and climbs into line as the row scrolls up. Desktop only: narrower
 * screens stack the cards.
 */
export default function Climb({ children, className = '', step = 44 }: {
  children: React.ReactNode
  className?: string
  step?: number
}) {
  const ref = useGsap<HTMLUListElement>(
    (el, reduced, wide) => {
      if (reduced || !wide) return
      const column = new Map<number, number>()
      const items = Array.from(el.children) as HTMLElement[]
      items.forEach((item) => {
        const place = column.get(item.offsetTop) || 0
        column.set(item.offsetTop, place + 1)
        gsap.fromTo(
          item,
          { y: place * step },
          { y: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 42%', scrub: true } },
        )
      })
    },
    [step],
  )

  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  )
}
