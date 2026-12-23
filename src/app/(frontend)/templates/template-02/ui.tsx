import React from 'react'
import Icon from '../shared/icons'
import SharedRichText, { hasRichText } from '../shared/RichText'
import { linkTarget } from '../shared/media'
import Reveal from './motion/Reveal'

/** Rich text with the template 02 class names (`t2-rich`, `t2-h`…). */
export function RichText(props: { data: unknown; className?: string; demoteHeadings?: boolean }) {
  return <SharedRichText {...props} prefix="t2" />
}

/** A small uppercase label, led by a square dot unless `dot` is off. */
export function Tagline({ children, light = false, dot = true }: {
  children: React.ReactNode
  light?: boolean
  dot?: boolean
}) {
  return (
    <p className={`t2-tagline ${light ? 't2-tagline--light' : ''}`}>
      {dot && <span className="t2-tagline__dot" aria-hidden="true" />}
      {children}
    </p>
  )
}

const hasText = (value: unknown) => (typeof value === 'string' ? Boolean(value.trim()) : hasRichText(value))

function Text({ value, className, heading = false }: { value: unknown; className: string; heading?: boolean }) {
  if (typeof value === 'string') {
    return heading ? <h2 className={`t2-h t2-h--h2 ${className}`}>{value}</h2> : <p className={className}>{value}</p>
  }
  return <RichText data={value} className={className} />
}

/**
 * A section's title block: tagline, CMS heading and description. Centred by
 * default; `split` puts the heading left and the description or action right.
 */
export function SectionTitle({ tagline, heading, description, action, light = false, split = false }: {
  tagline?: React.ReactNode
  heading?: unknown
  description?: unknown
  action?: React.ReactNode
  light?: boolean
  split?: boolean
}) {
  if (!tagline && !hasText(heading) && !hasText(description) && !action) return null
  return (
    <Reveal
      as="header"
      className={`t2-title ${split ? 't2-title--split' : ''} ${light ? 't2-title--light' : ''}`}
    >
      <div className="t2-title__main">
        {tagline && <Tagline light={light}>{tagline}</Tagline>}
        {hasText(heading) && <Text value={heading} className="t2-rich--title" heading />}
        {!split && hasText(description) && <Text value={description} className="t2-lead t2-rich--lead" />}
      </div>
      {split && (hasText(description) || action) && (
        <div className="t2-title__aside">
          {hasText(description) && <Text value={description} className="t2-lead t2-rich--lead" />}
          {action}
        </div>
      )}
      {!split && action && <div className="t2-title__action">{action}</div>}
    </Reveal>
  )
}

/** Button label that rolls up to a second copy on hover. */
function Roll({ children }: { children: React.ReactNode }) {
  return (
    <span className="t2-roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  )
}

/** The round icon chip of a primary button; its arrow slides out and a copy slides in on hover. */
function ArrowChip({ icon = 'ArrowUpRight' }: { icon?: string }) {
  return (
    <span className="t2-btn__chip" aria-hidden="true">
      <Icon name={icon} size={16} />
      <Icon name={icon} size={16} />
    </span>
  )
}

/** Pill link: `primary` is accent with an arrow chip, `secondary` is navy, `ghost` is outlined. */
export function PillLink({ href, children, variant = 'primary', icon, newTab, className = '' }: {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  icon?: string | null
  newTab?: boolean | null
  className?: string
}) {
  return (
    <a href={href} {...linkTarget(newTab)} className={`t2-btn t2-btn--${variant} ${className}`}>
      <Roll>{children}</Roll>
      {variant === 'primary' && <ArrowChip icon={icon || undefined} />}
    </a>
  )
}

/** The same pill as a button element. */
export function PillButton({ children, variant = 'primary', icon, className = '', ...props }: {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  icon?: string
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" {...props} className={`t2-btn t2-btn--${variant} ${className}`}>
      <Roll>{children}</Roll>
      {variant === 'primary' && <ArrowChip icon={icon} />}
    </button>
  )
}

export interface ButtonLink {
  id?: string | null
  label?: string | null
  url?: string | null
  variant?: string | null
  icon?: string | null
  openInNewTab?: boolean | null
}

/** A row of CMS buttons: primary ones are accent pills, the rest navy (or outlined on dark). */
export function Buttons({ buttons, light = false, className = '' }: {
  buttons?: ButtonLink[] | null
  light?: boolean
  className?: string
}) {
  const valid = (buttons || []).filter((b) => b.label?.trim() && b.url)
  if (!valid.length) return null
  return (
    <div className={`t2-buttons ${className}`}>
      {valid.map((btn, i) => (
        <PillLink
          key={btn.id || i}
          href={btn.url || '#'}
          newTab={btn.openInNewTab}
          variant={(btn.variant || 'primary') === 'primary' ? 'primary' : light ? 'ghost' : 'secondary'}
        >
          {btn.label?.trim()}
        </PillLink>
      ))}
    </div>
  )
}

/** "Read more →" in the brand colour. */
export function MoreLink({ href, children, light = false, stretch = false }: {
  href: string
  children: React.ReactNode
  light?: boolean
  stretch?: boolean
}) {
  return (
    <a href={href} className={`t2-more ${light ? 't2-more--light' : ''} ${stretch ? 't2-stretch' : ''}`}>
      {children}
      <Icon name="ArrowUpRight" size={16} />
    </a>
  )
}

export { Icon }
