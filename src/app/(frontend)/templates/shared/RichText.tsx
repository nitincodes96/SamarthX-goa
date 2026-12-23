import React from 'react'
import { RichText as PayloadRichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

/**
 * Renders CMS rich text for any template. Templates differ only in the class
 * names they style, so the markup takes a `prefix`: `ed` gives `ed-rich`,
 * `ed-h ed-h--h2`, `ed-subheading` and `ed-embed`; `t2` gives the `t2-…` set.
 */

const BOLD = 1
const ITALIC = 2
const STRIKE = 4
const UNDERLINE = 8
const CODE = 16
const SUBSCRIPT = 32
const SUPERSCRIPT = 64

type LexicalNode = {
  type?: string
  tag?: string
  text?: string
  format?: number
  style?: string
  id?: string
  $?: { fontSize?: string }
  children?: LexicalNode[]
}

type RichTextData = { root?: { children?: LexicalNode[] } } | null | undefined

export function hasRichText(data: unknown): boolean {
  const children = (data as RichTextData)?.root?.children
  return Boolean(children?.some((n) => n?.children?.length || n?.type !== 'paragraph'))
}

/** The plain text of rich text, e.g. for an aria-label or a short summary. */
export function richTextToPlain(data: unknown): string {
  const parts: string[] = []
  const walk = (node: LexicalNode) => {
    if (node.text) parts.push(node.text)
    if (node.type === 'linebreak') parts.push(' ')
    node.children?.forEach(walk)
    if (node.type === 'paragraph' || node.type === 'heading') parts.push(' ')
  }
  ;(data as RichTextData)?.root?.children?.forEach(walk)
  return parts.join('').replace(/\s+/g, ' ').trim()
}

const styleValue = (style: string | undefined, prop: string) =>
  style?.match(new RegExp(`(?:^|;)\\s*${prop}:\\s*([^;]+)`))?.[1]?.trim()

// Pure black is the editor's "default" swatch; let it follow the theme ink.
const isPlainBlack = (color?: string) => /^(#000(000)?|black|rgb\(0,\s*0,\s*0\))$/i.test(color || '')

function renderText({ node }: { node: LexicalNode }): React.ReactNode {
  const f = node.format || 0
  let text: React.ReactNode = node.text
  if (f & CODE) text = <code>{text}</code>
  if (f & SUBSCRIPT) text = <sub>{text}</sub>
  if (f & SUPERSCRIPT) text = <sup>{text}</sup>
  if (f & STRIKE) text = <s>{text}</s>
  if (f & UNDERLINE) text = <u>{text}</u>
  if (f & ITALIC) text = <em>{text}</em>
  if (f & BOLD) text = <strong>{text}</strong>

  const color = styleValue(node.style, 'color')
  const backgroundColor = styleValue(node.style, 'background-color')
  const fontSize = styleValue(node.style, 'font-size')
  if ((color && !isPlainBlack(color)) || backgroundColor || fontSize) {
    text = (
      <span style={{ color: isPlainBlack(color) ? undefined : color, backgroundColor, fontSize }}>{text}</span>
    )
  }
  return text
}

const hasSize = (n: LexicalNode) => n?.type === 'text' && Boolean(n?.$?.fontSize)

interface RichTextProps {
  data: unknown
  className?: string
  /** Render CMS h1s as h2 so each page keeps a single top-level heading. */
  demoteHeadings?: boolean
  /** Class-name prefix of the template rendering it. */
  prefix?: string
}

type NodesToJSX = (args: { nodes: LexicalNode[] }) => React.ReactNode[]
type ConverterArgs = { node: LexicalNode; nodesToJSX: NodesToJSX }

export default function RichText({ data, className = '', demoteHeadings = true, prefix = 'ed' }: RichTextProps) {
  if (!hasRichText(data)) return null

  const converters = ({ defaultConverters }: { defaultConverters: Record<string, unknown> }) => ({
    ...defaultConverters,
    text: renderText,
    heading: ({ node, nodesToJSX }: ConverterArgs) => {
      const Tag = (demoteHeadings && node.tag === 'h1' ? 'h2' : node.tag) as 'h2'
      const level = `${prefix}-h ${prefix}-h--${node.tag}`
      const children = node.children || []

      // "Title ⏎ smaller line" inside one heading becomes a title plus a subheading.
      const split = children.findIndex(hasSize)
      const lead = split > 0 ? children.slice(0, split) : []
      if (lead.some((n) => n.text?.trim())) {
        return (
          <>
            <Tag className={level}>{nodesToJSX({ nodes: lead.filter((n) => n.type !== 'linebreak') })}</Tag>
            <p className={`${prefix}-subheading`}>{nodesToJSX({ nodes: children.slice(split) })}</p>
          </>
        )
      }
      return <Tag className={level}>{nodesToJSX({ nodes: children })}</Tag>
    },
    paragraph: ({ node, nodesToJSX }: ConverterArgs) => {
      if (!node.children?.length) return null
      return <p>{nodesToJSX({ nodes: node.children })}</p>
    },
    'custom-paragraph': ({ node, nodesToJSX }: ConverterArgs) => {
      if (!node.children?.length) return null
      const backgroundColor = styleValue(node.style, 'background-color')
      return <p style={backgroundColor ? { backgroundColor } : undefined}>{nodesToJSX({ nodes: node.children })}</p>
    },
    youtube: ({ node }: ConverterArgs) => (
      <iframe
        className={`${prefix}-embed`}
        src={`https://www.youtube-nocookie.com/embed/${node.id}?rel=0`}
        title="YouTube video"
        loading="lazy"
        allowFullScreen
      />
    ),
    vimeo: ({ node }: ConverterArgs) => (
      <iframe
        className={`${prefix}-embed`}
        src={`https://player.vimeo.com/video/${node.id}`}
        title="Vimeo video"
        loading="lazy"
        allowFullScreen
      />
    ),
  })

  return (
    <div className={`${prefix}-rich ${className}`}>
      <PayloadRichText
        data={data as SerializedEditorState}
        converters={converters as never}
        disableContainer
      />
    </div>
  )
}
