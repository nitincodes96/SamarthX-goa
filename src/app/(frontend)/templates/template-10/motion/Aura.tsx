'use client'

import React from 'react'
import { gsap, useGsap } from './gsap'

const TRAVEL = [90, -70, 120]

/** Soft washes of the brand colours behind a section, each drifting at its own pace with the scroll. */
export default function Aura({ className = '' }: { className?: string }) {
  const ref = useGsap<HTMLDivElement>((el, reduced) => {
    if (reduced) return
    Array.from(el.children).forEach((wash, i) => {
      gsap.fromTo(
        wash,
        { y: -TRAVEL[i] },
        {
          y: TRAVEL[i],
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })
  })

  return (
    <div ref={ref} className={`t10-aura ${className}`} aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  )
}
