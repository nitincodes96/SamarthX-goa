import React from 'react'
import { DepthCard } from '../motion/Parallax'
import { Buttons, CardArt, Icon, RichText, stepAt, tintAt } from '../ui'
import type { FlexBlock, FlexBlockOf } from '../types'

const isRich = (value: unknown): boolean => Boolean(value && typeof value === 'object' && 'root' in value)

/** A card title or description: rich text or plain. */
function Text({ value, as: Tag = 'p', className }: { value: unknown; as?: 'p' | 'h3'; className?: string }) {
  if (isRich(value)) return <RichText data={value} className={className} />
  return typeof value === 'string' && value.trim() ? <Tag className={className}>{value}</Tag> : null
}

const SIZES: Record<string, string> = { sm: 'sm', base: 'base', lg: 'lg', xl: 'lg', '2xl': 'xl' }

/** Rich text; on its own in a row it is a statement under the lamp. */
export function FlexRichText({ block, alone }: { block: FlexBlockOf<'flexRichText'>; alone: boolean }) {
  const size = alone ? 'statement' : SIZES[block.fontSize || 'base'] || 'base'
  return <RichText data={block.content} className={`t6-rich--${size}`} />
}

/** Figures as tinted cards: value, label and note. */
export function FlexStats({ block }: { block: FlexBlockOf<'flexStatsCards'> }) {
  const cards = block.cards || []
  return (
    <ul className={`t6-cards t6-cols--${Math.min(cards.length, 4)}`}>
      {cards.map((card, i) => (
        <li key={card.id || i}>
          <DepthCard y={stepAt(i) / 2} className={`t6-card t6-card--short ${tintAt(i)}`}>
            <p className={`t6-figure__value ${(card.value || '').length > 7 ? 't6-figure__value--long' : ''}`}>
              {card.value}
            </p>
            <p className="t6-card__title">{card.label}</p>
            {card.trendLabel && <p className="t6-card__text">{card.trendLabel}</p>}
          </DepthCard>
        </li>
      ))}
    </ul>
  )
}

/** Highlight cards as an open two-column list: icon, title and (when given) a line of text. */
export function FlexHighlights({ block }: { block: FlexBlockOf<'flexHighlightCards'> }) {
  const cards = (block.cards || []).filter((c) => c.title?.trim())
  if (!cards.length) return null
  return (
    <ul className="t6-list">
      {cards.map((card, i) => (
        <li key={card.id || i}>
          <Icon name={card.icon} size={28} />
          <div>
            <h3>{card.title?.trim()}</h3>
            {card.description && <p>{card.description}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}

type FeatureCard = NonNullable<FlexBlockOf<'flexFeatureCards'>['cards']>[number]

function Points({ points }: { points: FeatureCard['points'] }) {
  const items = (points || []).filter((p) => p.text?.trim())
  if (!items.length) return null
  return (
    <ul className="t6-points">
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
 * Feature cards on the tints. Cards with bullet points are longer reads, so they
 * sit in two columns that pass each other; the rest share one row.
 */
export function FlexFeatures({ block }: { block: FlexBlockOf<'flexFeatureCards'> }) {
  const cards = block.cards || []
  if (!cards.length) return null
  const long = cards.some((c) => c.points?.some((p) => p.text?.trim()))
  const columns = cards.length === 1 ? 1 : long ? 2 : Math.min(cards.length, 4)
  return (
    <ul className={`t6-cards t6-cols--${columns} ${long ? 't6-cards--long' : ''}`}>
      {cards.map((card, i) => (
        <li key={card.id || i}>
          <DepthCard
            y={cards.length === 1 ? 0 : long ? (i % 2 ? 46 : 8) : stepAt(i)}
            className={`t6-card ${long ? 't6-card--long' : ''} ${tintAt(long ? i + Math.floor(i / 4) : i)}`}
          >
            <Text value={card.title} as="h3" className="t6-card__title" />
            <Text value={card.description} className="t6-card__text" />
            <Points points={card.points} />
            <CardArt icon={card.icon} depth={long ? 40 : 26} />
          </DepthCard>
        </li>
      ))}
    </ul>
  )
}

/**
 * A dashboard mock's real content (badge, chips, summary, sync line) as small
 * cards. No fake dashboard.
 */
export function FlexDataChips({ block }: { block: FlexBlockOf<'flexDashboardMock'> }) {
  if (block.layoutVariant === 'syncStatusPanel') {
    return block.syncFooterText ? (
      <p className="t6-sync">
        <Icon name="RefreshCw" size={18} />
        {block.syncFooterText}
      </p>
    ) : null
  }

  const chips = [block.bottomChipPrimary, block.bottomChipSecondary].filter((c): c is string => Boolean(c?.trim()))
  return (
    <>
      {(block.topBadgeLabel || block.topBadgeValue) && (
        <div className="t6-note t6-note--solid">
          {block.topBadgeValue && <p className="t6-note__value">{block.topBadgeValue}</p>}
          {block.topBadgeLabel && <p>{block.topBadgeLabel}</p>}
        </div>
      )}
      {(chips.length > 0 || block.bottomSummary || block.syncFooterText) && (
        <div className="t6-note">
          {chips.length > 0 && (
            <p className="t6-meta">
              {chips.map((chip) => (
                <span key={chip} className="t6-tag">
                  {chip}
                </span>
              ))}
            </p>
          )}
          {block.bottomSummary && <p>{block.bottomSummary}</p>}
          {block.syncFooterText && (
            <p className="t6-sync">
              <Icon name="RefreshCw" size={16} />
              {block.syncFooterText}
            </p>
          )}
        </div>
      )}
    </>
  )
}

/** The sub-block types template 06 draws itself; rows holding others use the standard renderer. */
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
