export const TEMPLATES = [
  { label: 'Template: Editorial', value: 'template-01' },
  { label: 'Template: Institutional', value: 'template-02' },
  { label: 'Template: Modern', value: 'template-03' },
  { label: 'Template: Hearth', value: 'template-04' },
  { label: 'Template: Nexora', value: 'template-05' },
  { label: 'Template: Lumina', value: 'template-06' },
  { label: 'Template: EduVance', value: 'template-07' },
  { label: 'Template: Heritage', value: 'template-08' },
  { label: 'Template: Prestige', value: 'template-09' },
  { label: 'Template: Bloom', value: 'template-10' },
] as const

export type TemplateSlug = (typeof TEMPLATES)[number]['value']

export const DEFAULT_TEMPLATE: TemplateSlug = 'template-01'

export function isTemplateSlug(value: unknown): value is TemplateSlug {
  return TEMPLATES.some((template) => template.value === value)
}

export interface TemplatePolicy {
  allowTemplateSwitching?: boolean | null
  allowedTemplates?: readonly (string | null | undefined)[] | null
  activeTemplate?: string | null
}

/** The template the site shows: the active one, or the catalogue default when unset. */
export function effectiveTemplateOf(policy: TemplatePolicy | null | undefined): TemplateSlug {
  return isTemplateSlug(policy?.activeTemplate) ? policy.activeTemplate : DEFAULT_TEMPLATE
}

/** The super admin's list while switching is on; every template while it is off. */
export function allowedTemplatesOf(policy: TemplatePolicy | null | undefined): TemplateSlug[] {
  if (!policy?.allowTemplateSwitching) return TEMPLATES.map((t) => t.value)
  return [...new Set((policy.allowedTemplates || []).filter(isTemplateSlug))]
}
