import React from 'react'
import Icon from './icons'
import RichText from './RichText'
import Elevation from './Elevation'
import Sketch from './Sketch'
import { linkTarget } from './shared'
import { getTemplateSettings } from '../settings'

/** The editorial hero draws its own school elevation, so any split-showcase hero qualifies. */
export const supportsHomeHero = (block: any) => block.layout === 'splitShowcase'

/** The SVG chosen under Website Template › Template 01, if any; the drawn elevation otherwise. */
async function getHeroIllustration(): Promise<{ url: string; alt: string } | null> {
  const media = (await getTemplateSettings())?.template01?.heroIllustration
  if (!media || typeof media !== 'object' || !media.url) return null
  if (media.mimeType !== 'image/svg+xml' && !/\.svg$/i.test(media.filename || '')) return null
  return { url: media.url, alt: media.alt || '' }
}

export default async function HomeHero(block: any) {
  const illustration = await getHeroIllustration()
  const eyebrow = block.showcaseEyebrow
  const badges = block.showcaseTrustBadges || []
  const floating =
    block.showcaseShowFloatingCards !== false ? block.showcaseFloatingCards || [] : []

  return (
    <section className="ed-hero" aria-label="Introduction">
      <div className="ed-hero__sheet">
        <div className="ed-container ed-hero__copy">
          <div className="ed-hero__title ed-in">
            {eyebrow?.enabled !== false && eyebrow?.text && (
              <p className="ed-eyebrow">
                <Icon name={eyebrow.icon} size={20} />
                {eyebrow.text}
              </p>
            )}
            <RichText data={block.showcaseTitle} demoteHeadings={false} className="ed-rich--hero" />
          </div>
          <div className="ed-hero__side ed-in ed-in--2">
            <RichText data={block.showcaseSubtitle} className="ed-rich--lead" />
            {block.showcaseButtons?.length > 0 && (
              <div className="ed-buttons">
                {block.showcaseButtons.map((btn: any) => (
                  <a
                    key={btn.id || btn.label}
                    href={btn.url}
                    {...linkTarget(btn.openInNewTab)}
                    className={`ed-btn ${btn.variant && btn.variant !== 'primary' ? 'ed-btn--outline' : ''}`}
                  >
                    {btn.label}
                    <Icon name={btn.icon} size={18} />
                  </a>
                ))}
              </div>
            )}
            {badges.length > 0 && (
              <ul className="ed-hero__badges">
                {badges.map((badge: any) => (
                  <li key={badge.id || badge.label}>
                    <Icon name={badge.icon} size={18} />
                    {badge.label}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <Sketch />
      </div>

      <div className={`ed-hero__scene ${illustration ? 'ed-hero__scene--custom' : ''}`}>
        {illustration ? (
          /* An uploaded SVG: rendered as an image so its scripts never run. */
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={illustration.url} alt={illustration.alt} />
        ) : (
          <Elevation people />
        )}
      </div>

      {floating.length > 0 && (
        <ul className="ed-hero__facts">
          {floating.map((card: any) => (
            <li key={card.id || card.label}>
              <Icon name={card.icon} size={22} />
              <span>{card.label}</span>
              <strong>
                {card.value} {card.suffix}
              </strong>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
