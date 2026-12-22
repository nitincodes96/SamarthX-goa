import React from 'react'
import Icon from './icons'
import RichText from './RichText'
import Reveal from './Reveal'
import Parallax from './Parallax'
import CountUp from './CountUp'
import { DashedTrail, DotGrid, Spark } from './Decor'

/** The two card columns drift in opposite directions, so the grid shears as it scrolls. */
const COLUMN_DRIFT = [0.07, -0.1]

export const supportsImpact = (block: any) => block.layout === 'impact'

export default function Impact(block: any) {
  if (!block.stats?.length) return null

  return (
    <section className="ed-impact" style={{ backgroundColor: block.backgroundColor || undefined }}>
      <div className="ed-container ed-impact__grid">
        <div className="ed-impact__copy">
          <Reveal from="left">
            <RichText data={block.sectionHeading} />
          </Reveal>
          <Reveal from="left" delay={120}>
            <RichText data={block.sectionDescription} className="ed-rich--lead" />
          </Reveal>
          <Parallax className="ed-impact__dots" speed={-0.12} decorative>
            <DotGrid cols={7} rows={4} />
          </Parallax>
          <Parallax className="ed-impact__trail" speed={0.14} decorative>
            <DashedTrail />
          </Parallax>
          <Parallax className="ed-impact__spark" speed={-0.2} rotate={120} decorative>
            <Spark />
          </Parallax>
        </div>

        <div className="ed-impact__stats">
          {[0, 1].map((column) => (
            <Parallax key={column} speed={COLUMN_DRIFT[column]}>
              <ul className="ed-impact__column">
                {block.stats.map((stat: any, i: number) =>
                  i % 2 === column ? (
                    <li key={stat.id || i}>
                      <Reveal delay={column * 120}>
                        <div
                          className={`ed-stat ${block.enableHoverZoom !== false ? 'ed-stat--hover' : ''}`}
                          style={
                            {
                              '--tone': stat.iconColor || undefined,
                              backgroundColor: block.cardBgColor || undefined,
                            } as React.CSSProperties
                          }
                        >
                          <div className="ed-stat__top">
                            <span className="ed-stat__icon">
                              <Icon name={stat.icon} size={34} color={stat.iconColor} />
                            </span>
                            <svg className="ed-stat__spark" viewBox="0 0 72 32" aria-hidden="true">
                              <path d="M2 28 16 20l12 5 14-13 12 6L70 4" />
                              <circle cx="70" cy="4" r="3" />
                            </svg>
                          </div>
                          <p className="ed-stat__value">
                            {stat.prefix}
                            <CountUp
                              value={stat.numericValue}
                              enabled={block.enableCountUp !== false}
                            />
                            {stat.suffix}
                          </p>
                          <h3 className="ed-stat__label">{stat.label}</h3>
                          {stat.description && <p className="ed-stat__note">{stat.description}</p>}
                          <svg className="ed-stat__ring" viewBox="0 0 100 100" aria-hidden="true">
                            <circle cx="50" cy="50" r="40" />
                            <circle cx="50" cy="50" r="24" />
                          </svg>
                        </div>
                      </Reveal>
                    </li>
                  ) : null,
                )}
              </ul>
            </Parallax>
          ))}
        </div>
      </div>
    </section>
  )
}
