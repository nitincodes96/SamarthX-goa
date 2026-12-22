export const TEMPLATES = [{ label: 'Template 01 — Editorial', value: 'template-01' }] as const

export type TemplateSlug = (typeof TEMPLATES)[number]['value']

export const DEFAULT_TEMPLATE: TemplateSlug = 'template-01'

export function isTemplateSlug(value: unknown): value is TemplateSlug {
  return TEMPLATES.some((template) => template.value === value)
}
