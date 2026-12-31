import React from 'react'
import Icon from '../shared/icons'
import SharedRichText, { hasRichText } from '../shared/RichText'
import { linkTarget } from '../shared/media'
import Reveal from './motion/Reveal'

/** Rich text with the template 10 class names (`t10-rich`, `t10-h`…). */
export function RichText(props: { data: unknown; className?: string; demoteHeadings?: boolean }) {
  return <SharedRichText {...props} prefix="t10" />
}

const hasText = (value: unknown) => (typeof value === 'string' ? Boolean(value.trim()) : hasRichText(value))

function Text({ value, className, heading = false }: { value: unknown; className: string; heading?: boolean }) {
  if (typeof value === 'string') {
    return heading ? <h2 className={`t10-h t10-h--h2 ${className}`}>{value}</h2> : <p className={className}>{value}</p>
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
    <Reveal as="header" className={`t10-title t10-title--${layout}`}>
      {hasText(heading) && <Text value={heading} className="t10-rich--title" heading />}
      {(hasText(description) || action) && (
        <div className="t10-title__aside">
          {hasText(description) && <Text value={description} className="t10-lead" />}
          {action}
        </div>
      )}
    </Reveal>
  )
}

type Variant = 'primary' | 'secondary' | 'ghost'

/** Button link: `primary` is filled with the brand colour, `secondary` outlined in it, `ghost` outlined in ink. */
export function ButtonLink({ href, children, variant = 'primary', newTab, arrow = true, className = '' }: {
  href: string
  children: React.ReactNode
  variant?: Variant
  newTab?: boolean | null
  /** The round arrow at the end of the button. */
  arrow?: boolean
  className?: string
}) {
  return (
    <a href={href} {...linkTarget(newTab)} className={`t10-btn t10-btn--${variant} ${className}`}>
      {children}
      {arrow && (
        <span className="t10-dot" aria-hidden="true">
          <Icon name="ArrowUpRight" size={18} />
        </span>
      )}
    </a>
  )
}

export interface ButtonData {
  id?: string | null
  label?: string | null
  url?: string | null
  variant?: string | null
  openInNewTab?: boolean | null
}

/** A row of CMS buttons: primary ones filled, the rest outlined. */
export function Buttons({ buttons, className = '' }: { buttons?: ButtonData[] | null; className?: string }) {
  const valid = (buttons || []).filter((b) => b.label?.trim() && b.url)
  if (!valid.length) return null
  return (
    <div className={`t10-buttons ${className}`}>
      {valid.map((btn, i) => (
        <ButtonLink
          key={btn.id || i}
          href={btn.url || '#'}
          newTab={btn.openInNewTab}
          variant={(btn.variant || 'primary') === 'primary' ? 'primary' : 'secondary'}
        >
          {btn.label?.trim()}
        </ButtonLink>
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
    <p className="t10-meta">
      {category?.trim() && <span className="t10-tag">{category.trim()}</span>}
      {date && <time dateTime={date}>{children}</time>}
    </p>
  )
}

export { Icon }
