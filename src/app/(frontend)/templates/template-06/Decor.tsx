'use client'

import React from 'react'
import { gsap, useGsap } from './motion/gsap'

interface PendantProps {
  className?: string
  /** Where the lamp hangs in the 1000-wide drawing, and how long its cord is. */
  x?: number
  cord?: number
  /** The beam's left and right edges at the foot of the drawing. */
  beam?: [number, number]
  height?: number
  /** Degrees the shade leans on its cord. */
  lean?: number
  /**
   * `load`: the lamp swings to rest and its beam opens when the page loads.
   * `scroll`: the beam opens as the lamp's section scrolls to the middle of the screen.
   */
  opens?: 'load' | 'scroll'
}

/** A hanging lamp and its flat beam of light. */
export function Pendant({
  className = '',
  x = 500,
  cord = 90,
  beam = [100, 900],
  height = 700,
  lean = 0,
  opens = 'load',
}: PendantProps) {
  const ref = useGsap<HTMLDivElement>((el, reduced) => {
    if (reduced) return
    const swing = el.querySelector('[data-swing]')
    const light = el.querySelector('[data-beam]')
    const section = el.closest('section, header') || el
    if (opens === 'load') {
      gsap.fromTo(swing, { rotation: 6, svgOrigin: `${x} 0` }, { rotation: 0, svgOrigin: `${x} 0`, duration: 3.4, ease: 'elastic.out(1, 0.32)' })
      gsap.fromTo(light, { scaleX: 0, svgOrigin: `${x} ${cord}` }, { scaleX: 1, svgOrigin: `${x} ${cord}`, duration: 1.1, delay: 0.25, ease: 'power3.out' })
      gsap.fromTo(el, { y: 0 }, {
        y: -70,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
      })
      return
    }
    gsap.fromTo(light, { scaleX: 0.15, svgOrigin: `${x} ${cord}` }, {
      scaleX: 1,
      svgOrigin: `${x} ${cord}`,
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top 85%', end: 'center 55%', scrub: true },
    })
    gsap.fromTo(swing, { rotation: 5, svgOrigin: `${x} 0` }, {
      rotation: -5,
      svgOrigin: `${x} 0`,
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
    })
  })

  const y = cord
  // The beam runs on past the drawing; its section clips it, however tall that is.
  const reach = (edge: number, foot: number) => edge + (foot - edge) * 3
  const foot = reach(y + 50, height)
  return (
    <div ref={ref} className={`t6-lamp ${className}`} aria-hidden="true">
      <svg viewBox={`0 0 1000 ${height}`} focusable="false">
        <g data-swing>
          <polygon
            data-beam
            className="t6-lamp__beam"
            points={`${x - 50},${y + 50} ${x + 50},${y + 50} ${reach(x + 50, beam[1])},${foot} ${reach(x - 50, beam[0])},${foot}`}
          />
          <path className="t6-lamp__cord" d={`M${x} -60V${y}`} />
          <g transform={`rotate(${lean} ${x} ${y})`}>
            <path className="t6-lamp__bulb" d={`M${x - 17} ${y + 50}a17 17 0 0 0 34 0z`} />
            <path className="t6-lamp__shade" d={`M${x - 9} ${y - 10}h18v12c30 5 50 24 53 50h-124c3-26 23-45 53-50z`} />
          </g>
        </g>
      </svg>
    </div>
  )
}

/**
 * Beside the circulars preview: a desk lamp that tips towards a sheet as the
 * section scrolls by, its text lines writing themselves under the light.
 */
export function DeskLamp() {
  const ref = useGsap<HTMLDivElement>((el, reduced) => {
    if (reduced) return
    const scrollTrigger = { trigger: el, start: 'top 100%', end: 'center 72%', scrub: true }
    gsap.fromTo(
      el.querySelector('[data-head]'),
      { rotation: -34, svgOrigin: '150 62' },
      { rotation: 0, svgOrigin: '150 62', ease: 'none', scrollTrigger },
    )
    gsap.fromTo(
      el.querySelectorAll('[data-draw]'),
      { strokeDasharray: 1, strokeDashoffset: 1 },
      { strokeDashoffset: 0, ease: 'none', stagger: 0.15, scrollTrigger: { ...scrollTrigger, start: 'top 85%' } },
    )
  })
  return (
    <div ref={ref} className="t6-desk" aria-hidden="true">
      <svg viewBox="0 0 440 250" focusable="false">
        <g data-head>
          <polygon className="t6-lamp__beam" points="172,60 214,102 420,236 196,236" />
          <path className="t6-lamp__bulb" d="M184 72a16 16 0 0 0 22 22z" />
          <path className="t6-lamp__shade" d="M142 54c14-16 36-16 52-2l30 30-54 34-24-34c-8-10-10-20-4-28z" transform="rotate(-6 150 62)" />
        </g>
        <path className="t6-desk__arm" d="M92 232 60 150 150 62" />
        <circle className="t6-lamp__shade" cx="60" cy="150" r="8" />
        <path className="t6-lamp__shade" d="M56 236a36 12 0 0 1 72 0z" />
        <path className="t6-desk__paper" d="m236 236 22-52h132l-22 52z" />
        <path className="t6-desk__line t6-desk__line--head" d="M270 196h48" pathLength={1} data-draw />
        <path className="t6-desk__line" d="M264 209h102" pathLength={1} data-draw />
        <path className="t6-desk__line" d="M258 222h84" pathLength={1} data-draw />
        <path className="t6-desk__table" d="M8 236h424" />
      </svg>
    </div>
  )
}

/** Empty state: the same lamp, switched off. */
export function LampOff() {
  return (
    <div className="t6-lamp-off" aria-hidden="true">
      <svg viewBox="0 0 200 130" focusable="false">
        <path className="t6-lamp__cord" d="M100 0v46" />
        <path className="t6-lamp-off__shade" d="M91 40h18v12c30 5 50 24 53 50H38c3-26 23-45 53-50z" />
        <path className="t6-lamp-off__bulb" d="M83 102a17 17 0 0 0 34 0" />
      </svg>
    </div>
  )
}

/** A reading hall: tall arched windows behind a long table with lamps, laptops and books. */
export function ReadingTable() {
  return (
    <svg className="t6-table" viewBox="0 0 2880 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      {Array.from({ length: 18 }, (_, i) => (
        <g key={i} transform={`translate(${i * 160 + 80} 0)`}>
          <path className="t6-table__window" d="M-54 200V60a54 54 0 0 1 108 0v140z" />
          <path className="t6-table__mullion" d="M-18 200V9M18 200V9M-54 60H54M-54 107H54M-54 154H54" />
        </g>
      ))}
      <path className="t6-table__dark" d="M0 194h2880v6H0z" />
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} transform={`translate(${i * 320 + 160} 0)`}>
          <polygon className="t6-table__beam" points="-38,112 38,112 92,194 -92,194" />
          <path className="t6-table__stem" d="M0 98v92" />
          <path className="t6-table__dark" d="M-20 194v-3a5 5 0 0 1 5-5h30a5 5 0 0 1 5 5v3z" />
          <path className="t6-table__shade" d="M-44 112v-4a16 16 0 0 1 16-16h56a16 16 0 0 1 16 16v4z" />
        </g>
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`translate(${i * 320 + 320} 0)`}>
          {i % 2 ? (
            <>
              <path className="t6-table__shade" d="M-40 182h80v12h-80z" />
              <path className="t6-table__dark" d="M-34 171h70v11h-70z" />
              <path className="t6-table__tint" d="M-38 159h66v12h-66z" />
            </>
          ) : (
            <>
              <path className="t6-table__dark" d="M-36 142a4 4 0 0 1 4-4h64a4 4 0 0 1 4 4v46h-72z" />
              <path className="t6-table__tint" d="M-46 188h92l-5 6h-82z" />
            </>
          )}
        </g>
      ))}
    </svg>
  )
}
