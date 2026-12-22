import React from 'react'
import Icon from './icons'
import RichText from './RichText'
import Reveal from './Reveal'
import Parallax from './Parallax'
import SectionHead from './SectionHead'
import DashboardArt from './DashboardArt'
import { DashedLoop, DashedTrail, DotGrid, Wedge } from './Decor'
import { isDarkColor, linkTarget } from './shared'

const isLexical = (v: any) => Boolean(v?.root)
const gridVars = (columns: unknown, fallback: number) =>
  ({ '--cols': Math.min(4, Math.max(1, Number(columns) || fallback)) }) as React.CSSProperties

/** Editors can set a hover lift, pulse or float per card. */
const MOTION: Record<string, string> = {
  hoverLift: 'ed-lift',
  pulse: 'animate-pulse-slow',
  float: 'animate-bounce-slow',
}
const motionClass = (animation?: string | null) => MOTION[animation || ''] || ''

/**
 * In a single row, neighbouring cards drift in opposite directions. Grids with more
 * rows drift as one, since uneven rows would otherwise run into each other.
 */
const DRIFT = [0.04, -0.03, 0.03, -0.04]

function Drift({
  index,
  cols,
  count,
  children,
}: {
  index: number
  cols: number
  count: number
  children: React.ReactNode
}) {
  const speed = count > cols ? DRIFT[0] : DRIFT[index % DRIFT.length]
  return (
    <Parallax className="ed-drift" speed={speed}>
      {children}
    </Parallax>
  )
}

interface ShellProps {
  tone?: string | null
  index: number
  dark?: boolean
  className?: string
  icon: React.ReactNode
  children: React.ReactNode
}

/** The shared card: numbered, with a tinted icon tile, an accent bar and a corner shape. */
function CardShell({ tone, index, dark, className = '', icon, children }: ShellProps) {
  return (
    <div
      className={`ed-feat ${dark ? 'ed-feat--dark' : ''} ${className}`}
      style={tone ? ({ '--tone': tone } as React.CSSProperties) : undefined}
    >
      <span className="ed-feat__index" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="ed-feat__icon">{icon}</span>
      <div className="ed-feat__body">{children}</div>
      <svg className="ed-feat__corner" viewBox="0 0 60 60" aria-hidden="true">
        <path d="M60 0v60H0C33 60 60 33 60 0Z" />
      </svg>
    </div>
  )
}

const colsOf = (columns: unknown, fallback: number) =>
  Math.min(4, Math.max(1, Number(columns) || fallback))

function StatsCards({ columns, cards }: any) {
  return (
    <ul className="ed-grid" style={gridVars(columns, 4)}>
      {cards?.map((card: any, i: number) => (
        <li key={card.id || i}>
          <Drift index={i} cols={colsOf(columns, 4)} count={cards.length}>
            <Reveal delay={i * 100} className="ed-full">
              <CardShell
                tone={card.iconColor}
                index={i}
                className={`ed-figure ${motionClass(card.animation)}`}
                icon={<Icon name={card.icon} size={30} color={card.iconColor} />}
              >
                <p className="ed-figure__label">{card.label}</p>
                <p
                  className={`ed-figure__value ${card.value?.length > 9 ? 'ed-figure__value--long' : ''}`}
                >
                  {card.value}
                </p>
                {(card.trend || card.trendLabel) && (
                  <p className="ed-figure__trend">
                    {card.trend && <strong>{card.trend}</strong>} {card.trendLabel}
                  </p>
                )}
              </CardShell>
            </Reveal>
          </Drift>
        </li>
      ))}
    </ul>
  )
}

function FeatureCards({ columns, cardStyle, cards }: any) {
  // One card on its own reads better as open text than as a lone box.
  const single = cards?.length === 1
  const cols = single ? 1 : colsOf(columns, 3)
  return (
    <ul className="ed-grid" style={single ? gridVars(1, 1) : gridVars(columns, 3)}>
      {cards?.map((card: any, i: number) => (
        <li key={card.id || i}>
          <Drift index={i} cols={cols} count={cards.length}>
            <Reveal delay={i * 100} className="ed-full">
              <article
                className={`ed-module ${single ? 'ed-module--open' : ''}`}
                style={{ '--accent': card.accentColor || 'var(--ed-ink)' } as React.CSSProperties}
              >
                <ModuleBody
                  card={card}
                  single={single}
                  index={i}
                  dark={cardStyle === 'darkGlass'}
                />
              </article>
            </Reveal>
          </Drift>
        </li>
      ))}
    </ul>
  )
}

function ModuleBody({ card, single, index, dark }: any) {
  const content = (
    <>
      {card.subtitle && <p className="ed-module__subtitle">{card.subtitle}</p>}
      {isLexical(card.title) ? (
        <RichText data={card.title} className="ed-module__title" />
      ) : (
        card.title && <h3 className="ed-module__title">{card.title}</h3>
      )}
      {isLexical(card.description) ? (
        <RichText data={card.description} className="ed-module__text" />
      ) : (
        card.description && <p className="ed-module__text">{card.description}</p>
      )}
      {card.points?.length > 0 && (
        <ul className="ed-points">
          {card.points.map((point: any, j: number) =>
            point.text ? (
              <li key={point.id || j}>
                <Icon name="Check" size={16} />
                {point.text}
              </li>
            ) : null,
          )}
        </ul>
      )}
    </>
  )
  if (single) {
    return (
      <>
        <Icon name={card.icon} size={44} color={card.iconColor} />
        {content}
      </>
    )
  }
  return (
    <CardShell
      tone={card.accentColor || card.iconColor}
      index={index}
      dark={dark}
      className={motionClass(card.animation)}
      icon={<Icon name={card.icon} size={32} color={card.iconColor} />}
    >
      {content}
    </CardShell>
  )
}

function HighlightCards({ columns, theme, cards, iconAlignment }: any) {
  const cols = Math.min(3, Number(columns) || 2)
  // A short last row widens to close the gap instead of leaving a hole.
  const wideTail = cols === 3 && cards?.length % 3 === 2
  return (
    <ul
      className={`ed-tiles ed-tiles--${theme === 'dark' ? 'dark' : 'light'} ${wideTail ? 'ed-tiles--wide-tail' : ''}`}
      style={gridVars(cols, 2)}
    >
      {cards?.map((card: any, i: number) => (
        <li key={card.id || i}>
          <Drift index={i} cols={cols} count={cards.length}>
            <Reveal delay={i * 80} className="ed-full">
              <CardShell
                tone={card.iconColor}
                index={i}
                dark={theme === 'dark'}
                className={`ed-tile ed-tile--${iconAlignment || 'left'} ${motionClass(card.animation)}`}
                icon={<Icon name={card.icon} size={28} color={card.iconColor} />}
              >
                <h3>{card.title}</h3>
                {card.description && <p>{card.description}</p>}
              </CardShell>
            </Reveal>
          </Drift>
        </li>
      ))}
    </ul>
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
            className={`ed-btn ed-btn--pill ${['outline', 'ghost'].includes(btn.variant) ? 'ed-btn--outline' : ''}`}
          >
            {btn.label}
            <Icon name={btn.icon} size={20} />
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
      {hero && (
        <>
          <Parallax className="ed-flex__loop" speed={0.2} fromTop decorative>
            <DashedLoop className="ed-in ed-in--corner" />
          </Parallax>
          <Parallax className="ed-flex__trail" speed={-0.16} fromTop decorative>
            <DashedTrail className="ed-in ed-in--left" />
          </Parallax>
        </>
      )}
      {dark && (
        <>
          <Parallax className="ed-flex__dots" speed={-0.14} decorative>
            <DotGrid cols={8} rows={5} />
          </Parallax>
          <Parallax className="ed-flex__wedge" speed={0.16} rotate={-18} decorative>
            <Wedge />
          </Parallax>
        </>
      )}

      <div className="ed-container">
        <SectionHead
          heading={block.sectionHeading}
          description={block.sectionDescription}
          alignment={block.headingAlignment}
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
