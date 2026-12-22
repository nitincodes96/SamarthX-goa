import React from 'react'
import Image from 'next/image'
import Icon from './icons'
import Parallax from './Parallax'
import { DotGrid } from './Decor'

interface FooterData {
  columns?:
    | {
        heading?: string | null
        links?:
          | {
              label: string
              url: string
              newTab?: boolean | null
              id?: string | null
            }[]
          | null
        id?: string | null
      }[]
    | null
  copyrightText?: string | null
  showSocialLinks?: boolean | null
  lastUpdated?: {
    enabled?: boolean | null
    label?: string | null
    date?: string | null
  } | null
  visitorCount?: {
    enabled?: boolean | null
    label?: string | null
    count?: number | null
  } | null
  logos?: {
    leftLogo?: any
    rightLogo?: any
  } | null
  contactInfo?: {
    address?: string | null
    email?: string | null
    phone?: string | null
  } | null
}

interface SiteSettingsData {
  socialLinks?:
    | {
        platform: string
        url: string
        id?: string | null
      }[]
    | null
}

interface FooterProps {
  data: FooterData
  siteSettings: SiteSettingsData
}

const socialLabels: Record<string, string> = {
  facebook: 'Facebook',
  twitter: 'Twitter',
  instagram: 'Instagram',
  youtube: 'YouTube',
  linkedin: 'LinkedIn',
}

function formatDate(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return dateStr
  }
}

/** Long link lists flow into two columns. */
const LONG_LIST = 4

export default function Footer({ data, siteSettings }: FooterProps) {
  const logos = [data.logos?.leftLogo, data.logos?.rightLogo].filter((logo) => logo?.url)
  const { address, email, phone } = data.contactInfo || {}
  const socials = data.showSocialLinks ? siteSettings?.socialLinks || [] : []

  return (
    <footer className="site-footer">
      <Parallax className="site-footer__dots" speed={-0.1} decorative>
        <DotGrid cols={7} rows={4} />
      </Parallax>

      <div className="site-footer__inner">
        <div className="site-footer__brand">
          {logos.length > 0 && (
            <div className="site-footer__logos">
              {logos.map((logo, i) => (
                <Image
                  key={logo.id || i}
                  src={logo.url}
                  alt={i === 0 ? 'SamarthX' : 'Ministry of Education'}
                  width={logo.width || 120}
                  height={logo.height || 50}
                  sizes="140px"
                />
              ))}
            </div>
          )}
          {address && (
            <address>
              <Icon name="MapPin" size={18} />
              <span>{address}</span>
            </address>
          )}
        </div>

        <div className="site-footer__columns">
          {data.columns?.map((col, i) => (
            <div
              key={col.id || i}
              className={
                (col.links?.length || 0) > LONG_LIST ? 'site-footer__col--wide' : undefined
              }
            >
              {col.heading && <h2>{col.heading}</h2>}
              <ul>
                {col.links?.map((link) => (
                  <li key={link.id || link.label}>
                    <a
                      href={link.url}
                      target={link.newTab ? '_blank' : undefined}
                      rel={link.newTab ? 'noopener noreferrer' : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {(email || phone) && (
            <div>
              <h2>Contact Us</h2>
              <ul className="site-footer__contact">
                {email && (
                  <li>
                    <a href={`mailto:${email}`}>
                      <Icon name="Mail" size={18} />
                      {email}
                    </a>
                  </li>
                )}
                {/* "0832-2410824/2415585" holds two numbers; dial the first. */}
                {phone && (
                  <li>
                    <a href={`tel:${phone.split('/')[0].replace(/[^\d+]/g, '')}`}>
                      <Icon name="Phone" size={18} />
                      {phone}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}

          {socials.length > 0 && (
            <div>
              <h2>Social Media</h2>
              <ul className="site-footer__social">
                {socials.map((social) => (
                  <li key={social.id || social.platform}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={socialLabels[social.platform] || social.platform}
                    >
                      <Icon name={social.platform} size={18} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="site-footer__base">
          <p>
            {data.copyrightText || `© ${new Date().getFullYear()} SamarthX. All rights reserved.`}
          </p>
          {data.lastUpdated?.enabled && (
            <p>
              {data.lastUpdated.label || 'Last Updated'}:{' '}
              {formatDate(data.lastUpdated.date || new Date().toISOString())}
            </p>
          )}
          {data.visitorCount?.enabled && (
            <p>
              {data.visitorCount.label || 'Total Visitors'}:{' '}
              {(data.visitorCount.count || 0).toLocaleString('en-IN')}
            </p>
          )}
        </div>
      </div>

      {/* An oversized, fading wordmark that the page settles onto. */}
      <Parallax className="site-footer__mark" speed={-0.1} decorative>
        <p>
          Samarth<span>X</span>
        </p>
      </Parallax>
    </footer>
  )
}
