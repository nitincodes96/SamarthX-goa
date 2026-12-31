import React from 'react'
import { isDarkColor } from '../../shared/media'
import Aura from '../motion/Aura'
import Reveal from '../motion/Reveal'
import { SectionTitle } from '../ui'
import { FLEX_TYPES, renderFlexBlock } from './FlexBlocks'
import type { BlockOf, FlexBlock, FlexColumn } from '../types'

type FlexRow = BlockOf<'flexibleRow'>

/** True when template 10 can draw every sub-block of the row. */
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
  const folded = kept.map((c, i) =>
    i === kept.length - 1 ? { ...c, blocks: [...(c.blocks || []), ...status] } : c,
  )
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

export type Tone = 'ink' | 'panel' | 'paper' | 'mist'

/** A row of one rich-text block reads as a statement. */
export const isStatementRow = (row: FlexRow) => {
  const blocks = row.columns?.flatMap((c) => c.blocks || []) || []
  return row.columns?.length === 1 && blocks.length === 1 && blocks[0].blockType === 'flexRichText'
}

/** What a row sits on: a statement gets a tinted panel, a dark CMS background the brand colour; the rest alternate. */
export function toneOf(row: FlexRow, lightIndex: number): Tone {
  if (isStatementRow(row)) return 'panel'
  if (isDarkColor(row.sectionBgColor)) return 'ink'
  return lightIndex % 2 ? 'mist' : 'paper'
}

const TONE_CLASS = { ink: 't10-ink', mist: 't10-alt', paper: '' }

/** A flexible row as a section. */
export default function FlexSection({ tone, ...block }: FlexRow & { tone: Tone }) {
  const columns = foldColumns(block.columns)
  const single = columns.length === 1
  const statement = isStatementRow(block)

  const content = (
    <>
      <SectionTitle
        heading={block.sectionHeading}
        description={block.sectionDescription}
        layout={block.headingAlignment === 'center' ? 'center' : 'split'}
      />
      <div
        className={`t10-flex ${single ? '' : 't10-flex--split'}`}
        style={
          {
            '--t10-cols': columnTemplate(columns),
            alignItems: block.verticalAlign || 'center',
          } as React.CSSProperties
        }
      >
        {columns.map((col, i) => (
          <div key={col.id || i} className="t10-flex__col">
            {col.blocks?.map((b, j) => (
              <React.Fragment key={b.id || j}>{renderFlexBlock(b, { alone: statement })}</React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </>
  )

  if (tone === 'panel') {
    return (
      <section className="t10-section">
        <div className="t10-wrap">
          <Reveal className="t10-panel">
            <Aura />
            {content}
          </Reveal>
        </div>
      </section>
    )
  }
  return (
    <section className={`t10-section ${TONE_CLASS[tone]}`}>
      {tone !== 'paper' && <Aura className={tone === 'mist' ? 't10-aura--quiet' : ''} />}
      <div className="t10-wrap">{content}</div>
    </section>
  )
}
