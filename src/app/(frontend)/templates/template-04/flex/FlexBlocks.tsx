import React from 'react'
import { Buttons, Icon, Label, RichText } from '../ui'
import type { FlexBlock, FlexBlockOf } from '../types'

const isRich = (value: unknown): boolean => Boolean(value && typeof value === 'object' && 'root' in value)

function Text({ value, as: Tag = 'p', className }: { value: unknown; as?: 'p' | 'h3'; className?: string }) {
  if (isRich(value)) return <RichText data={value} className={className} />
  return typeof value === 'string' && value.trim() ? <Tag className={className}>{value}</Tag> : null
}

const SIZES: Record<string, string> = { sm: 'sm', base: 'base', lg: 'lg', xl: 'lg', '2xl': 'xl' }

/** Rich text; alone in a row it is a centred statement. */
export function FlexRichText({ block, alone }: { block: FlexBlockOf<'flexRichText'>; alone: boolean }) {
  if (alone) {
    return (
      <div data-t4-reveal className="t4-statement">
        <RichText data={block.content} className="t4-rich--statement" />
      </div>
    )
  }
  return (
    <div data-t4-reveal>
      <RichText data={block.content} className={`t4-rich--${SIZES[block.fontSize || 'base'] || 'base'}`} />
    </div>
  )
}

/** Figures as a ruled row: value, label, note. */
export function FlexStats({ block }: { block: FlexBlockOf<'flexStatsCards'> }) {
  const cards = (block.cards || []).filter((c) => c.value || c.label)
  if (!cards.length) return null
  return (
    <ul data-t4-reveal="stagger" className={`t4-figures t4-figures--aligned t4-figures--n${Math.min(cards.length, 4)}`}>
      {cards.map((card, i) => (
        <li key={card.id || i} className="t4-figure">
          <p className={`t4-figure__value ${(card.value || '').length > 9 ? 't4-figure__value--long' : ''}`}>{card.value}</p>
          <h3 className="t4-figure__label">{card.label}</h3>
          {card.trendLabel && <p className="t4-figure__note">{card.trendLabel}</p>}
        </li>
      ))}
    </ul>
  )
}

/** Highlight cards as ruled rows with the icon at their start. */
export function FlexHighlights({ block }: { block: FlexBlockOf<'flexHighlightCards'> }) {
  const cards = (block.cards || []).filter((c) => c.title?.trim())
  if (!cards.length) return null
  return (
    <ul data-t4-reveal="stagger" className="t4-rows">
      {cards.map((card, i) => (
        <li key={card.id || i} className="t4-row">
          <span className="t4-dot">
            <Icon name={card.icon} size={22} />
          </span>
          <h3 className="t4-row__title">{card.title?.trim()}</h3>
          {card.description && <p className="t4-row__text">{card.description}</p>}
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
    <ul className="t4-points">
      {items.map((p, i) => (
        <li key={p.id || i}>
          <Icon name="Check" size={16} />
          {p.text}
        </li>
      ))}
    </ul>
  )
}

const perRow = (count: number) => (count % 3 === 0 ? 3 : Math.min(count, 2))

/**
 * Cards with points as surface cards, up to three to a row so that no row is
 * left part empty: icon, title and text, then the points.
 */
function Modules({ cards }: { cards: FeatureCard[] }) {
  return (
    <ul data-t4-reveal="stagger" className={`t4-modules t4-modules--n${perRow(cards.length)}`}>
      {cards.map((card, i) => (
        <li key={card.id || i} className="t4-module">
          <span className="t4-dot t4-dot--lg">
            <Icon name={card.icon || 'ListChecks'} size={26} />
          </span>
          <div className="t4-module__body">
            <Text value={card.title} as="h3" className="t4-module__title" />
            <Text value={card.description} className="t4-module__text" />
            <Points points={card.points} />
          </div>
        </li>
      ))}
    </ul>
  )
}

/** Cards without points as bordered cards in a grid. */
function Features({ cards }: { cards: FeatureCard[] }) {
  return (
    <ul data-t4-reveal="stagger" className={`t4-cards t4-cards--n${cards.length === 4 ? 4 : Math.min(cards.length, 3)}`}>
      {cards.map((card, i) => (
        <li key={card.id || i} className="t4-card">
          <span className="t4-dot">
            <Icon name={card.icon} size={22} />
          </span>
          <Text value={card.title} as="h3" className="t4-card__title" />
          <Text value={card.description} className="t4-card__text" />
        </li>
      ))}
    </ul>
  )
}

export function FlexFeatures({ block }: { block: FlexBlockOf<'flexFeatureCards'> }) {
  const cards = block.cards || []
  if (!cards.length) return null
  return cards.some((c) => c.points?.some((p) => p.text?.trim())) ? <Modules cards={cards} /> : <Features cards={cards} />
}

/** A dashboard mock's real content: the badge as a figure card, chips as labels, summary and sync line as text. */
export function FlexDataChips({ block, dark }: { block: FlexBlockOf<'flexDashboardMock'>; dark: boolean }) {
  if (block.layoutVariant === 'syncStatusPanel') {
    return block.syncFooterText ? (
      <p className="t4-status">
        <Icon name="RefreshCw" size={16} />
        {block.syncFooterText}
      </p>
    ) : null
  }

  const chips = [block.bottomChipPrimary, block.bottomChipSecondary].filter((c): c is string => Boolean(c?.trim()))
  return (
    <div data-t4-reveal className="t4-datacard">
      {(block.topBadgeLabel || block.topBadgeValue) && (
        <div className="t4-datacard__badge">
          {block.topBadgeValue && <p className="t4-datacard__value">{block.topBadgeValue}</p>}
          {block.topBadgeLabel && <p className="t4-datacard__label">{block.topBadgeLabel}</p>}
        </div>
      )}
      {chips.length > 0 && (
        <p className="t4-meta">
          {chips.map((chip) => (
            <Label key={chip} tone={dark ? 'light' : 'info'}>
              {chip}
            </Label>
          ))}
        </p>
      )}
      {block.bottomSummary && <p className="t4-datacard__text">{block.bottomSummary}</p>}
      {block.syncFooterText && (
        <p className="t4-status">
          <Icon name="RefreshCw" size={14} />
          {block.syncFooterText}
        </p>
      )}
    </div>
  )
}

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
      return <FlexHighlights block={block} />
    case 'flexButtons':
      return <Buttons buttons={block.buttons} dark={options.dark} />
    case 'flexDashboardMock':
      return <FlexDataChips block={block} dark={options.dark} />
    default:
      return null
  }
}
