import React from 'react'
import Icon from '../shared/icons'
import SharedRichText, { hasRichText } from '../shared/RichText'
import { linkTarget } from '../shared/media'
import Reveal from './motion/Reveal'

/** Rich text with the template 07 class names (`t7-rich`, `t7-h`…). */
export function RichText(props: { data: unknown; className?: string; demoteHeadings?: boolean }) {
  return <SharedRichText {...props} prefix="t7" />
}

const hasText = (value: unknown) => (typeof value === 'string' ? Boolean(value.trim()) : hasRichText(value))

function Text({ value, className, heading = false }: { value: unknown; className: string; heading?: boolean }) {
  if (typeof value === 'string') {
    return heading ? <h2 className={`t7-h t7-h--h2 ${className}`}>{value}</h2> : <p className={className}>{value}</p>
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
    <Reveal as="header" className={`t7-title t7-title--${layout}`}>
      {hasText(heading) && <Text value={heading} className="t7-rich--title" heading />}
      {(hasText(description) || action) && (
        <div className="t7-title__aside">
          {hasText(description) && <Text value={description} className="t7-lead" />}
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
    <a href={href} {...linkTarget(newTab)} className={`t7-btn t7-btn--${variant} ${className}`}>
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
    <div className={`t7-buttons ${className}`}>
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

/** Category and date of an article. */
export function Meta({ category, date, children }: {
  category?: string | null
  date?: string | null
  children?: React.ReactNode
}) {
  if (!category?.trim() && !date) return null
  return (
    <p className="t7-meta">
      {category?.trim() && <span className="t7-tag">{category.trim()}</span>}
      {date && <time dateTime={date}>{children}</time>}
    </p>
  )
}

export { Icon }
