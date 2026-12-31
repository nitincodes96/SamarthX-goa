import React from 'react'
import Reveal from '../motion/Reveal'
import Capsules from '../sections/Capsules'
import { Buttons, Icon, RichText } from '../ui'
import type { FlexBlock, FlexBlockOf } from '../types'

const isRich = (value: unknown): boolean => Boolean(value && typeof value === 'object' && 'root' in value)

/** A card title or description: rich text or plain. */
function Text({ value, as: Tag = 'p', className }: { value: unknown; as?: 'p' | 'h3'; className?: string }) {
  if (isRich(value)) return <RichText data={value} className={className} />
  return typeof value === 'string' && value.trim() ? <Tag className={className}>{value}</Tag> : null
}

const SIZES: Record<string, string> = { sm: 'sm', base: 'base', lg: 'lg', xl: 'lg', '2xl': 'xl' }

/** Rich text; on its own in a row it is a statement set large. */
export function FlexRichText({ block, alone }: { block: FlexBlockOf<'flexRichText'>; alone: boolean }) {
  const size = alone ? 'statement' : SIZES[block.fontSize || 'base'] || 'base'
  return <RichText data={block.content} className={`t10-rich--${size}`} />
}

/** Figures in capsules. */
export function FlexStats({ block }: { block: FlexBlockOf<'flexStatsCards'> }) {
  return (
    <Capsules
      items={(block.cards || []).map((card, i) => ({
        key: card.id || String(i),
        value: card.value,
        long: (card.value || '').length > 7,
        label: card.label,
        note: card.trendLabel,
      }))}
    />
  )
}

/** Highlight cards as small white cards: icon, title and (when given) a line of text. */
export function FlexHighlights({ block }: { block: FlexBlockOf<'flexHighlightCards'> }) {
  const cards = (block.cards || []).filter((c) => c.title?.trim())
  if (!cards.length) return null
  return (
    <Reveal as="ul" stagger className="t10-list">
      {cards.map((card, i) => (
        <li key={card.id || i}>
          {card.icon && (
            <span className="t10-dot t10-dot--lg">
              <Icon name={card.icon} size={20} />
            </span>
          )}
          <div>
            <h3>{card.title?.trim()}</h3>
            {card.description && <p>{card.description}</p>}
          </div>
        </li>
      ))}
    </Reveal>
  )
}

type FeatureCard = NonNullable<FlexBlockOf<'flexFeatureCards'>['cards']>[number]

function Points({ points }: { points: FeatureCard['points'] }) {
  const items = (points || []).filter((p) => p.text?.trim())
  if (!items.length) return null
  return (
    <ul className="t10-points">
      {items.map((p, i) => (
        <li key={p.id || i}>
          <Icon name="Check" size={18} />
          {p.text}
        </li>
      ))}
    </ul>
  )
}

/**
 * Feature cards, each under its icon. Cards with bullet
 * points are longer reads, so they are wider and list the points under a rule.
 */
export function FlexFeatures({ block }: { block: FlexBlockOf<'flexFeatureCards'> }) {
  const cards = block.cards || []
  if (!cards.length) return null
  const detailed = cards.some((c) => c.points?.some((p) => p.text?.trim()))

  return (
    <div className="t10-features">
      <Reveal
        as="ul"
        stagger
        className={`t10-cards ${detailed ? `t10-cards--detailed ${cards.length % 3 ? '' : 't10-cards--thirds'}` : `t10-cols--${Math.min(cards.length, 4)}`}`}
      >
        {cards.map((card, i) => (
          <li key={card.id || i} className={`t10-card ${card.icon ? '' : 't10-card--plain'}`}>
            {card.icon && (
              <span className="t10-dot t10-dot--lg">
                <Icon name={card.icon} size={20} />
              </span>
            )}
            <Text value={card.title} as="h3" className="t10-card__title" />
            <Text value={card.description} className="t10-card__text" />
            <Points points={card.points} />
          </li>
        ))}
      </Reveal>
    </div>
  )
}

/**
 * A dashboard mock's real content (badge, chips, summary, sync line) as small
 * cards. No fake dashboard.
 */
export function FlexDataChips({ block }: { block: FlexBlockOf<'flexDashboardMock'> }) {
  if (block.layoutVariant === 'syncStatusPanel') {
    return block.syncFooterText ? (
      <p className="t10-sync">
        <Icon name="RefreshCw" size={18} />
        {block.syncFooterText}
      </p>
    ) : null
  }

  const chips = [block.bottomChipPrimary, block.bottomChipSecondary].filter((c): c is string => Boolean(c?.trim()))
  return (
    <>
      {(block.topBadgeLabel || block.topBadgeValue) && (
        <div className="t10-note t10-note--accent">
          {block.topBadgeValue && <p className="t10-note__value">{block.topBadgeValue}</p>}
          {block.topBadgeLabel && <p>{block.topBadgeLabel}</p>}
        </div>
      )}
      {(chips.length > 0 || block.bottomSummary || block.syncFooterText) && (
        <div className="t10-note">
          {chips.length > 0 && (
            <p className="t10-meta">
              {chips.map((chip) => (
                <span key={chip} className="t10-tag">
                  {chip}
                </span>
              ))}
            </p>
          )}
          {block.bottomSummary && <p>{block.bottomSummary}</p>}
          {block.syncFooterText && (
            <p className="t10-sync">
              <Icon name="RefreshCw" size={16} />
              {block.syncFooterText}
            </p>
          )}
        </div>
      )}
    </>
  )
}

/** The sub-block types template 10 draws itself; rows holding others use the standard renderer. */
export const FLEX_TYPES = new Set<FlexBlock['blockType']>([
  'flexRichText',
  'flexStatsCards',
  'flexFeatureCards',
  'flexHighlightCards',
  'flexButtons',
  'flexDashboardMock',
])

export function renderFlexBlock(block: FlexBlock, options: { alone: boolean }): React.ReactNode {
  switch (block.blockType) {
    case 'flexRichText':
      return <FlexRichText block={block} alone={options.alone} />
    case 'flexStatsCards':
      return <FlexStats block={block} />
    case 'flexFeatureCards':
      return <FlexFeatures block={block} />
    case 'flexHighlightCards':
      return <FlexHighlights block={block} />
    case 'flexButtons':
      return <Buttons buttons={block.buttons} />
    case 'flexDashboardMock':
      return <FlexDataChips block={block} />
    default:
      return null
  }
}
