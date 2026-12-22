import React from 'react'
import { RichText as PayloadRichText } from '@payloadcms/richtext-lexical/react'

const BOLD = 1
const ITALIC = 2
const STRIKE = 4
const UNDERLINE = 8
const CODE = 16
const SUBSCRIPT = 32
const SUPERSCRIPT = 64

export function hasRichText(data: any): boolean {
  return Boolean(data?.root?.children?.some((n: any) => n?.children?.length || n?.type !== 'paragraph'))
}

const styleValue = (style: string | undefined, prop: string) =>
  style?.match(new RegExp(`(?:^|;)\\s*${prop}:\\s*([^;]+)`))?.[1]?.trim()

// Pure black is the editor's "default" swatch; let it follow the theme ink.
const isPlainBlack = (color?: string) => /^(#000(000)?|black|rgb\(0,\s*0,\s*0\))$/i.test(color || '')

function renderText({ node }: any): React.ReactNode {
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

const hasSize = (n: any) => n?.type === 'text' && Boolean(n?.$?.fontSize)

interface EditorialRichTextProps {
  data: any
  className?: string
  /** Render CMS h1s as h2 so each page keeps a single top-level heading. */
  demoteHeadings?: boolean
}

export default function EditorialRichText({ data, className = '', demoteHeadings = true }: EditorialRichTextProps) {
  if (!hasRichText(data)) return null

  const converters = ({ defaultConverters }: any) => ({
    ...defaultConverters,
    text: renderText,
    heading: ({ node, nodesToJSX }: any) => {
      const Tag = (demoteHeadings && node.tag === 'h1' ? 'h2' : node.tag) as 'h2'
      const level = `ed-h ed-h--${node.tag}`
      const children: any[] = node.children || []

      // "Title ⏎ smaller line" inside one heading becomes a title plus a subheading.
      const split = children.findIndex(hasSize)
      const lead = split > 0 ? children.slice(0, split) : []
      if (lead.some((n) => n.text?.trim())) {
        return (
          <>
            <Tag className={level}>{nodesToJSX({ nodes: lead.filter((n) => n.type !== 'linebreak') })}</Tag>
            <p className="ed-subheading">{nodesToJSX({ nodes: children.slice(split) })}</p>
          </>
        )
      }
      return <Tag className={level}>{nodesToJSX({ nodes: children })}</Tag>
    },
    paragraph: ({ node, nodesToJSX }: any) => {
      if (!node.children?.length) return null
      return <p>{nodesToJSX({ nodes: node.children })}</p>
    },
    'custom-paragraph': ({ node, nodesToJSX }: any) => {
      if (!node.children?.length) return null
      const backgroundColor = styleValue(node.style, 'background-color')
      return <p style={backgroundColor ? { backgroundColor } : undefined}>{nodesToJSX({ nodes: node.children })}</p>
    },
    youtube: ({ node }: any) => (
      <iframe
        className="ed-embed"
        src={`https://www.youtube-nocookie.com/embed/${node.id}?rel=0`}
        title="YouTube video"
        loading="lazy"
        allowFullScreen
      />
    ),
    vimeo: ({ node }: any) => (
      <iframe
        className="ed-embed"
        src={`https://player.vimeo.com/video/${node.id}`}
        title="Vimeo video"
        loading="lazy"
        allowFullScreen
      />
    ),
  })

  return (
    <div className={`ed-rich ${className}`}>
      <PayloadRichText data={data} converters={converters} disableContainer />
    </div>
  )
}
