import type { CSSProperties } from 'react'

export { getMedia, formatDate, isDarkColor, linkTarget } from '../shared/media'
export type { MediaInfo } from '../shared/media'

/** Columns for a ruled grid, nudged when the last row would hold a single cell. */
export function cellColumns(wanted: number, count: number): CSSProperties {
  const max = Math.max(1, wanted)
  const cols =
    count > max && count % max === 1
      ? ([max - 1, max + 1].find((c) => c > 1 && count % c !== 1) ?? max)
      : max
  return { '--cols': cols } as CSSProperties
}
