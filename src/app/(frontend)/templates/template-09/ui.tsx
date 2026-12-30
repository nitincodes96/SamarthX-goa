import React from 'react'
import Icon from '../shared/icons'
import SharedRichText, { hasRichText } from '../shared/RichText'
import { linkTarget } from '../shared/media'
import Reveal from './motion/Reveal'

/** Rich text with the template 09 class names (`t9-rich`, `t9-h`…). */
export function RichText(props: { data: unknown; className?: string; demoteHeadings?: boolean }) {
  return <SharedRichText {...props} prefix="t9" />
}

const hasText = (value: unknown) => (typeof value === 'string' ? Boolean(value.trim()) : hasRichText(value))

function Text({ value, className, heading = false }: { value: unknown; className: string; heading?: boolean }) {
  if (typeof value === 'string') {
    return heading ? <h2 className={`t9-h t9-h--h2 ${className}`}>{value}</h2> : <p className={className}>{value}</p>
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
    <Reveal as="header" className={`t9-title t9-title--${layout}`}>
      {hasText(heading) && <Text value={heading} className="t9-rich--title" heading />}
      {(hasText(description) || action) && (
        <div className="t9-title__aside">
          {hasText(description) && <Text value={description} className="t9-lead" />}
          {action}
        </div>
      )}
    </Reveal>
  )
}

type Variant = 'primary' | 'secondary' | 'ghost'

/** Button link: `primary` is filled with the brand colour, `secondary` outlined in it, `ghost` outlined in ink. */
export function ButtonLink({ href, children, variant = 'primary', newTab, className = '' }: {
  href: string
  children: React.ReactNode
  variant?: Variant
  newTab?: boolean | null
  className?: string
}) {
  return (
    <a href={href} {...linkTarget(newTab)} className={`t9-btn t9-btn--${variant} ${className}`}>
      {children}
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
    <div className={`t9-buttons ${className}`}>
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
    <p className="t9-meta">
      {category?.trim() && <span className="t9-tag">{category.trim()}</span>}
      {date && <time dateTime={date}>{children}</time>}
    </p>
  )
}

export { Icon }
