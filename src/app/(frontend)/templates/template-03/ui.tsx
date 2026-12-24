import React from 'react'
import Icon from '../shared/icons'
import SharedRichText, { hasRichText } from '../shared/RichText'
import { linkTarget } from '../shared/media'

export function RichText(props: { data: unknown; className?: string; demoteHeadings?: boolean }) {
  return <SharedRichText {...props} prefix="t3" />
}

export const hasText = (value: unknown) =>
  typeof value === 'string' ? Boolean(value.trim()) : hasRichText(value)

/** Soft blue pill label, for values that come from the CMS (eyebrow, category, badge). */
export function Label({ children, tone = 'info', className = '' }: {
  children: React.ReactNode
  tone?: 'info' | 'light' | 'accent'
  className?: string
}) {
  return <span className={`t3-label t3-label--${tone} ${className}`}>{children}</span>
}

function Text({ value, className, heading = false }: { value: unknown; className: string; heading?: boolean }) {
  if (typeof value === 'string') {
    return heading ? <h2 className={`t3-h t3-h--section ${className}`}>{value}</h2> : <p className={className}>{value}</p>
  }
  return <RichText data={value} className={className} />
}

/**
 * A section's heading and description from the CMS. `split` puts the heading
 * left and the description and action right; `center` stacks them centred.
 */
export function SectionHead({ heading, description, action, align = 'split', dark = false }: {
  heading?: unknown
  description?: unknown
  action?: React.ReactNode
  align?: 'split' | 'center' | 'left'
  dark?: boolean
}) {
  if (!hasText(heading) && !hasText(description) && !action) return null
  return (
    <header data-t3-reveal className={`t3-head t3-head--${align} ${dark ? 't3-head--dark' : ''}`}>
      {hasText(heading) && <Text value={heading} className="t3-rich--section" heading />}
      {(hasText(description) || action) && (
        <div className="t3-head__aside">
          {hasText(description) && <Text value={description} className="t3-lead t3-rich--lead" />}
          {action}
        </div>
      )}
    </header>
  )
}

export type BtnVariant = 'primary' | 'cta' | 'outline' | 'soft'

/** The round arrow chip at the end of a CTA pill. */
function Chip({ icon }: { icon?: string | null }) {
  return (
    <span className="t3-btn__chip" aria-hidden="true">
      <Icon name={icon || 'ArrowUpRight'} size={16} />
    </span>
  )
}

/**
 * Pill link. `primary` is the navy pill, `cta` the accent pill with an arrow
 * chip, `outline` the bordered pill for dark sections, `soft` the blue tint.
 */
export function Btn({ href, children, variant = 'primary', size, icon, newTab, className = '' }: {
  href: string
  children: React.ReactNode
  variant?: BtnVariant
  size?: 'sm'
  icon?: string | null
  newTab?: boolean | null
  className?: string
}) {
  return (
    <a
      href={href}
      {...linkTarget(newTab)}
      className={`t3-btn t3-btn--${variant} ${size ? `t3-btn--${size}` : ''} ${className}`}
    >
      <span>{children}</span>
      {variant === 'cta' && <Chip icon={icon} />}
    </a>
  )
}

export function BtnButton({ children, variant = 'primary', size, icon, className = '', ...props }: {
  children: React.ReactNode
  variant?: BtnVariant
  size?: 'sm'
  icon?: string
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...props}
      className={`t3-btn t3-btn--${variant} ${size ? `t3-btn--${size}` : ''} ${className}`}
    >
      <span>{children}</span>
      {variant === 'cta' && <Chip icon={icon} />}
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

/** CMS buttons: the primary one is the accent pill, the rest navy (outlined on dark). */
export function Buttons({ buttons, dark = false, className = '' }: {
  buttons?: ButtonLink[] | null
  dark?: boolean
  className?: string
}) {
  const valid = (buttons || []).filter((b) => b.label?.trim() && b.url)
  if (!valid.length) return null
  return (
    <div className={`t3-buttons ${className}`}>
      {valid.map((btn, i) => (
        <Btn
          key={btn.id || i}
          href={btn.url || '#'}
          newTab={btn.openInNewTab}
          icon={btn.icon}
          variant={(btn.variant || 'primary') === 'primary' ? 'cta' : dark ? 'outline' : 'primary'}
        >
          {btn.label?.trim()}
        </Btn>
      ))}
    </div>
  )
}

/** Text link with a trailing arrow, in the info blue (or white on dark). */
export function ArrowLink({ href, children, dark = false, stretch = false }: {
  href: string
  children: React.ReactNode
  dark?: boolean
  stretch?: boolean
}) {
  return (
    <a href={href} className={`t3-arrow ${dark ? 't3-arrow--dark' : ''} ${stretch ? 't3-stretch' : ''}`}>
      {children}
      <Icon name="ArrowUpRight" size={16} />
    </a>
  )
}

export { Icon }
