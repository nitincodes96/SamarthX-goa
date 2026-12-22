import type { Media } from '@/payload-types'

export interface MediaInfo {
  url: string
  alt: string
  width?: number | null
  height?: number | null
}

/** Resolves a populated upload. The fallback is used when `alt` is only a file name. */
export function getMedia(value: unknown, fallbackAlt = ''): MediaInfo | null {
  if (!value || typeof value !== 'object') return null
  const media = value as Partial<Media>
  if (!media.url) return null
  const alt = media.alt && !/\.(png|jpe?g|svg|webp|gif|avif)$/i.test(media.alt) ? media.alt : fallbackAlt
  return { url: media.url, alt, width: media.width, height: media.height }
}

export function formatDate(value: string): string {
  return new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  })
}

/** True when white text reads better than dark text on this hex colour. */
export function isDarkColor(hex?: string | null): boolean {
  const m = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})/i.exec(hex || '')
  if (!m) return false
  const [r, g, b] = m.slice(1).map((c) => parseInt(c, 16))
  return (r * 299 + g * 587 + b * 114) / 1000 < 140
}

/** Colours behind the `colorTheme` selects, unchanged from the standard blocks. */
export const themeColors: Record<string, string> = {
  blue: '#2563eb',
  green: '#059669',
  purple: '#7c3aed',
  orange: '#ea580c',
}

export const linkTarget = (newTab?: boolean | null) =>
  newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}
