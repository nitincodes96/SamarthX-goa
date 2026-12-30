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
  return <RichText data={block.content} className={`t8-rich--${size}`} />
}

/** Figures as a ruled row: value, label and note. */
export function FlexStats({ block }: { block: FlexBlockOf<'flexStatsCards'> }) {
  const cards = block.cards || []
  return (
    <Reveal as="ul" stagger className={`t8-figures t8-figures--plain t8-cols--${Math.min(cards.length, 4)}`}>
      {cards.map((card, i) => (
        <li key={card.id || i}>
          <p className={`t8-figure__value ${(card.value || '').length > 7 ? 't8-figure__value--long' : ''}`}>
            {card.value}
          </p>
          <p className="t8-figure__label">{card.label}</p>
          {card.trendLabel && <p className="t8-card__text">{card.trendLabel}</p>}
        </li>
      ))}
    </Reveal>
  )
}

/** Highlight cards as an open two-column list: icon, title and (when given) a line of text. */
export function FlexHighlights({ block }: { block: FlexBlockOf<'flexHighlightCards'> }) {
  const cards = (block.cards || []).filter((c) => c.title?.trim())
  if (!cards.length) return null
  return (
    <ScrollVar as="ul" each className="t8-list t8-rules" end="top 60%">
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
    <ul className="t8-points">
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
 * half-width ruled entry whose rule draws itself; the rest share one row of cards.
 */
export function FlexFeatures({ block }: { block: FlexBlockOf<'flexFeatureCards'> }) {
  const cards = block.cards || []
  if (!cards.length) return null

  if (cards.some((c) => c.points?.some((p) => p.text?.trim()))) {
    return (
      <div className="t8-modules">
        <ScrollVar as="ul" each className="t8-modules__list t8-rules" end="top 55%">
          {cards.map((card, i) => (
            <li key={card.id || i} className={`t8-module ${card.icon ? '' : 't8-module--plain'}`}>
              <Icon name={card.icon} size={32} />
              <div className="t8-module__text">
                <Text value={card.title} as="h3" className="t8-card__title" />
                <Text value={card.description} className="t8-card__text" />
              </div>
              <Points points={card.points} />
            </li>
          ))}
        </ScrollVar>
      </div>
    )
  }

  return (
    <Reveal as="ul" stagger className={`t8-cards t8-cols--${Math.min(cards.length, 4)}`}>
      {cards.map((card, i) => (
        <li key={card.id || i} className="t8-card">
          <Icon name={card.icon} size={36} />
          <Text value={card.title} as="h3" className="t8-card__title" />
          <Text value={card.description} className="t8-card__text" />
        </li>
      ))}
    </Reveal>
  )
}

/**
 * A dashboard mock's real content (badge, chips, summary, sync line) as small
 * cards. No fake dashboard.
 */
export function FlexDataChips({ block }: { block: FlexBlockOf<'flexDashboardMock'> }) {
  if (block.layoutVariant === 'syncStatusPanel') {
    return block.syncFooterText ? (
      <p className="t8-sync">
        <Icon name="RefreshCw" size={18} />
        {block.syncFooterText}
      </p>
    ) : null
  }

  const chips = [block.bottomChipPrimary, block.bottomChipSecondary].filter((c): c is string => Boolean(c?.trim()))
  return (
    <>
      {(block.topBadgeLabel || block.topBadgeValue) && (
        <div className="t8-note t8-note--solid">
          {block.topBadgeValue && <p className="t8-note__value">{block.topBadgeValue}</p>}
          {block.topBadgeLabel && <p>{block.topBadgeLabel}</p>}
        </div>
      )}
      {(chips.length > 0 || block.bottomSummary || block.syncFooterText) && (
        <div className="t8-note">
          {chips.length > 0 && (
            <p className="t8-meta">
              {chips.map((chip) => (
                <span key={chip} className="t8-tag">
                  {chip}
                </span>
              ))}
            </p>
          )}
          {block.bottomSummary && <p>{block.bottomSummary}</p>}
          {block.syncFooterText && (
            <p className="t8-sync">
              <Icon name="RefreshCw" size={16} />
              {block.syncFooterText}
            </p>
          )}
        </div>
      )}
    </>
  )
}

/** The sub-block types template 08 draws itself; rows holding others use the standard renderer. */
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
