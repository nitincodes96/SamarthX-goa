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

/** Flat footer on the canvas, divided by hairlines: brand and contact, the CMS link columns, the legal line. */
export default function Footer({ data, siteSettings }: { data: FooterData; siteSettings: SiteSetting | null }) {
  const logos = [data.logos?.leftLogo, data.logos?.rightLogo]
    .map((logo) => getMedia(logo, 'Partner logo'))
    .filter((logo): logo is NonNullable<typeof logo> => Boolean(logo))
  const { address, email, phone } = data.contactInfo || {}
  const socials = data.showSocialLinks ? siteSettings?.socialLinks || [] : []
  const addressLines = (address || '').split('\n').map((line) => line.trim()).filter(Boolean)
  const siteName = siteSettings?.siteName?.trim() || 'SamarthX'
  const hasContact = addressLines.length > 0 || email || phone

  return (
    <footer className={`t3-footer ${poppins.variable}`}>
      <div className="t3-wrap t3-footer__grid">
        {(logos.length > 0 || hasContact || socials.length > 0) && (
          <section className="t3-footer__brand" aria-label="Contact">
            {logos.length > 0 && (
              <div className="t3-footer__logos">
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
            {addressLines.length > 0 && (
              <address>
                {addressLines.map((line, i) => (
                  <span key={i} className={i === 0 ? 't3-footer__org' : undefined}>
                    {line}
                  </span>
                ))}
              </address>
            )}
            {(email || phone) && (
              <ul className="t3-footer__reach">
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
            )}
            {socials.length > 0 && (
              <ul className="t3-footer__social" aria-label="Social media">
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
          </section>
        )}

        {data.columns?.map((col, i) => (
          <nav key={col.id || i} className="t3-footer__col" aria-label={col.heading || 'Links'}>
            {col.heading && <h2 className="t3-footer__heading">{col.heading}</h2>}
            <ul>
              {col.links?.map((link, j) => (
                <li key={link.id || j}>
                  <a href={link.url || '#'} {...(link.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="t3-wrap t3-footer__legal">
        <p>{data.copyrightText || `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`}</p>
        {(data.lastUpdated?.enabled || data.visitorCount?.enabled) && (
          <p className="t3-footer__meta">
            {data.lastUpdated?.enabled && (
              <span>
                {data.lastUpdated.label || 'Last Updated'}:{' '}
                {formatDate(data.lastUpdated.date || new Date().toISOString())}
              </span>
            )}
            {data.visitorCount?.enabled && (
              <span>
                {data.visitorCount.label || 'Total Visitors'}: {(data.visitorCount.count || 0).toLocaleString('en-IN')}
              </span>
            )}
          </p>
        )}
      </div>
    </footer>
  )
}
