import type { Payload, PayloadRequest, Plugin } from 'payload'

const KEY = 'site-last-updated'

/** Accounts and visitor submissions: changing these does not change the website. */
const NOT_CONTENT = ['users', 'resumes', 'job-applications', 'form-submissions']

async function stamp({ payload }: PayloadRequest) {
  try {
    await payload.kv.set(KEY, new Date().toISOString())
  } catch (err) {
    // Never fail an editor's save because of the date.
    payload.logger.error({ err, msg: 'Could not record the last updated date' })
  }
}

/** Records the time of every create, update and delete of website content, settings and the template. */
export const lastUpdatedPlugin: Plugin = (config) => ({
  ...config,
  collections: config.collections?.map((collection) =>
    NOT_CONTENT.includes(collection.slug)
      ? collection
      : {
          ...collection,
          hooks: {
            ...collection.hooks,
            afterChange: [...(collection.hooks?.afterChange || []), ({ req }) => stamp(req)],
            afterDelete: [...(collection.hooks?.afterDelete || []), ({ req }) => stamp(req)],
          },
        },
  ),
  globals: config.globals?.map((global) => ({
    ...global,
    hooks: {
      ...global.hooks,
      afterChange: [...(global.hooks?.afterChange || []), ({ req }) => stamp(req)],
    },
  })),
})

/** When the website last changed. Before the first recorded change, the newest `updatedAt` is used. */
export async function getLastUpdated(payload: Payload): Promise<string | undefined> {
  const stored = await payload.kv.get(KEY)
  if (typeof stored === 'string') return stored

  const collections = ['pages', 'news', 'blogs', 'team-page', 'media', 'forms'] as const
  const globals = ['site-settings', 'header', 'footer', 'template-settings'] as const
  const dates = await Promise.all([
    ...collections.map(async (collection) => {
      const { docs } = await payload.find({
        collection,
        sort: '-updatedAt',
        limit: 1,
        depth: 0,
        pagination: false,
        select: { updatedAt: true },
      })
      return docs[0]?.updatedAt
    }),
    ...globals.map(async (slug) => (await payload.findGlobal({ slug, depth: 0 })).updatedAt),
  ])
  return dates
    .filter((date): date is string => Boolean(date))
    .sort()
    .at(-1)
}
