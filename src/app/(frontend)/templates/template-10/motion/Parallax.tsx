'use client'

import React from 'react'
import { gsap, useGsap } from './gsap'

/** Moves an element up by `y` pixels while its section leaves the top of the screen, for hero layers. */
export function Drift({ children, className = '', y = 60 }: {
  children: React.ReactNode
  className?: string
  y?: number
}) {
  const ref = useGsap<HTMLDivElement>(
    (el, reduced) => {
      if (reduced) return
      gsap.to(el, {
        y: -y,
        ease: 'none',
        scrollTrigger: { trigger: el.closest('section, header') || el, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    [y],
  )

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

/**
 * An image inside a fixed frame: the frame scrolls with the page while the image
 * slides within it, slightly enlarged so its edges never show.
 */
export function ParallaxMedia({ children, amount = 8 }: {
  children: React.ReactNode
  /** Travel as a percentage of the frame's height. */
  amount?: number
}) {
  const ref = useGsap<HTMLDivElement>((el, reduced) => {
    const inner = el.firstElementChild
    if (reduced || !inner) return
    const scale = 1 + amount / 45
    gsap.fromTo(
      inner,
      { yPercent: -amount, scale },
      {
        yPercent: amount,
        scale,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    )
  })

  return (
    <div ref={ref} className="t10-pmedia">
      <div className="t10-pmedia__inner">{children}</div>
    </div>
  )
}
