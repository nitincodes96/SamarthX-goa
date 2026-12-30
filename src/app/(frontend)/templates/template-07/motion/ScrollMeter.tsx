'use client'

import React from 'react'
import { gsap, useGsap } from './gsap'

/** A thin line on the header that lengthens as the page is read. */
export default function ScrollMeter() {
  const ref = useGsap<HTMLSpanElement>((el, reduced) => {
    if (reduced) return
    gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } })
  })
  return <span ref={ref} className="t7-meter" aria-hidden="true" />
}
