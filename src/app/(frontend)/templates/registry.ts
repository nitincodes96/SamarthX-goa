import { cache } from 'react'
import { effectiveTemplateOf, type TemplateSlug } from '@/templates/catalog'
import type { SiteTemplate } from './types'
import { getTemplateSettings } from './settings'
import template01 from './template-01'
import template02 from './template-02'
import template03 from './template-03'
import template04 from './template-04'
import template05 from './template-05'
import template06 from './template-06'
import template07 from './template-07'
import template08 from './template-08'
import template09 from './template-09'
import template10 from './template-10'

/** Frontend bundle of every template in `src/templates/catalog.ts`, by slug. */
const templates: Record<TemplateSlug, SiteTemplate> = {
  'template-01': template01,
  'template-02': template02,
  'template-03': template03,
  'template-04': template04,
  'template-05': template05,
  'template-06': template06,
  'template-07': template07,
  'template-08': template08,
  'template-09': template09,
  'template-10': template10,
}

/** The template chosen in the "Website Template" global, if still allowed, else the default one. */
export const getActiveTemplate = cache(async (): Promise<SiteTemplate> => {
  const settings = await getTemplateSettings()
  return templates[effectiveTemplateOf(settings)]
})
