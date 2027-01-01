import React from 'react'
import Image from 'next/image'
import { ExternalLink } from 'lucide-react'
import type { Footer as FooterData, SiteSetting } from '@/payload-types'
import { formatDate, getMedia, isRasterImage, type MediaInfo } from './media'

const SOCIAL_LABELS: Record<string, string> = {
  facebook: 'Facebook',
  twitter: 'Twitter / X',
  instagram: 'Instagram',
  youtube: 'YouTube',
  linkedin: 'LinkedIn',
}

export interface FooterProps {
  data: FooterData
  siteSettings: SiteSetting | null
  /** When the website last changed (ISO date). */
  lastUpdated?: string
}

/** The CMS footer, cleaned up for the templates: empty lines, columns and links dropped, labels resolved. */
export function footerContent({ data, siteSettings }: FooterProps) {
  const siteName = siteSettings?.siteName?.trim() || 'SamarthX'
  const { address, email, phone } = data.contactInfo || {}
  const [org, ...lines] = (address || '').split('\n').map((line) => line.trim()).filter(Boolean)
  const { visitorCount } = data

  return {
    siteName,
    org,
    lines,
    logos: [data.logos?.leftLogo, data.logos?.rightLogo]
      .map((logo) => getMedia(logo, 'Partner logo'))
      .filter((logo): logo is NonNullable<typeof logo> => Boolean(logo)),
    reach: [
      email?.trim() && { icon: 'Mail', label: email.trim(), href: `mailto:${email.trim()}` },
      phone?.trim() && { icon: 'Phone', label: phone.trim(), href: `tel:${phone.split('/')[0].replace(/[^\d+]/g, '')}` },
    ].filter((item): item is { icon: string; label: string; href: string } => Boolean(item)),
    socials: (data.showSocialLinks ? siteSettings?.socialLinks || [] : []).map((social) => ({
      key: social.id || social.platform,
      icon: social.platform,
      label: SOCIAL_LABELS[social.platform] || social.platform,
      href: social.url,
    })),
    columns: (data.columns || [])
      .map((col, i) => ({
        key: col.id || String(i),
        heading: col.heading?.trim(),
        links: (col.links || []).filter((link) => link.label?.trim()),
      }))
      .filter((col) => col.links.length > 0),
    copyright: data.copyrightText || `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`,
    meta: [
      visitorCount?.enabled &&
        `${visitorCount.label || 'Total Visitors'}: ${(visitorCount.count || 0).toLocaleString('en-IN')}`,
    ].filter((line): line is string => Boolean(line)),
  }
}

/** Last-updated date and National Portal link, on the copyright line of every footer. */
export function FooterStatus({ label, date }: { label?: string | null; date?: string }) {
  return (
    <>
      {date && (
        <p>
          {label?.trim() || 'Last Updated'}: <time dateTime={date}>{formatDate(date)}</time>
        </p>
      )}
      <a className="footer-portal" href="https://www.india.gov.in/" target="_blank" rel="noopener noreferrer">
        National Portal of India
        <ExternalLink size={14} aria-hidden="true" />
        <span className="sr-only">opens in a new window</span>
      </a>
    </>
  )
}

export type FooterContent = ReturnType<typeof footerContent>

export function FooterLogos({ logos, className }: { logos: MediaInfo[]; className: string }) {
  if (!logos.length) return null
  return (
    <div className={className}>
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
  )
}

export function FooterLink({ link, children }: { link: FooterContent['columns'][number]['links'][number]; children?: React.ReactNode }) {
  return (
    <a href={link.url || '#'} {...(link.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children || link.label}
    </a>
  )
}
