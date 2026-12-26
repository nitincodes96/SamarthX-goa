import type { FieldAccess, GlobalBeforeChangeHook, GlobalConfig, UploadFieldSingleValidation } from 'payload'
import { ValidationError } from 'payload'
import { adminFieldAccess, hiddenUnlessSchoolAdmin, isAdmin, isSchoolAdmin, publicAccess, schoolAdminAccess } from '../access/roles'
import {
  allowedTemplatesOf,
  DEFAULT_TEMPLATE,
  effectiveTemplateOf,
  isTemplateSlug,
  TEMPLATES,
  type TemplatePolicy,
} from '../templates/catalog'

export const TEMPLATE_SETTINGS_SLUG = 'template-settings'

const SVG_MIME = 'image/svg+xml'

const OPTIONS = TEMPLATES.map(({ label, value }) => ({ label, value }))

const labelOf = (slug: string) => TEMPLATES.find((t) => t.value === slug)?.label || slug

/**
 * Super admins can always pick the active template. Department admins only
 * while switching is on (the list itself is limited by `filterOptions` and
 * checked again in `enforcePolicy`).
 */
const canChooseTemplate: FieldAccess = async ({ req }) => {
  const { user } = req
  if (isAdmin(user)) return true
  if (!isSchoolAdmin(user)) return false

  // Always the saved flag: form data sent while editing may not carry it.
  const settings = await req.payload.findGlobal({ slug: TEMPLATE_SETTINGS_SLUG as any, depth: 0, req })
  return Boolean((settings as any)?.allowTemplateSwitching)
}

const policyError = (path: string, message: string) => new ValidationError({ errors: [{ message, path }] })

/**
 * Server-side rules for every update (admin panel, REST, GraphQL):
 * - only super admins change the mode and the allowed list;
 * - nothing moves the active template on its own: turning switching off keeps it;
 * - while switching is on, the active template must be one of the allowed ones;
 * - department admins may change it only while switching is on.
 */
const enforcePolicy: GlobalBeforeChangeHook = ({ data, originalDoc, req: { user } }) => {
  const stored = (originalDoc || {}) as TemplatePolicy
  const superAdmin = isAdmin(user)

  if (!superAdmin) {
    data.allowTemplateSwitching = stored.allowTemplateSwitching ?? false
    data.allowedTemplates = stored.allowedTemplates ?? []
  }

  const switching = Boolean(data.allowTemplateSwitching)
  const listed = (data.allowedTemplates || []).filter(isTemplateSlug)
  const requested = isTemplateSlug(data.activeTemplate) ? data.activeTemplate : effectiveTemplateOf(stored)

  if (!superAdmin && !switching) {
    data.activeTemplate = effectiveTemplateOf(stored)
    return data
  }

  if (switching) {
    if (superAdmin && !listed.length) {
      throw policyError('allowedTemplates', 'Choose at least one template the department may use.')
    }
    if (!listed.includes(requested)) {
      throw policyError(
        'activeTemplate',
        superAdmin
          ? `${labelOf(requested)} is active but not ticked. Tick it, or choose an allowed active template.`
          : `${labelOf(requested)} is not available for this department.`,
      )
    }
  }

  data.allowedTemplates = listed
  data.activeTemplate = requested
  return data
}

/** Only SVG files may replace the template 01 hero illustration. */
const svgOnly: UploadFieldSingleValidation = async (value, { req }) => {
  if (!value) return true
  const media: any =
    typeof value === 'object'
      ? value
      : await req.payload.findByID({
          collection: 'media',
          id: value as number | string,
          depth: 0,
          disableErrors: true,
          req,
        })
  if (!media) return 'The selected file no longer exists.'
  const isSvg = media.mimeType === SVG_MIME || /\.svg$/i.test(media.filename || '')
  return isSvg || 'Only SVG files can be used for this illustration.'
}

export const TemplateSettings: GlobalConfig = {
  slug: TEMPLATE_SETTINGS_SLUG,
  label: 'Website Template',
  lockDocuments: false,
  admin: {
    description:
      'Choose how the website looks. Every template shows the same content with a different layout and design.',
    hidden: hiddenUnlessSchoolAdmin,
  },
  access: {
    read: publicAccess,
    update: schoolAdminAccess,
  },
  hooks: {
    beforeChange: [enforcePolicy],
  },
  fields: [
    {
      name: 'allowTemplateSwitching',
      type: 'checkbox',
      label: 'Allow template switching',
      defaultValue: false,
      access: {
        update: adminFieldAccess,
      },
      admin: {
        components: {
          Field: '@/components/admin/SuperAdminOnlyCheckbox#default',
        },
        description:
          'Super Admin only. Off: the active template is locked for the Admin. On: the Admin can switch between the allowed templates.',
      },
    },
    {
      name: 'allowedTemplates',
      type: 'select',
      label: 'Allowed templates',
      hasMany: true,
      options: OPTIONS,
      access: {
        update: adminFieldAccess,
      },
      admin: {
        condition: (data) => Boolean(data?.allowTemplateSwitching),
        components: {
          Field: '@/components/admin/TemplateCheckboxesField#default',
        },
        description:
          'Super Admin only. The templates this department’s Admin may switch between. The active template must stay ticked.',
      },
    },
    {
      name: 'templateLiveSync',
      type: 'ui',
      admin: {
        components: {
          Field: '@/components/admin/TemplateLiveSync#default',
        },
      },
    },
    {
      name: 'activeTemplate',
      type: 'select',
      label: 'Active template',
      required: true,
      defaultValue: DEFAULT_TEMPLATE,
      options: OPTIONS,
      access: {
        update: canChooseTemplate,
      },
      filterOptions: ({ options, data, req: { user } }) => {
        const policy = data as TemplatePolicy
        const shown: string[] =
          isAdmin(user) || policy?.allowTemplateSwitching ? allowedTemplatesOf(policy) : [effectiveTemplateOf(policy)]
        return options.filter((o) => shown.includes(typeof o === 'string' ? o : o.value))
      },
      admin: {
        description:
          'The design the website uses now. While switching is on, only the allowed templates are listed; while it is off, only the Super Admin can change it.',
      },
    },
    {
      type: 'group',
      name: 'template01',
      label: 'Editorial',
      admin: {
        condition: (data) => effectiveTemplateOf(data as TemplatePolicy) === 'template-01',
      },
      fields: [
        {
          name: 'heroIllustration',
          type: 'upload',
          relationTo: 'media',
          label: 'Hero illustration (SVG only)',
          filterOptions: {
            mimeType: { equals: SVG_MIME },
          },
          validate: svgOnly,
          admin: {
            description:
              'Leave empty to use the built-in campus illustration. To replace it, upload an .svg file; other image formats are not accepted.',
          },
        },
      ],
    },
  ],
}
