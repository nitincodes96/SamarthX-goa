import React from 'react'
import Icon from '../shared/icons'
import SharedRichText, { hasRichText } from '../shared/RichText'
import { linkTarget } from '../shared/media'
import Reveal from './motion/Reveal'

/** Rich text with the template 06 class names (`t6-rich`, `t6-h`…). */
export function RichText(props: { data: unknown; className?: string; demoteHeadings?: boolean }) {
  return <SharedRichText {...props} prefix="t6" />
}

export type Tint = 'lav' | 'warm' | 'mint' | 'cream'

/** The card tints, in the order a row of cards uses them. */
const TINTS: Tint[] = ['lav', 'warm', 'mint', 'cream']
export const tintAt = (i: number) => `t6-card--${TINTS[i % TINTS.length]}`

/** How far each card of a row drifts, so neighbours never move together. */
const STEPS = [10, 34, 18, 42]
export const stepAt = (i: number) => STEPS[i % STEPS.length]

const hasText = (value: unknown) => (typeof value === 'string' ? Boolean(value.trim()) : hasRichText(value))

function Text({ value, className, heading = false }: { value: unknown; className: string; heading?: boolean }) {
  if (typeof value === 'string') {
    return heading ? <h2 className={`t6-h t6-h--h2 ${className}`}>{value}</h2> : <p className={className}>{value}</p>
  }
  return <RichText data={value} className={className} />
}

/**
 * A section's title block from the CMS heading and description. `split` puts the
 * description or action on the right; `stack` keeps everything in one left column.
 */
export function SectionTitle({ heading, description, action, layout = 'split' }: {
  heading?: unknown
  description?: unknown
  action?: React.ReactNode
  layout?: 'split' | 'center' | 'stack'
}) {
  if (!hasText(heading) && !hasText(description) && !action) return null
  return (
    <Reveal as="header" className={`t6-title t6-title--${layout}`}>
      {hasText(heading) && <Text value={heading} className="t6-rich--title" heading />}
      {(hasText(description) || action) && (
        <div className="t6-title__aside">
          {hasText(description) && <Text value={description} className="t6-lead" />}
          {action}
        </div>
      )}
    </Reveal>
  )
}

type Variant = 'primary' | 'secondary' | 'ghost'

/** Pill button link: `primary` is filled with the brand colour, `secondary` outlined in it, `ghost` outlined in ink. */
export function PillLink({ href, children, variant = 'primary', newTab, className = '' }: {
  href: string
  children: React.ReactNode
  variant?: Variant
  newTab?: boolean | null
  className?: string
}) {
  return (
    <a href={href} {...linkTarget(newTab)} className={`t6-btn t6-btn--${variant} ${className}`}>
      {children}
    </a>
  )
}

export interface ButtonLink {
  id?: string | null
  label?: string | null
  url?: string | null
  variant?: string | null
  openInNewTab?: boolean | null
}

/** A row of CMS buttons: primary ones filled, the rest outlined. */
export function Buttons({ buttons, className = '' }: { buttons?: ButtonLink[] | null; className?: string }) {
  const valid = (buttons || []).filter((b) => b.label?.trim() && b.url)
  if (!valid.length) return null
  return (
    <div className={`t6-buttons ${className}`}>
      {valid.map((btn, i) => (
        <PillLink
          key={btn.id || i}
          href={btn.url || '#'}
          newTab={btn.openInNewTab}
          variant={(btn.variant || 'primary') === 'primary' ? 'primary' : 'secondary'}
        >
          {btn.label?.trim()}
        </PillLink>
      ))}
    </div>
  )
}

/** The CMS icon drawn large at the back of a card, moving on its own layer. */
export function CardArt({ icon, depth = 26 }: { icon?: string | null; depth?: number }) {
  if (!icon) return null
  return (
    <span className="t6-card__art" data-layer={depth} aria-hidden="true">
      <Icon name={icon} size={132} />
    </span>
  )
}

/** Category and date of an article. */
export function Meta({ category, date, children }: {
  category?: string | null
  date?: string | null
  children?: React.ReactNode
}) {
  if (!category?.trim() && !date) return null
  return (
    <p className="t6-meta">
      {category?.trim() && <span className="t6-tag">{category.trim()}</span>}
      {date && <time dateTime={date}>{children}</time>}
    </p>
  )
}

export { Icon }
