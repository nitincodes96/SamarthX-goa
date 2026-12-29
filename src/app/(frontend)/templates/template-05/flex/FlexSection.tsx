import React from 'react'
import { isDarkColor } from '../../shared/media'
import { Drift } from '../motion/Parallax'
import { SectionTitle } from '../ui'
import { FLEX_TYPES, renderFlexBlock } from './FlexBlocks'
import type { BlockOf, FlexBlock, FlexColumn } from '../types'

type FlexRow = BlockOf<'flexibleRow'>

/** True when template 05 can draw every sub-block of the row. */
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
  blocks.length > 0 &&
  blocks.every((b) => b.blockType === 'flexDashboardMock' && b.layoutVariant === 'syncStatusPanel')

/**
 * A column holding only a sync-status panel has nothing to show but its line
 * of text, so that line joins the last column and the row loses the column.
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

/** Column widths become grid fractions; "auto" columns share what is left. */
function columnTemplate(columns: FlexColumn[]): string | undefined {
  if (columns.length < 2) return undefined
  const widths = columns.map((c) => Number(c.width) || 0)
  const used = widths.reduce((a, b) => a + b, 0)
  const autos = widths.filter((w) => !w).length
  if (used > 101 || (autos && used >= 100)) return undefined
  const share = autos ? (100 - used) / autos : 0
  return widths.map((w) => `minmax(0, ${w || share}fr)`).join(' ')
}

export type Tone = 'ink' | 'paper' | 'mist'

/** CMS background choices map onto template 05's palette: dark → brand panel, light → paper/surface. */
export const toneOf = (row: FlexRow, lightIndex: number): Tone =>
  isDarkColor(row.sectionBgColor) || isStatementRow(row) ? 'ink' : lightIndex % 2 ? 'mist' : 'paper'

const TONE_CLASS: Record<Tone, string> = { ink: 't5-ink', mist: 't5-tint', paper: '' }

/** A row of one rich-text block reads as a statement, set as a quote on the brand panel. */
export const isStatementRow = (row: FlexRow) => {
  const blocks = row.columns?.flatMap((c) => c.blocks || []) || []
  return row.columns?.length === 1 && blocks.length === 1 && blocks[0].blockType === 'flexRichText'
}

/**
 * A flexible row as a section. Rows of figures alone are a short band, a
 * statement drifts as it passes, and cards with points stack as they scroll.
 */
export default function FlexSection({ tone, ...block }: FlexRow & { tone: Tone }) {
  const columns = foldColumns(block.columns)
  const dark = tone === 'ink'
  const single = columns.length === 1
  const blocks = columns.flatMap((c) => c.blocks || [])
  const statement = single && blocks.length === 1 && blocks[0].blockType === 'flexRichText'
  const band = blocks.length > 0 && blocks.every((b) => b.blockType === 'flexStatsCards')
  const size = band ? 't5-band' : 't5-section'

  const grid = (
    <div
      className={`t5-flex__grid ${single ? '' : 't5-flex__grid--split'}`}
      style={{ '--t5-cols': columnTemplate(columns), alignItems: block.verticalAlign || 'center' } as React.CSSProperties}
    >
      {columns.map((col, i) => (
        <div key={col.id || i} className="t5-flex__col">
          {col.blocks?.map((b, j) => (
            <React.Fragment key={b.id || j}>
              {renderFlexBlock(b, { alone: single && col.blocks?.length === 1, dark })}
            </React.Fragment>
          ))}
        </div>
      ))}
    </div>
  )

  return (
    <section className={`t5-flex ${size} ${TONE_CLASS[tone]} ${statement ? 't5-flex--statement' : ''}`}>
      <div className="t5-wrap">
        <SectionTitle
          heading={block.sectionHeading}
          description={block.sectionDescription}
          light={dark}
          split={block.headingAlignment !== 'center'}
        />
        {statement ? <Drift y={80}>{grid}</Drift> : grid}
      </div>
    </section>
  )
}
