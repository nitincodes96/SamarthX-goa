import React from 'react'
import Image from 'next/image'
import Icon from '../shared/icons'
import { formatDate, getMedia, isRasterImage } from '../shared/media'
import type { Footer as FooterData, SiteSetting } from '@/payload-types'
import { poppins } from './font'

const SOCIAL_LABELS: Record<string, string> = {
  facebook: 'Facebook',
  twitter: 'Twitter / X',
  instagram: 'Instagram',
  youtube: 'YouTube',
  linkedin: 'LinkedIn',
}

/**
 * Template 02 footer on a light tint: logos and social circles on top, then
 * contact and the CMS link columns, then the legal line.
 */
export default function Footer({ data, siteSettings }: { data: FooterData; siteSettings: SiteSetting | null }) {
  const logos = [data.logos?.leftLogo, data.logos?.rightLogo]
    .map((logo) => getMedia(logo, 'Partner logo'))
    .filter((logo): logo is NonNullable<typeof logo> => Boolean(logo))
  const { address, email, phone } = data.contactInfo || {}
  const socials = data.showSocialLinks ? siteSettings?.socialLinks || [] : []
  const addressLines = (address || '').split('\n').map((line) => line.trim()).filter(Boolean)
  const siteName = siteSettings?.siteName?.trim() || 'SamarthX'

  return (
    <footer className={`t2-footer ${poppins.variable}`}>
      <div className="t2-wrap">
        {(logos.length > 0 || socials.length > 0) && (
          <div className="t2-footer__top">
            {logos.length > 0 && (
              <div className="t2-footer__logos">
                {logos.map((logo) => (
                  <Image
                    key={logo.url}
                    src={logo.url}
                    alt={logo.alt}
                    width={logo.width || 240}
                    height={logo.height || 80}
                    sizes="160px"
                    unoptimized={!isRasterImage(logo)}
                  />
                ))}
              </div>
            )}
            {socials.length > 0 && (
              <ul className="t2-footer__social" aria-label="Social media">
                {socials.map((social) => (
                  <li key={social.id || social.platform}>
                    <a href={social.url} target="_blank" rel="noopener noreferrer">
                      <Icon name={social.platform} size={18} />
                      <span className="sr-only">{SOCIAL_LABELS[social.platform] || social.platform}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="t2-footer__grid">
          {(addressLines.length > 0 || email || phone) && (
            <section className="t2-footer__col t2-footer__col--contact" aria-label="Contact">
              <h2 className="t2-footer__heading">Contact</h2>
              {addressLines.length > 0 && (
                <address>
                  {addressLines.map((line, i) => (
                    <span key={i} className={i === 0 ? 't2-footer__org' : undefined}>
                      {line}
                    </span>
                  ))}
                </address>
              )}
              <ul className="t2-footer__reach">
                {email && (
                  <li>
                    <a href={`mailto:${email}`}>
                      <Icon name="Mail" size={18} />
                      {email}
                    </a>
                  </li>
                )}
                {phone && (
                  <li>
                    <a href={`tel:${phone.split('/')[0].replace(/[^\d+]/g, '')}`}>
                      <Icon name="Phone" size={18} />
                      {phone}
                    </a>
                  </li>
                )}
              </ul>
            </section>
          )}

          {data.columns?.map((col, i) => (
            <nav key={col.id || i} className="t2-footer__col" aria-label={col.heading || 'Links'}>
              {col.heading && <h2 className="t2-footer__heading">{col.heading}</h2>}
              <ul className="t2-footer__links">
                {col.links?.map((link, j) => (
                  <li key={link.id || j}>
                    <a
                      href={link.url || '#'}
                      {...(link.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="t2-wrap t2-footer__legal">
        <p>{data.copyrightText || `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`}</p>
        {data.lastUpdated?.enabled && (
          <p>
            {data.lastUpdated.label || 'Last Updated'}:{' '}
            {formatDate(data.lastUpdated.date || new Date().toISOString())}
          </p>
        )}
        {data.visitorCount?.enabled && (
          <p>
            {data.visitorCount.label || 'Total Visitors'}: {(data.visitorCount.count || 0).toLocaleString('en-IN')}
          </p>
        )}
      </div>
    </footer>
  )
}
