import { cache } from 'react'
import { DEFAULT_TEMPLATE, isTemplateSlug, type TemplateSlug } from '@/templates/catalog'
import type { SiteTemplate } from './types'
import { getTemplateSettings } from './settings'
import template01 from './template-01'
import template02 from './template-02'
import template03 from './template-03'

/** Frontend bundle of every template in `src/templates/catalog.ts`, by slug. */
const templates: Record<TemplateSlug, SiteTemplate> = {
  'template-01': template01,
  'template-02': template02,
  'template-03': template03,
}

/** The template chosen in the "Website Template" global, or the default one. */
export const getActiveTemplate = cache(async (): Promise<SiteTemplate> => {
  const settings = await getTemplateSettings()
  const slug = isTemplateSlug(settings?.activeTemplate) ? settings.activeTemplate : DEFAULT_TEMPLATE
  return templates[slug]
})
