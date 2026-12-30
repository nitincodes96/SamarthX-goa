import React from 'react'
import Icon from './icons'
import RichText from './RichText'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
import DashboardArt from './DashboardArt'
import { cellColumns, isDarkColor, linkTarget } from './shared'

const isLexical = (v: any) => Boolean(v?.root)

interface CellProps {
  icon?: string | null
  dark?: boolean
  align?: string | null
  /** Editors can ask for a hover effect per card. */
  animation?: string | null
  children: React.ReactNode
}

function Cell({ icon, dark, align, animation, children }: CellProps) {
  return (
    <li
      className={[
        'ed-cell',
        dark && 'ed-cell--dark',
        align && align !== 'left' && `ed-cell--${align}`,
        animation === 'hoverLift' && 'ed-cell--hover',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <Icon name={icon} size={30} />
      <div>{children}</div>
    </li>
  )
}

const Cells = ({ cols, count, children }: { cols: number; count: number; children: React.ReactNode }) => (
  <Reveal>
    <ul className="ed-cells" style={cellColumns(cols, count)}>
      {children}
    </ul>
  </Reveal>
)

const colsOf = (columns: unknown, fallback: number) =>
  Math.min(4, Math.max(1, Number(columns) || fallback))

function StatsCards({ columns, cards }: any) {
  if (!cards?.length) return null
  return (
    <Cells cols={colsOf(columns, 4)} count={cards.length}>
      {cards.map((card: any, i: number) => (
        <Cell key={card.id || i} icon={card.icon} animation={card.animation}>
          <p className={`ed-cell__value ${card.value?.length > 9 ? 'ed-cell__value--long' : ''}`}>{card.value}</p>
          <p className="ed-cell__title">{card.label}</p>
          {(card.trend || card.trendLabel) && (
            <p className="ed-cell__text">
              {card.trend && <strong>{card.trend}</strong>} {card.trendLabel}
            </p>
          )}
        </Cell>
      ))}
    </Cells>
  )
}

function FeatureCards({ columns, cardStyle, cards }: any) {
  if (!cards?.length) return null
  // One card on its own reads better as open text than as a lone box.
  if (cards.length === 1) {
    return (
      <Reveal>
        <article className="ed-open">
          <Icon name={cards[0].icon} size={40} />
          <ModuleBody card={cards[0]} />
        </article>
      </Reveal>
    )
  }
  return (
    <Cells cols={colsOf(columns, 3)} count={cards.length}>
      {cards.map((card: any, i: number) => (
        <Cell
          key={card.id || i}
          icon={card.icon}
          dark={cardStyle === 'darkGlass'}
          animation={card.animation}
        >
          <ModuleBody card={card} />
        </Cell>
      ))}
    </Cells>
  )
}

function ModuleBody({ card }: any) {
  return (
    <>
      {card.subtitle && <p className="ed-module__subtitle">{card.subtitle}</p>}
      {isLexical(card.title) ? (
        <RichText data={card.title} className="ed-module__title" />
      ) : (
        card.title && <h3 className="ed-module__title">{card.title}</h3>
      )}
      {isLexical(card.description) ? (
        <RichText data={card.description} className="ed-cell__text" />
      ) : (
        card.description && <p className="ed-cell__text">{card.description}</p>
      )}
      {card.points?.length > 0 && (
        <ul className="ed-points">
          {card.points.map((point: any, j: number) =>
            point.text ? <li key={point.id || j}>{point.text}</li> : null,
          )}
        </ul>
      )}
    </>
  )
}

function HighlightCards({ columns, theme, cards, iconAlignment }: any) {
  if (!cards?.length) return null
  return (
    <Cells cols={Math.min(3, Number(columns) || 2)} count={cards.length}>
      {cards.map((card: any, i: number) => (
        <Cell
          key={card.id || i}
          icon={card.icon}
          dark={theme === 'dark'}
          align={iconAlignment}
          animation={card.animation}
        >
          <h3 className="ed-cell__title">{card.title}</h3>
          {card.description && <p className="ed-cell__text">{card.description}</p>}
        </Cell>
      ))}
    </Cells>
  )
}

function Buttons({ alignment, buttons }: any) {
  return (
    <div className={`ed-buttons ed-buttons--${alignment || 'left'}`}>
      {buttons?.map((btn: any, i: number) =>
        btn.url && btn.label ? (
          <a
            key={btn.id || i}
            href={btn.url}
            {...linkTarget(btn.openInNewTab)}
            className={`ed-btn ${['outline', 'ghost'].includes(btn.variant) ? 'ed-btn--outline' : ''}`}
          >
            {btn.label}
            <Icon name={btn.icon} size={18} />
          </a>
        ) : null,
      )}
    </div>
  )
}

const TEXT_SIZES: Record<string, string> = {
  sm: 'sm',
  base: 'base',
  lg: 'lg',
  xl: 'lg',
  '2xl': 'xl',
}

interface RenderOptions {
  hero: boolean
  /** The only block in a single-column row. */
  alone: boolean
}

const renderers: Record<string, (block: any, options: RenderOptions) => React.ReactNode> = {
  flexRichText: (block, { hero, alone }) => (
    <Reveal from={hero ? 'fade' : 'bottom'}>
      <RichText
        data={block.content}
        demoteHeadings={!hero}
        className={`ed-rich--${TEXT_SIZES[block.fontSize] || 'base'} ${hero ? 'ed-rich--hero' : ''} ${alone ? 'ed-rich--split' : ''}`}
      />
    </Reveal>
  ),
  flexButtons: (block) => <Buttons {...block} />,
  flexStatsCards: (block) => <StatsCards {...block} />,
  flexFeatureCards: (block) => <FeatureCards {...block} />,
  flexHighlightCards: (block) => <HighlightCards {...block} />,
  flexDashboardMock: (block) => <DashboardArt {...block} />,
}

/** Rows holding media embeds, carousels and the like stay with the original component. */
export const supportsFlexRow = (block: any) =>
  Boolean(block.columns?.length) &&
  block.columns.every((col: any) => (col.blocks || []).every((b: any) => b.blockType in renderers))

/** A two-column row that opens with an h1 can act as the page hero. */
export const isFlexHero = (block: any) =>
  block?.blockType === 'flexibleRow' &&
  supportsFlexRow(block) &&
  block.columns.length > 1 &&
  block.columns[0].blocks?.[0]?.content?.root?.children?.[0]?.tag === 'h1'

/** Column widths become grid fractions; `auto` columns share what is left. */
function columnTemplate(columns: any[]): string | undefined {
  const widths = columns.map((c) => Number(c.width) || 0)
  const used = widths.reduce((a, b) => a + b, 0)
  const autos = widths.filter((w) => !w).length
  if (columns.length < 2 || used > 101 || (autos && used >= 100)) return undefined
  const share = autos ? (100 - used) / autos : 0
  return widths.map((w) => `minmax(0, ${w || share}fr)`).join(' ')
}

export default function FlexRow(block: any) {
  const { columns, hero = false, sectionBgColor } = block
  const dark = isDarkColor(sectionBgColor)

  return (
    <section
      className={`ed-flex ${hero ? 'ed-flex--hero' : ''} ${dark ? 'ed-flex--dark' : ''}`}
      style={{ backgroundColor: sectionBgColor || undefined }}
    >
      <div className="ed-container">
        <SectionHead
          heading={block.sectionHeading}
          description={block.sectionDescription}
        />
        <div
          className="ed-flex__grid"
          style={
            {
              '--template': columnTemplate(columns),
              alignItems: hero ? 'center' : block.verticalAlign || 'start',
            } as React.CSSProperties
          }
        >
          {columns.map((col: any, i: number) => (
            <div
              key={col.id || i}
              className="ed-flex__col"
              style={{
                backgroundColor:
                  col.columnBgColor && col.columnBgColor !== 'transparent'
                    ? col.columnBgColor
                    : undefined,
                padding: Number(col.padding) ? `${Number(col.padding) / 4}rem` : undefined,
              }}
            >
              {col.blocks?.map((b: any, j: number) => (
                <React.Fragment key={b.id || j}>
                  {renderers[b.blockType](b, {
                    hero,
                    alone: columns.length === 1 && col.blocks.length === 1,
                  })}
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
