'use client'

import React, { useEffect, useRef } from 'react'

interface Layer {
  el: HTMLElement
  inner: HTMLElement
  speed: number
  x: number
  rotate: number
  fromTop: boolean
}

const MAX_SHIFT = 140
const layers = new Set<Layer>()
let frame = 0

// One scroll listener drives every layer: read all positions, then write.
function update() {
  frame = 0
  const vh = window.innerHeight
  const scale = window.innerWidth < 768 ? 0.5 : 1

  const moves = [...layers].map((layer) => {
    if (layer.fromTop) return window.scrollY > vh * 1.5 ? null : window.scrollY
    const rect = layer.el.getBoundingClientRect()
    if (rect.bottom < -MAX_SHIFT * 2 || rect.top > vh + MAX_SHIFT * 2) return null
    return rect.top + rect.height / 2 - vh / 2
  })

  let i = 0
  for (const layer of layers) {
    const distance = moves[i++]
    if (distance === null) continue
    const clamp = (n: number) => Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, n * scale))
    const y = clamp(distance * layer.speed)
    const x = clamp(distance * layer.x)
    const r = layer.rotate ? ` rotate(${((distance / vh) * layer.rotate).toFixed(2)}deg)` : ''
    layer.inner.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)${r}`
  }
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(update)
}

interface ParallaxProps {
  children: React.ReactNode
  className?: string
  /** Shift per pixel of distance from the viewport centre. Negative rises faster than the page. */
  speed?: number
  /** Optional horizontal drift, same unit as `speed`. */
  x?: number
  /** Degrees of rotation per viewport height travelled. */
  rotate?: number
  /** Measure from the top of the page, so above-the-fold art starts exactly in place. */
  fromTop?: boolean
  decorative?: boolean
}

export default function Parallax({
  children,
  className = '',
  speed = 0.1,
  x = 0,
  rotate = 0,
  fromTop = false,
  decorative = false,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const inner = el?.firstElementChild as HTMLElement | null
    if (!el || !inner) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const layer: Layer = { el, inner, speed, x, rotate, fromTop }

    const stop = () => {
      layers.delete(layer)
      inner.style.transform = ''
      if (layers.size === 0) {
        window.removeEventListener('scroll', schedule)
        window.removeEventListener('resize', schedule)
      }
    }
    const start = () => {
      if (layers.size === 0) {
        window.addEventListener('scroll', schedule, { passive: true })
        window.addEventListener('resize', schedule)
      }
      layers.add(layer)
      schedule()
    }
    const sync = () => (motion.matches ? stop() : start())

    sync()
    motion.addEventListener('change', sync)
    return () => {
      motion.removeEventListener('change', sync)
      stop()
    }
  }, [speed, x, rotate, fromTop])

  return (
    <div ref={ref} className={`ed-parallax ${className}`} aria-hidden={decorative || undefined}>
      <div className="ed-parallax__inner">{children}</div>
    </div>
  )
}
