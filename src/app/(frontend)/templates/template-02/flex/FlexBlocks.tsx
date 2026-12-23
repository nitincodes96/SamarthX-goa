import React from 'react'
import Reveal from '../motion/Reveal'
import StackCard from '../motion/StackCard'
import { Buttons, Icon, RichText } from '../ui'
import type { FlexBlock, FlexBlockOf } from '../types'

const isRich = (value: unknown): boolean => Boolean(value && typeof value === 'object' && 'root' in value)

/** A card title or description: rich text or plain. */
function Text({ value, as: Tag = 'p', className }: { value: unknown; as?: 'p' | 'h3'; className?: string }) {
  if (isRich(value)) return <RichText data={value} className={className} />
  return typeof value === 'string' && value.trim() ? <Tag className={className}>{value}</Tag> : null
}

const SIZES: Record<string, string> = { sm: 'sm', base: 'base', lg: 'lg', xl: 'lg', '2xl': 'xl' }

/** Rich text; on its own in a row it is a centred quote-style statement. */
export function FlexRichText({ block, alone }: { block: FlexBlockOf<'flexRichText'>; alone: boolean }) {
  const size = SIZES[block.fontSize || 'base'] || 'base'
  if (alone) {
    return (
      <Reveal className="t2-quote">
        <span className="t2-quote__mark t2-circle t2-circle--accent" aria-hidden="true">
          <Icon name="Quote" size={24} />
        </span>
        <RichText data={block.content} className="t2-rich--statement" />
        <span className="t2-quote__rule" aria-hidden="true" />
      </Reveal>
    )
  }
  return (
    <Reveal>
      <RichText data={block.content} className={`t2-rich--${size}`} />
    </Reveal>
  )
}

/** Figures in a tinted band: value, label and note, centred and divided. */
export function FlexStats({ block }: { block: FlexBlockOf<'flexStatsCards'> }) {
  const cards = block.cards || []
  return (
    <Reveal as="ul" stagger className="t2-history">
      {cards.map((card, i) => (
        <li key={card.id || i} className="t2-history__item">
          <p className={`t2-history__value ${(card.value || '').length > 9 ? 't2-history__value--long' : ''}`}>
            {card.value}
          </p>
          <p className="t2-history__label">{card.label}</p>
          {card.trendLabel && <p className="t2-history__note">{card.trendLabel}</p>}
        </li>
      ))}
    </Reveal>
  )
}

/** Highlight cards as white chips: icon circle, title and (when given) a line of text. */
export function FlexHighlights({ block, dark }: { block: FlexBlockOf<'flexHighlightCards'>; dark: boolean }) {
  const cards = (block.cards || []).filter((c) => c.title?.trim())
  if (!cards.length) return null
  return (
    <Reveal as="ul" stagger className={`t2-tiles ${dark ? 't2-tiles--dark' : ''}`}>
      {cards.map((card, i) => (
        <li key={card.id || i} className="t2-tile">
          <span className={`t2-circle t2-circle--sm ${i % 2 ? 't2-circle--accent' : ''}`}>
            <Icon name={card.icon} size={20} />
          </span>
          <div>
            <h3 className="t2-tile__title">{card.title?.trim()}</h3>
            {card.description && <p className="t2-tile__text">{card.description}</p>}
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
    <ul className="t2-points">
      {items.map((p, i) => (
        <li key={p.id || i}>
          <span className="t2-points__check" aria-hidden="true">
            <Icon name="Check" size={12} />
          </span>
          {p.text}
        </li>
      ))}
    </ul>
  )
}

/** One card with bullet points: an open checklist on a tinted card. */
function Checklist({ card }: { card: FeatureCard }) {
  return (
    <Reveal className="t2-checklist">
      <span className="t2-circle">
        <Icon name={card.icon || 'ListChecks'} size={26} />
      </span>
      <Text value={card.title} as="h3" className="t2-checklist__title" />
      <Text value={card.description} className="t2-checklist__text" />
      <Points points={card.points} />
    </Reveal>
  )
}

/**
 * Cards with bullet points as a sticky stack: each pins below the header and
 * the next slides over it. Serial pill and title, a large icon, then the text.
 */
function Modules({ cards }: { cards: FeatureCard[] }) {
  return (
    <ol className="t2-stack">
      {cards.map((card, i) => (
        <li key={card.id || i}>
          <StackCard last={i === cards.length - 1}>
            <article className="t2-stack__card">
              <div className="t2-stack__head">
                <span className="t2-serial">{String(i + 1).padStart(3, '0')}</span>
                <Text value={card.title} as="h3" className="t2-stack__title" />
              </div>
              <span className={`t2-circle t2-circle--xl ${i % 2 ? 't2-circle--accent' : ''}`} aria-hidden="true">
                <Icon name={card.icon} size={48} />
              </span>
              <div className="t2-stack__body">
                <Text value={card.description} className="t2-stack__text" />
                <Points points={card.points} />
              </div>
            </article>
          </StackCard>
        </li>
      ))}
    </ol>
  )
}

/** Cards without points as service cards. */
function Features({ cards }: { cards: FeatureCard[] }) {
  return (
    <Reveal as="ul" stagger className={`t2-services t2-cols--${Math.min(cards.length, 4)}`}>
      {cards.map((card, i) => (
        <li key={card.id || i} className="t2-service">
          <span className={`t2-circle ${i % 2 ? 't2-circle--accent' : ''}`}>
            <Icon name={card.icon} size={28} />
          </span>
          <Text value={card.title} as="h3" className="t2-service__name" />
          <Text value={card.description} className="t2-service__text" />
        </li>
      ))}
    </Reveal>
  )
}

export function FlexFeatures({ block }: { block: FlexBlockOf<'flexFeatureCards'> }) {
  const cards = block.cards || []
  if (!cards.length) return null
  const withPoints = cards.some((c) => c.points?.some((p) => p.text?.trim()))
  if (cards.length === 1 && withPoints) return <Checklist card={cards[0]} />
  if (withPoints) return <Modules cards={cards} />
  return <Features cards={cards} />
}

/**
 * A dashboard mock's real content (badge, chips, summary, sync line): the
 * badge as a round achievement badge, the rest as a small card. No fake dashboard.
 */
export function FlexDataChips({ block }: { block: FlexBlockOf<'flexDashboardMock'> }) {
  if (block.layoutVariant === 'syncStatusPanel') {
    return block.syncFooterText ? (
      <p className="t2-status">
        <Icon name="RefreshCw" size={16} />
        {block.syncFooterText}
      </p>
    ) : null
  }

  const chips = [block.bottomChipPrimary, block.bottomChipSecondary].filter((c): c is string => Boolean(c?.trim()))
  return (
    <>
      {(block.topBadgeLabel || block.topBadgeValue) && (
        <div className="t2-badge">
          {block.topBadgeValue && <p className="t2-badge__value">{block.topBadgeValue}</p>}
          {block.topBadgeLabel && <p className="t2-badge__label">{block.topBadgeLabel}</p>}
        </div>
      )}
      {(chips.length > 0 || block.bottomSummary || block.syncFooterText) && (
        <div className="t2-chipcard">
          {chips.length > 0 && (
            <p className="t2-chipcard__tags">
              {chips.map((chip) => (
                <span key={chip} className="t2-chip-label">
                  {chip}
                </span>
              ))}
            </p>
          )}
          {block.bottomSummary && <p className="t2-chipcard__text">{block.bottomSummary}</p>}
          {block.syncFooterText && (
            <p className="t2-chipcard__sync">
              <Icon name="RefreshCw" size={14} />
              {block.syncFooterText}
            </p>
          )}
        </div>
      )}
    </>
  )
}

export function FlexButtons({ block, light }: { block: FlexBlockOf<'flexButtons'>; light: boolean }) {
  return <Buttons buttons={block.buttons} light={light} />
}

/** The sub-block types template 02 draws itself; rows holding others use the standard renderer. */
export const FLEX_TYPES = new Set<FlexBlock['blockType']>([
  'flexRichText',
  'flexStatsCards',
  'flexFeatureCards',
  'flexHighlightCards',
  'flexButtons',
  'flexDashboardMock',
])

export function renderFlexBlock(block: FlexBlock, options: { alone: boolean; dark: boolean }): React.ReactNode {
  switch (block.blockType) {
    case 'flexRichText':
      return <FlexRichText block={block} alone={options.alone} />
    case 'flexStatsCards':
      return <FlexStats block={block} />
    case 'flexFeatureCards':
      return <FlexFeatures block={block} />
    case 'flexHighlightCards':
      return <FlexHighlights block={block} dark={options.dark} />
    case 'flexButtons':
      return <FlexButtons block={block} light={options.dark} />
    case 'flexDashboardMock':
      return <FlexDataChips block={block} />
    default:
      return null
  }
}

/** True when a row's blocks are cards with points, drawn as a sticky stack (which needs room to scroll). */
export const isStackRow = (blocks: FlexBlock[]) =>
  blocks.length === 1 &&
  blocks[0].blockType === 'flexFeatureCards' &&
  (blocks[0].cards || []).length > 1 &&
  (blocks[0].cards || []).some((c) => c.points?.some((p) => p.text?.trim()))
