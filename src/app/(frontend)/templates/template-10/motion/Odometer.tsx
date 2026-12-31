'use client'

import React from 'react'
import { gsap, useGsap } from './gsap'

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']

/**
 * A number whose digits roll into place, each on its own 0–9 strip
 * as wide as the digit it lands on. The
 * server renders the final value (CSS positions each strip from `--d`), and
 * screen readers get the plain number; numbers already on screen at load are left alone.
 */
export default function Odometer({ value, enabled = true }: { value: number; enabled?: boolean }) {
  const text = Math.round(value).toLocaleString('en-IN')

  const ref = useGsap<HTMLSpanElement>(
    (el, reduced) => {
      if (!enabled || reduced) return
      if (el.getBoundingClientRect().top < window.innerHeight) return
      el.querySelectorAll<HTMLElement>('[data-digit]').forEach((strip, i) => {
        gsap.fromTo(
          strip,
          { y: 0, yPercent: 0 },
          {
            y: 0,
            yPercent: -Number(strip.dataset.digit) * 10,
            duration: 1.6 + i * 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        )
      })
    },
    [value, enabled],
  )

  return (
    <span ref={ref} className="t10-odo">
      <span className="sr-only">{text}</span>
      {[...text].map((char, i) =>
        /\d/.test(char) ? (
          <span key={i} className="t10-odo__window" aria-hidden="true">
            <span className="t10-odo__size">{char}</span>
            <span className="t10-odo__strip" data-digit={char} style={{ '--d': char } as React.CSSProperties}>
              {DIGITS.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i} aria-hidden="true">
            {char}
          </span>
        ),
      )}
    </span>
  )
}
