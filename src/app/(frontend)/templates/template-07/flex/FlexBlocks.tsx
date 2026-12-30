import React from 'react'
import Climb from '../motion/Climb'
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

/** Rich text; on its own in a row it is a statement whose first lines fill in as they scroll up. */
export function FlexRichText({ block, alone }: { block: FlexBlockOf<'flexRichText'>; alone: boolean }) {
  const size = alone ? 'statement' : SIZES[block.fontSize || 'base'] || 'base'
  const text = <RichText data={block.content} className={`t7-rich--${size}`} />
  return alone ? <ScrollVar start="top 85%" end="center 45%">{text}</ScrollVar> : text
}

/** Figures as a ruled row: value, label and note. */
export function FlexStats({ block }: { block: FlexBlockOf<'flexStatsCards'> }) {
  const cards = block.cards || []
  return (
    <Climb className={`t7-figures t7-figures--plain t7-cols--${Math.min(cards.length, 4)}`} step={28}>
      {cards.map((card, i) => (
        <li key={card.id || i}>
          <p className={`t7-figure__value ${(card.value || '').length > 7 ? 't7-figure__value--long' : ''}`}>
            {card.value}
          </p>
          <p className="t7-card__title">{card.label}</p>
          {card.trendLabel && <p className="t7-card__text">{card.trendLabel}</p>}
        </li>
      ))}
    </Climb>
  )
}

/** Highlight cards as an open two-column list: icon, title and (when given) a line of text. */
export function FlexHighlights({ block }: { block: FlexBlockOf<'flexHighlightCards'> }) {
  const cards = (block.cards || []).filter((c) => c.title?.trim())
  if (!cards.length) return null
  return (
    <ScrollVar as="ul" each className="t7-list t7-rules" end="top 60%">
      {cards.map((card, i) => (
        <li key={card.id || i}>
          <Icon name={card.icon} size={28} />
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
    <ul className="t7-points">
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
 * Feature cards. Cards with bullet points are longer reads, so each becomes a
 * full-width ruled row whose rule draws itself; the rest share one row of cards.
 */
export function FlexFeatures({ block }: { block: FlexBlockOf<'flexFeatureCards'> }) {
  const cards = block.cards || []
  if (!cards.length) return null

  if (cards.some((c) => c.points?.some((p) => p.text?.trim()))) {
    return (
      <div className="t7-modules">
        <ScrollVar as="ul" each className="t7-rules" end="top 45%">
          {cards.map((card, i) => (
            <li key={card.id || i} className={`t7-module ${card.icon ? '' : 't7-module--plain'}`}>
              <Icon name={card.icon} size={40} />
              <div className="t7-module__text">
                <Text value={card.title} as="h3" className="t7-card__title" />
                <Text value={card.description} className="t7-card__text" />
              </div>
              <Points points={card.points} />
            </li>
          ))}
        </ScrollVar>
      </div>
    )
  }

  return (
    <Climb className={`t7-cards t7-cols--${Math.min(cards.length, 4)}`}>
      {cards.map((card, i) => (
        <li key={card.id || i}>
          <div className="t7-card">
            <Icon name={card.icon} size={36} />
            <Text value={card.title} as="h3" className="t7-card__title" />
            <Text value={card.description} className="t7-card__text" />
          </div>
        </li>
      ))}
    </Climb>
  )
}

/**
 * A dashboard mock's real content (badge, chips, summary, sync line) as small
 * cards. No fake dashboard.
 */
export function FlexDataChips({ block }: { block: FlexBlockOf<'flexDashboardMock'> }) {
  if (block.layoutVariant === 'syncStatusPanel') {
    return block.syncFooterText ? (
      <p className="t7-sync">
        <Icon name="RefreshCw" size={18} />
        {block.syncFooterText}
      </p>
    ) : null
  }

  const chips = [block.bottomChipPrimary, block.bottomChipSecondary].filter((c): c is string => Boolean(c?.trim()))
  return (
    <>
      {(block.topBadgeLabel || block.topBadgeValue) && (
        <div className="t7-note t7-note--solid">
          {block.topBadgeValue && <p className="t7-note__value">{block.topBadgeValue}</p>}
          {block.topBadgeLabel && <p>{block.topBadgeLabel}</p>}
        </div>
      )}
      {(chips.length > 0 || block.bottomSummary || block.syncFooterText) && (
        <div className="t7-note">
          {chips.length > 0 && (
            <p className="t7-meta">
              {chips.map((chip) => (
                <span key={chip} className="t7-tag">
                  {chip}
                </span>
              ))}
            </p>
          )}
          {block.bottomSummary && <p>{block.bottomSummary}</p>}
          {block.syncFooterText && (
            <p className="t7-sync">
              <Icon name="RefreshCw" size={16} />
              {block.syncFooterText}
            </p>
          )}
        </div>
      )}
    </>
  )
}

/** The sub-block types template 07 draws itself; rows holding others use the standard renderer. */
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
