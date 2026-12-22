import { getPayload } from 'payload'
import type { Where } from 'payload'
import config from '@/payload.config'

export interface Article {
  id: string
  title: string
  excerpt?: string | null
  image?: unknown
  category?: string | null
  readTime?: string | null
  date?: string | null
  url?: string | null
}

/** Articles for a news or blog block: entered by hand, or queried from the collection. */
export async function getArticles(collection: 'news' | 'blogs', block: any): Promise<Article[]> {
  if (block.entryType !== 'collection') {
    return (block.articles || []).map((a: any, i: number) => ({ ...a, id: a.id || String(i) }))
  }

  const source = block.collectionSource || {}
  const where: Where = { status: { equals: 'published' } }
  if (source.featuredOnly) where.isFeatured = { equals: true }
  if (source.category?.trim()) where.category = { equals: source.category.trim() }

  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection,
    where,
    limit: source.limit > 0 ? source.limit : 6,
    sort: source.sortBy === 'oldest' ? 'publishedDate' : '-publishedDate',
    depth: 1,
    overrideAccess: false,
  })

  return docs.map((doc: any) => ({
    id: String(doc.id),
    title: doc.title,
    excerpt: doc.excerpt,
    image: doc.featuredImage,
    category: doc.category,
    readTime: doc.readTime,
    date: doc.publishedDate,
    url: doc.slug ? `/${collection}/${doc.slug}` : null,
  }))
}
