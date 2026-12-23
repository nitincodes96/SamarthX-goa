// Server only: queries Payload directly. Never import from a 'use client' file.
import { cache } from 'react'
import { getPayload } from 'payload'
import config from '@/payload.config'
import type { Form, Media, Page } from '@/payload-types'

/** Server-side CMS reads shared by every template. */

/** The form of a contact section: the populated document, or fetched by id. */
export async function resolveForm(form: unknown): Promise<Form | null> {
  if (!form) return null
  if (typeof form === 'object') return form as Form
  const payload = await getPayload({ config })
  return (await payload.findByID({
    collection: 'forms',
    id: form as string | number,
    depth: 1,
    disableErrors: true,
  })) as Form | null
}

/** A published page by slug, read once per request. */
export const getPublishedPage = cache(async (slug: string): Promise<Page | null> => {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug }, status: { equals: 'published' } },
    limit: 1,
    depth: 2,
  })
  return docs[0] || null
})

/** One document of a Document List block, with its file resolved. */
export interface CmsDocument {
  id: string
  title: string
  description: string | null
  badge: string | null
  icon: string | null
  file: {
    url: string
    filename: string
    mimeType: string | null
    filesize: number | null
    /** When the file was uploaded; the CMS has no separate publication date. */
    uploadedAt: string | null
  } | null
}

type DocumentListBlock = Extract<NonNullable<Page['layout']>[number], { blockType: 'documentList' }>

/** The documents of a Document List block, in the editor's order. */
export function documentsOf(block: Pick<DocumentListBlock, 'documents'>): CmsDocument[] {
  return (block.documents || []).map((doc, i) => {
    const media = typeof doc.file === 'object' && doc.file ? (doc.file as Media) : null
    return {
      id: doc.id || String(i),
      title: doc.title,
      description: doc.description?.trim() || null,
      badge: doc.badge?.trim() || null,
      icon: doc.icon || null,
      file: media?.url
        ? {
            url: media.url,
            filename: media.filename || `${doc.title}.pdf`,
            mimeType: media.mimeType || null,
            filesize: media.filesize ?? null,
            uploadedAt: media.createdAt || null,
          }
        : null,
    }
  })
}

/** Every document on a page's Document List blocks, e.g. the circulars page. */
export async function getPageDocuments(slug: string): Promise<CmsDocument[]> {
  const page = await getPublishedPage(slug)
  return (page?.layout || []).flatMap((block) =>
    block.blockType === 'documentList' ? documentsOf(block) : [],
  )
}
