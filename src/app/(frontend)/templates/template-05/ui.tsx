import React from 'react'
import Icon from '../shared/icons'
import SharedRichText, { hasRichText } from '../shared/RichText'
import { linkTarget } from '../shared/media'
import Reveal from './motion/Reveal'

/** Rich text with the template 05 class names (`t5-rich`, `t5-h`…). */
export function RichText(props: { data: unknown; className?: string; demoteHeadings?: boolean }) {
  return <SharedRichText {...props} prefix="t5" />
}

/** A pill badge on a 10% brand tint; `dot` adds a small square in front. */
export function Tagline({ children, light = false, dot = false }: {
  children: React.ReactNode
  light?: boolean
  dot?: boolean
}) {
  return (
    <p className={`t5-tagline ${light ? 't5-tagline--light' : ''}`}>
      {dot && <span className="t5-tagline__dot" aria-hidden="true" />}
      {children}
    </p>
  )
}

const hasText = (value: unknown) => (typeof value === 'string' ? Boolean(value.trim()) : hasRichText(value))

function Text({ value, className, heading = false }: { value: unknown; className: string; heading?: boolean }) {
  if (typeof value === 'string') {
    return heading ? <h2 className={`t5-h t5-h--h2 ${className}`}>{value}</h2> : <p className={className}>{value}</p>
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
      className={`t5-title ${split ? 't5-title--split' : ''} ${light ? 't5-title--light' : ''}`}
    >
      <div className="t5-title__main">
        {tagline && <Tagline light={light}>{tagline}</Tagline>}
        {hasText(heading) && <Text value={heading} className="t5-rich--title" heading />}
        {!split && hasText(description) && <Text value={description} className="t5-lead t5-rich--lead" />}
      </div>
      {split && (hasText(description) || action) && (
        <div className="t5-title__aside">
          {hasText(description) && <Text value={description} className="t5-lead t5-rich--lead" />}
          {action}
        </div>
      )}
      {!split && action && <div className="t5-title__action">{action}</div>}
    </Reveal>
  )
}

/** Button label that rolls up to a second copy on hover. */
function Roll({ children }: { children: React.ReactNode }) {
  return (
    <span className="t5-roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  )
}

/** The arrow of a primary button; it slides out and a copy slides in on hover. */
function ArrowChip({ icon = 'ArrowRight' }: { icon?: string }) {
  return (
    <span className="t5-btn__chip" aria-hidden="true">
      <Icon name={icon} size={18} />
      <Icon name={icon} size={18} />
    </span>
  )
}

/** Button link: `primary` is the brand colour with an arrow, `secondary` is ink, `ghost` is outlined. */
export function PillLink({ href, children, variant = 'primary', icon, newTab, className = '' }: {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  icon?: string | null
  newTab?: boolean | null
  className?: string
}) {
  return (
    <a href={href} {...linkTarget(newTab)} className={`t5-btn t5-btn--${variant} ${className}`}>
      <Roll>{children}</Roll>
      {variant === 'primary' && <ArrowChip icon={icon || undefined} />}
    </a>
  )
}

/** The same button as a button element. */
export function PillButton({ children, variant = 'primary', icon, className = '', ...props }: {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  icon?: string
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" {...props} className={`t5-btn t5-btn--${variant} ${className}`}>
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

/** A row of CMS buttons: primary ones in the brand colour, the rest ink (or outlined on dark). */
export function Buttons({ buttons, light = false, className = '' }: {
  buttons?: ButtonLink[] | null
  light?: boolean
  className?: string
}) {
  const valid = (buttons || []).filter((b) => b.label?.trim() && b.url)
  if (!valid.length) return null
  return (
    <div className={`t5-buttons ${className}`}>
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
    <a href={href} className={`t5-more ${light ? 't5-more--light' : ''} ${stretch ? 't5-stretch' : ''}`}>
      {children}
      <Icon name="ArrowUpRight" size={16} />
    </a>
  )
}

export { Icon }
