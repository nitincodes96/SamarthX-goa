import React from 'react'
import Icon from './icons'
import RichText from './RichText'
import Parallax from './Parallax'
import Campus from './Campus'
import { DashedLoop, Wedge } from './Decor'
import { linkTarget, themeColors } from './shared'
import { getTemplateSettings } from '../settings'

/** The editorial hero draws its own campus scene, so any split-showcase hero qualifies. */
export const supportsHomeHero = (block: any) => block.layout === 'splitShowcase'

/** The SVG chosen under Website Template › Template 01, if any; the drawn campus otherwise. */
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
      <Parallax className="ed-hero__plane" speed={-0.2} rotate={-10} fromTop decorative>
        <Wedge className="ed-in ed-in--corner" />
      </Parallax>
      <Parallax className="ed-hero__loop" speed={0.22} fromTop decorative>
        <DashedLoop className="ed-in ed-in--corner" />
      </Parallax>

      <div className="ed-container ed-hero__copy">
        {eyebrow?.enabled !== false && eyebrow?.text && (
          <p className="ed-eyebrow ed-in ed-in--up">
            <Icon name={eyebrow.icon} size={22} />
            {eyebrow.text}
          </p>
        )}
        <div className="ed-in ed-in--up">
          <RichText data={block.showcaseTitle} demoteHeadings={false} className="ed-rich--hero" />
        </div>
        <div className="ed-in ed-in--up ed-in--2">
          <RichText data={block.showcaseSubtitle} className="ed-rich--lead" />
        </div>
        {block.showcaseButtons?.length > 0 && (
          <div className="ed-hero__actions ed-in ed-in--up ed-in--3">
            {block.showcaseButtons.map((btn: any) => (
              <a
                key={btn.id || btn.label}
                href={btn.url}
                {...linkTarget(btn.openInNewTab)}
                className={`ed-btn ed-btn--pill ${btn.variant && btn.variant !== 'primary' ? 'ed-btn--outline' : ''}`}
              >
                {btn.label}
                <Icon name={btn.icon} size={20} />
              </a>
            ))}
          </div>
        )}
        {badges.length > 0 && (
          <ul className="ed-hero__badges ed-in ed-in--up ed-in--3">
            {badges.map((badge: any) => (
              <li key={badge.id || badge.label}>
                <Icon name={badge.icon} size={20} color={themeColors[badge.colorTheme]} />
                {badge.label}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="ed-hero__scene ed-in ed-in--up ed-in--3">
        {illustration ? (
          <div className="ed-campus ed-campus--custom">
            {/* An uploaded SVG: rendered as an image so its scripts never run. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={illustration.url} alt={illustration.alt} />
          </div>
        ) : (
          <Campus />
        )}
        {floating.map((card: any) => (
          <div
            key={card.id || card.label}
            className={`ed-float ed-float--${card.position || 'topLeft'}`}
          >
            <div className="ed-float__card">
              <Icon name={card.icon} size={26} color={themeColors[card.colorTheme]} />
              <div>
                <p>{card.label}</p>
                <strong>
                  {card.value} {card.suffix}
                </strong>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
