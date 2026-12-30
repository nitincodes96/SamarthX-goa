import React from 'react'
import Reveal from '../motion/Reveal'
import ScrollVar from '../motion/ScrollVar'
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
  return <RichText data={block.content} className={`t9-rich--${size}`} />
}

/** Figures as a ruled row: value, label and note. */
export function FlexStats({ block }: { block: FlexBlockOf<'flexStatsCards'> }) {
  const cards = block.cards || []
  return (
    <Reveal as="ul" stagger className={`t9-figures t9-figures--plain t9-cols--${Math.min(cards.length, 4)}`}>
      {cards.map((card, i) => (
        <li key={card.id || i}>
          <p className={`t9-figure__value ${(card.value || '').length > 7 ? 't9-figure__value--long' : ''}`}>
            {card.value}
          </p>
          <p className="t9-figure__label">{card.label}</p>
          {card.trendLabel && <p className="t9-card__text">{card.trendLabel}</p>}
        </li>
      ))}
    </Reveal>
  )
}

/** Highlight cards as a ruled two-column list: icon, title and (when given) a line of text. */
export function FlexHighlights({ block }: { block: FlexBlockOf<'flexHighlightCards'> }) {
  const cards = (block.cards || []).filter((c) => c.title?.trim())
  if (!cards.length) return null
  return (
    <ScrollVar as="ul" each className="t9-list t9-rules" end="top 60%">
      {cards.map((card, i) => (
        <li key={card.id || i}>
          {card.icon && (
            <span className="t9-sq">
              <Icon name={card.icon} size={20} />
            </span>
          )}
          <div>
            <h3>{card.title?.trim()}</h3>
            {card.description && <p>{card.description}</p>}
          </div>
        </li>
      ))}
    </ScrollVar>
  )
}

type FeatureCard = NonNullable<FlexBlockOf<'flexFeatureCards'>['cards']>[number]

function Points({ points }: { points: FeatureCard['points'] }) {
  const items = (points || []).filter((p) => p.text?.trim())
  if (!items.length) return null
  return (
    <ul className="t9-points">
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
 * Feature cards, each with its icon in the stepped corner. Cards with bullet
 * points are longer reads, so they are wider and list the points under a rule.
 */
export function FlexFeatures({ block }: { block: FlexBlockOf<'flexFeatureCards'> }) {
  const cards = block.cards || []
  if (!cards.length) return null
  const detailed = cards.some((c) => c.points?.some((p) => p.text?.trim()))

  return (
    <div className="t9-features">
      <Reveal
        as="ul"
        stagger
        className={`t9-cards ${detailed ? `t9-cards--detailed ${cards.length % 3 ? '' : 't9-cards--thirds'}` : `t9-cols--${Math.min(cards.length, 4)}`}`}
      >
        {cards.map((card, i) => (
          <li key={card.id || i} className={`t9-card t9-cut ${card.icon ? '' : 't9-card--plain'}`}>
            {card.icon && (
              <span className="t9-sq">
                <Icon name={card.icon} size={20} />
              </span>
            )}
            <Text value={card.title} as="h3" className="t9-card__title" />
            <Text value={card.description} className="t9-card__text" />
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
      <p className="t9-sync">
        <Icon name="RefreshCw" size={18} />
        {block.syncFooterText}
      </p>
    ) : null
  }

  const chips = [block.bottomChipPrimary, block.bottomChipSecondary].filter((c): c is string => Boolean(c?.trim()))
  return (
    <>
      {(block.topBadgeLabel || block.topBadgeValue) && (
        <div className="t9-note t9-note--accent t9-cut">
          {block.topBadgeValue && <p className="t9-note__value">{block.topBadgeValue}</p>}
          {block.topBadgeLabel && <p>{block.topBadgeLabel}</p>}
        </div>
      )}
      {(chips.length > 0 || block.bottomSummary || block.syncFooterText) && (
        <div className="t9-note">
          {chips.length > 0 && (
            <p className="t9-meta">
              {chips.map((chip) => (
                <span key={chip} className="t9-tag">
                  {chip}
                </span>
              ))}
            </p>
          )}
          {block.bottomSummary && <p>{block.bottomSummary}</p>}
          {block.syncFooterText && (
            <p className="t9-sync">
              <Icon name="RefreshCw" size={16} />
              {block.syncFooterText}
            </p>
          )}
        </div>
      )}
    </>
  )
}

/** The sub-block types template 09 draws itself; rows holding others use the standard renderer. */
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
