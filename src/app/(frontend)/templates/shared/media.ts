import type { Media } from '@/payload-types'

/** Helpers every template uses to read CMS values. No markup or styling here. */

export interface MediaInfo {
  url: string
  alt: string
  width?: number | null
  height?: number | null
  mimeType?: string | null
}

/** Resolves a populated upload. The fallback is used when `alt` is only a file name. */
export function getMedia(value: unknown, fallbackAlt = ''): MediaInfo | null {
  if (!value || typeof value !== 'object') return null
  const media = value as Partial<Media>
  if (!media.url) return null
  const alt = media.alt && !/\.(png|jpe?g|svg|webp|gif|avif)$/i.test(media.alt) ? media.alt : fallbackAlt
  return { url: media.url, alt, width: media.width, height: media.height, mimeType: media.mimeType }
}

/** True for raster images (PNG, JPG, WebP…) that next/image can optimise. */
export const isRasterImage = (media: MediaInfo | null): media is MediaInfo =>
  Boolean(media && /^image\/(png|jpe?g|webp|avif|gif)$/i.test(media.mimeType || 'image/png'))

/** Width over height, for sizing a frame to its image; 4:3 when the CMS has no dimensions. */
export const ratioOf = (media: MediaInfo) =>
  media.width && media.height ? media.width / media.height : 4 / 3

export function formatDate(value: string, month: 'short' | 'long' = 'short'): string {
  return new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month,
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

export const linkTarget = (newTab?: boolean | null) =>
  newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}
