'use client'

import React from 'react'
import { gsap, useGsap } from './motion/gsap'

type Svg = React.SVGProps<SVGSVGElement>

/** Draws every `[data-draw]` stroke of the element in, on load or when it scrolls into view. */
function useDraw<T extends HTMLElement>(immediate = false) {
  return useGsap<T>((el, reduced) => {
    if (reduced) return
    const strokes = el.querySelectorAll<SVGPathElement>('[data-draw]')
    const pops = el.querySelectorAll<SVGElement>('[data-pop]')
    const trigger = immediate ? undefined : { trigger: el, start: 'top 85%', once: true }
    gsap.fromTo(
      strokes,
      { strokeDasharray: 1, strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: 0.12, delay: immediate ? 0.3 : 0, scrollTrigger: trigger },
    )
    gsap.from(pops, {
      scale: 0,
      transformOrigin: '50% 50%',
      duration: 0.7,
      ease: 'back.out(1.8)',
      stagger: 0.07,
      delay: immediate ? 0.5 : 0.2,
      scrollTrigger: trigger,
    })
  })
}

/** Moves each `[data-depth]` layer of the element at its own speed while it scrolls past. */
function useDepth<T extends HTMLElement>(range: 'cross' | 'exit' = 'cross') {
  return useGsap<T>((el, reduced) => {
    if (reduced) return
    const trigger = range === 'exit' ? el.closest('section') || el : el
    el.querySelectorAll<HTMLElement>('[data-depth]').forEach((layer) => {
      const depth = Number(layer.dataset.depth) || 0
      gsap.fromTo(
        layer,
        { y: range === 'exit' ? 0 : depth / 2 },
        {
          y: -depth,
          ease: 'none',
          scrollTrigger: { trigger, start: range === 'exit' ? 'top top' : 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })
  })
}

/** A rounded-square node with a smaller square inside. */
function Node({ x, y, size = 28, tone = 'primary' }: { x: number; y: number; size?: number; tone?: 'primary' | 'one' | 'two' }) {
  const inner = size * 0.36
  return (
    <g className={`t5-node t5-node--${tone}`} data-pop>
      <rect x={x - size / 2} y={y - size / 2} width={size} height={size} rx={size * 0.22} />
      <rect className="t5-node__core" x={x - inner / 2} y={y - inner / 2} width={inner} height={inner} rx={inner * 0.3} />
    </g>
  )
}

function Plus({ x, y, size = 10 }: { x: number; y: number; size?: number }) {
  return <path className="t5-plus" d={`M${x - size} ${y}h${size * 2}M${x} ${y - size}v${size * 2}`} />
}

/** A trace and a short signal dash that keeps travelling along it. */
function Trace({ d, delay = 0 }: { d: string; delay?: number }) {
  return (
    <>
      <path className="t5-trace" d={d} pathLength={1} data-draw />
      <path className="t5-pulse" d={d} pathLength={1} style={{ animationDelay: `${1.8 + delay}s` }} />
    </>
  )
}

const HERO_TRACES = [
  'M120 196C236 196 190 474 312 486',
  'M88 436C196 436 186 566 312 566',
  'M176 664C238 664 246 646 312 646',
  'M1320 166C1204 166 1250 474 1128 486',
  'M1352 416C1244 416 1254 566 1128 566',
  'M1264 636C1202 636 1194 646 1128 646',
]

const svgProps: Svg = { viewBox: '0 0 1440 800', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': true, focusable: false }

/**
 * Behind the home hero: a fading hairline grid, traces running from nodes at
 * both edges into the product frame, and nodes and marks on top. The three
 * layers part at different speeds as the hero scrolls away.
 */
export function HeroNetwork() {
  const draw = useDraw<HTMLDivElement>(true)
  const depth = useDepth<HTMLDivElement>('exit')
  return (
    <div ref={depth} className="t5-hero__art" aria-hidden="true">
      <div ref={draw} className="t5-art">
        <svg {...svgProps} className="t5-art__layer t5-art__grid" data-depth="40">
          <defs>
            <pattern id="t5-grid" width="56" height="56" patternUnits="userSpaceOnUse">
              <path d="M56 0H0v56" />
            </pattern>
          </defs>
          <rect width="1440" height="800" fill="url(#t5-grid)" />
        </svg>
        <svg {...svgProps} className="t5-art__layer" data-depth="90">
          {HERO_TRACES.map((d, i) => (
            <Trace key={d} d={d} delay={i * 0.55} />
          ))}
        </svg>
        <svg {...svgProps} className="t5-art__layer" data-depth="170">
          <Node x={120} y={196} size={34} tone="primary" />
          <Node x={88} y={436} size={26} tone="one" />
          <Node x={176} y={664} size={30} tone="two" />
          <Node x={1320} y={166} size={30} tone="two" />
          <Node x={1352} y={416} size={34} tone="primary" />
          <Node x={1264} y={636} size={26} tone="one" />
          <Plus x={330} y={128} />
          <Plus x={1110} y={96} size={8} />
          <Plus x={1196} y={300} size={6} />
          <Plus x={250} y={330} size={6} />
          <circle className="t5-ring" cx="1040" cy="224" r="7" data-pop />
          <circle className="t5-ring" cx="404" cy="266" r="5" data-pop />
        </svg>
      </div>
    </div>
  )
}

const BANNER_NODES: { x: number; y: number; size: number; tone: 'primary' | 'one' | 'two' }[] = [
  { x: 60, y: 70, size: 52, tone: 'one' },
  { x: 236, y: 44, size: 40, tone: 'primary' },
  { x: 420, y: 86, size: 60, tone: 'two' },
  { x: 140, y: 190, size: 40, tone: 'two' },
  { x: 330, y: 196, size: 50, tone: 'one' },
  { x: 488, y: 210, size: 30, tone: 'primary' },
]

const BANNER_LINKS = [
  'M86 70C150 70 170 44 216 44',
  'M256 44C330 44 344 86 390 86',
  'M60 96C60 160 96 190 120 190',
  'M160 190C240 190 250 196 305 196',
  'M420 116C420 180 450 210 473 210',
  'M236 64C236 140 300 150 330 171',
]

/** Inner-page banner art: a small graph of nodes whose links draw in, then carry signals. */
export function BannerNodes() {
  const draw = useDraw<HTMLDivElement>(true)
  const depth = useDepth<HTMLDivElement>('exit')
  return (
    <div ref={depth} className="t5-banner__art" aria-hidden="true">
      <div ref={draw} className="t5-art">
        <svg viewBox="0 0 540 260" className="t5-art__layer" data-depth="40" focusable="false">
          {BANNER_LINKS.map((d, i) => (
            <Trace key={d} d={d} delay={i * 0.45} />
          ))}
        </svg>
        <svg viewBox="0 0 540 260" className="t5-art__layer t5-art__bob" data-depth="100" focusable="false">
          {BANNER_NODES.map((n) => (
            <Node key={`${n.x}-${n.y}`} {...n} />
          ))}
          <Plus x={520} y={30} size={7} />
          <Plus x={20} y={236} size={6} />
        </svg>
      </div>
    </div>
  )
}

const BARS = [34, 48, 40, 62, 56, 74, 68, 88]
const TREND = 'M6 92C40 88 52 70 86 72s52 18 86-6 56-34 90-38 40-12 52-14'

/** A small chart drawn in the first figure card: bars rise and the trend line draws on scroll. */
export function FigureChart() {
  const ref = useGsap<HTMLDivElement>((el, reduced) => {
    if (reduced) return
    const trigger = { trigger: el, start: 'top 90%', once: true }
    gsap.from(el.querySelectorAll('rect'), {
      scaleY: 0,
      transformOrigin: '50% 100%',
      duration: 1,
      ease: 'power3.out',
      stagger: 0.06,
      scrollTrigger: trigger,
    })
    gsap.fromTo(
      el.querySelectorAll('[data-draw]'),
      { strokeDasharray: 1, strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut', delay: 0.3, scrollTrigger: trigger },
    )
  })
  return (
    <div ref={ref} className="t5-chart" aria-hidden="true">
      <svg viewBox="0 0 320 120" preserveAspectRatio="none" focusable="false">
        {BARS.map((h, i) => (
          <rect key={i} x={10 + i * 38} y={116 - h} width="22" height={h} rx="4" />
        ))}
        <path d={TREND} pathLength={1} data-draw />
      </svg>
    </div>
  )
}

/** Beside the circulars preview: a stack of sheets that shuffles, linked to a tick. */
export function DocFlow() {
  const draw = useDraw<HTMLDivElement>()
  const depth = useDepth<HTMLDivElement>()
  return (
    <div ref={depth} className="t5-docflow" aria-hidden="true">
      <div ref={draw} className="t5-art">
        <svg viewBox="0 0 320 260" className="t5-art__layer" data-depth="30" focusable="false">
          <Trace d="M206 150C262 150 250 214 286 214" />
          <Plus x={30} y={30} size={7} />
          <Plus x={292} y={40} size={5} />
        </svg>
        <svg viewBox="0 0 320 260" className="t5-art__layer" data-depth="80" focusable="false">
          {[2, 1, 0].map((i) => (
            <g key={i} className={`t5-sheet t5-sheet--${i}`}>
              <rect x={46 + i * 14} y={52 + i * 14} width="140" height="176" rx="12" />
              <rect className="t5-sheet__head" x={64 + i * 14} y={72 + i * 14} width="56" height="10" rx="3" />
              <path className="t5-sheet__lines" d={`M${64 + i * 14} ${100 + i * 14}h96M${64 + i * 14} ${116 + i * 14}h96M${64 + i * 14} ${132 + i * 14}h64`} />
            </g>
          ))}
          <g className="t5-node t5-node--primary" data-pop>
            <rect x="268" y="196" width="36" height="36" rx="8" />
            <path className="t5-tick" d="m277 214 6 6 12-12" />
          </g>
        </svg>
      </div>
    </div>
  )
}

/** Empty state: a folder outline with nodes circling it. */
export function EmptyNodes() {
  const draw = useDraw<HTMLDivElement>()
  return (
    <div ref={draw} className="t5-empty__art t5-art" aria-hidden="true">
      <svg viewBox="0 0 220 160" focusable="false">
        <circle className="t5-orbit" cx="110" cy="84" r="64" pathLength={1} data-draw />
        <path className="t5-trace t5-trace--bold" d="M72 62h26l8 10h42v52H72z" pathLength={1} data-draw />
        <g className="t5-orbit__spin">
          <Node x={46} y={84} size={18} tone="one" />
          <Node x={174} y={84} size={18} tone="two" />
          <Node x={110} y={20} size={14} tone="primary" />
        </g>
      </svg>
    </div>
  )
}

/** A geometric quote mark for statement rows. */
export function QuoteMark() {
  const depth = useDepth<HTMLSpanElement>()
  return (
    <span ref={depth} className="t5-quote__mark" aria-hidden="true">
      <svg viewBox="0 0 96 64" data-depth="50" focusable="false">
        <path d="M0 8a8 8 0 0 1 8-8h28a8 8 0 0 1 8 8v22c0 18-10 30-30 34l-4-10c10-4 15-10 16-18H8a8 8 0 0 1-8-8z" />
        <path d="M52 8a8 8 0 0 1 8-8h28a8 8 0 0 1 8 8v22c0 18-10 30-30 34l-4-10c10-4 15-10 16-18H60a8 8 0 0 1-8-8z" />
      </svg>
    </span>
  )
}
