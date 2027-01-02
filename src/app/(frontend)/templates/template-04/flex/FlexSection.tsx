import React from 'react'
import { isDarkColor } from '../../shared/media'
import { SectionHead } from '../ui'
import { FLEX_TYPES, renderFlexBlock } from './FlexBlocks'
import type { BlockOf, FlexBlock, FlexColumn } from '../types'

type FlexRow = BlockOf<'flexibleRow'>

export const supportsFlexRow = (block: FlexRow) =>
  Boolean(block.columns?.length) &&
  block.columns.every((col) => (col.blocks || []).every((b) => FLEX_TYPES.has(b.blockType)))

/** A two-column row that opens with an h1 is the page's hero. */
export const isFlexHero = (block: FlexRow | undefined): block is FlexRow => {
  if (block?.blockType !== 'flexibleRow' || !supportsFlexRow(block) || block.columns.length < 2) return false
  const first = block.columns[0].blocks?.[0]
  if (first?.blockType !== 'flexRichText') return false
  const node = (first.content as { root?: { children?: { tag?: string }[] } })?.root?.children?.[0]
  return node?.tag === 'h1'
}

const isStatusOnly = (blocks: FlexBlock[]) =>
  blocks.length > 0 && blocks.every((b) => b.blockType === 'flexDashboardMock' && b.layoutVariant === 'syncStatusPanel')

/**
 * A column holding only a sync-status line joins the last column instead of standing empty.
 * If one column is left, its first block and the rest become two columns.
 */
function foldColumns(columns: FlexColumn[]): FlexColumn[] {
  const status = columns.filter((c) => isStatusOnly(c.blocks || [])).flatMap((c) => c.blocks || [])
  const kept = columns.filter((c) => !isStatusOnly(c.blocks || []))
  if (!status.length || !kept.length) return columns
  const folded = kept.map((c, i) => (i === kept.length - 1 ? { ...c, blocks: [...(c.blocks || []), ...status] } : c))
  const [first, ...rest] = folded[0].blocks || []
  if (folded.length > 1 || !first || !rest.length) return folded
  return [
    { ...folded[0], width: null, blocks: [first] },
    { ...folded[0], id: `${folded[0].id || 'col'}-rest`, width: null, blocks: rest },
  ]
}

function columnTemplate(columns: FlexColumn[]): string | undefined {
  if (columns.length < 2) return undefined
  const widths = columns.map((c) => Number(c.width) || 0)
  const used = widths.reduce((a, b) => a + b, 0)
  const autos = widths.filter((w) => !w).length
  if (used > 101 || (autos && used >= 100)) return undefined
  const share = autos ? (100 - used) / autos : 0
  return widths.map((w) => `minmax(0, ${w || share}fr)`).join(' ')
}

export type Tone = 'navy' | 'sage' | 'canvas' | 'surface'

export const isStatementRow = (row: FlexRow) => {
  const blocks = row.columns?.flatMap((c) => c.blocks || []) || []
  return row.columns?.length === 1 && blocks.length === 1 && blocks[0].blockType === 'flexRichText'
}

/** Dark CMS backgrounds take the navy band, statements the sage one; other rows alternate canvas and cream. */
export const toneOf = (row: FlexRow, lightIndex: number): Tone =>
  isDarkColor(row.sectionBgColor)
    ? 'navy'
    : isStatementRow(row)
      ? 'sage'
      : lightIndex % 2
        ? 'surface'
        : 'canvas'

const TONE_CLASS: Record<Tone, string> = { navy: 't4-navy', sage: 't4-sage', surface: 't4-surface', canvas: '' }

export default function FlexSection({ tone, ...block }: FlexRow & { tone: Tone }) {
  const columns = foldColumns(block.columns)
  const dark = tone === 'navy'
  const single = columns.length === 1

  return (
    <section className={`t4-section ${TONE_CLASS[tone]}`}>
      <div className="t4-wrap">
        <SectionHead
          heading={block.sectionHeading}
          description={block.sectionDescription}
          dark={dark}
          align={block.headingAlignment === 'center' ? 'center' : 'split'}
        />
        <div
          className={`t4-flex ${single ? '' : 't4-flex--split'}`}
          style={{ '--t4-cols': columnTemplate(columns), alignItems: block.verticalAlign || 'start' } as React.CSSProperties}
        >
          {columns.map((col, i) => (
            <div key={col.id || i} className="t4-flex__col">
              {col.blocks?.map((b, j) => (
                <React.Fragment key={b.id || j}>
                  {renderFlexBlock(b, { alone: single && col.blocks?.length === 1, dark })}
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
