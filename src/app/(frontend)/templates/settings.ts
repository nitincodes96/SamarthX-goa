import { cache } from 'react'
import { getPayload } from 'payload'
import config from '@/payload.config'
import { TEMPLATE_SETTINGS_SLUG } from '@/globals/TemplateSettings'
import type { TemplateSetting } from '@/payload-types'

/**
 * The "Website Template" global, read once per request. Returns null when it
 * cannot be read (e.g. before its migration has run), so the site falls back
 * to the default template instead of failing.
 */
export const getTemplateSettings = cache(async (): Promise<TemplateSetting | null> => {
  try {
    const payload = await getPayload({ config })
    return (await payload.findGlobal({ slug: TEMPLATE_SETTINGS_SLUG as any, depth: 1 })) as TemplateSetting
  } catch {
    return null
  }
})
