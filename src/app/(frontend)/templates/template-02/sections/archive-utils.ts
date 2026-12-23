import type { CmsDocument } from '../../shared/cms'

/** Pure helpers for the circulars archive; safe on server and client. */

const FORMATS: [RegExp, string][] = [
  [/pdf/i, 'PDF'],
  [/word|msword|\.docx?$/i, 'Word'],
  [/excel|spreadsheet|\.xlsx?$|csv/i, 'Spreadsheet'],
  [/presentation|powerpoint|\.pptx?$/i, 'Slides'],
  [/^image\//i, 'Image'],
  [/zip|compressed/i, 'Archive'],
]

/** A short, human file type: "PDF", "Word", "Image"… or the file extension. */
export function fileFormat(mimeType: string | null | undefined, filename = ''): string {
  const known = FORMATS.find(([pattern]) => pattern.test(mimeType || '') || pattern.test(filename))
  if (known) return known[1]
  const ext = /\.([a-z0-9]{2,5})$/i.exec(filename)?.[1]
  return ext ? ext.toUpperCase() : 'File'
}

export function formatBytes(bytes: number | null | undefined): string | null {
  if (!bytes || bytes <= 0) return null
  const units = ['B', 'KB', 'MB', 'GB']
  const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)))
  const value = bytes / 1024 ** i
  return `${value >= 10 || i === 0 ? Math.round(value) : value.toFixed(1)} ${units[i]}`
}

const time = (doc: CmsDocument) => (doc.file?.uploadedAt ? Date.parse(doc.file.uploadedAt) : 0)

/** Newest upload first; documents without a date keep the editor's order at the end. */
export function latestFirst(docs: CmsDocument[]): CmsDocument[] {
  return docs
    .map((doc, order) => ({ doc, order }))
    .sort((a, b) => time(b.doc) - time(a.doc) || a.order - b.order)
    .map(({ doc }) => doc)
}

/** "2026-07" for grouping and filtering by month; null when undated. */
export function monthKey(iso: string | null | undefined): string | null {
  if (!iso) return null
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return null
  const parts = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', timeZone: 'Asia/Kolkata' })
    .formatToParts(d)
  const y = parts.find((p) => p.type === 'year')?.value
  const m = parts.find((p) => p.type === 'month')?.value
  return y && m ? `${y}-${m}` : null
}

export function monthLabel(key: string): string {
  const [y, m] = key.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, 15)).toLocaleDateString('en-IN', { month: 'long', year: 'numeric', timeZone: 'UTC' })
}

/** The featured circular: the first one with a badge, otherwise the newest. */
export function featuredOf(docs: CmsDocument[]): CmsDocument | null {
  return docs.find((d) => d.badge) || latestFirst(docs)[0] || null
}
