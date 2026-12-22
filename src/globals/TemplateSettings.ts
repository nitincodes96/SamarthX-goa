import type { FieldAccess, GlobalConfig, UploadFieldSingleValidation } from 'payload'
import { adminFieldAccess, isAdmin, isSchoolAdmin, publicAccess, schoolAdminAccess } from '../access/roles'
import { DEFAULT_TEMPLATE, TEMPLATES } from '../templates/catalog'

export const TEMPLATE_SETTINGS_SLUG = 'template-settings'

const SVG_MIME = 'image/svg+xml'

/**
 * Super admins can always pick the template. School admins can only while a
 * super admin has turned "Allow template switching" on for this site.
 */
const canChooseTemplate: FieldAccess = async ({ req, doc }) => {
  const { user } = req
  if (isAdmin(user)) return true
  if (!isSchoolAdmin(user)) return false

  // `doc` is missing when the admin panel computes permissions, so read the stored flag.
  const settings =
    doc ?? (await req.payload.findGlobal({ slug: TEMPLATE_SETTINGS_SLUG as any, depth: 0, req }))
  return Boolean((settings as any)?.allowTemplateSwitching)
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
    hidden: ({ user }) => !isSchoolAdmin(user),
  },
  access: {
    read: publicAccess,
    update: schoolAdminAccess,
  },
  hooks: {
    beforeChange: [
      // Server-side guard for the same rule as `canChooseTemplate`, checked
      // against the stored flag so it cannot be bypassed in the same request.
      ({ data, originalDoc, req: { user } }) => {
        if (!user || isAdmin(user)) return data
        if (!originalDoc?.allowTemplateSwitching) {
          data.activeTemplate = originalDoc?.activeTemplate || DEFAULT_TEMPLATE
        }
        return data
      },
    ],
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
        description:
          'Super admin only. When on, school admins of this department can change the active template.',
      },
    },
    {
      name: 'activeTemplate',
      type: 'select',
      label: 'Active template',
      required: true,
      defaultValue: DEFAULT_TEMPLATE,
      options: TEMPLATES.map(({ label, value }) => ({ label, value })),
      access: {
        update: canChooseTemplate,
      },
      admin: {
        description:
          'The design used across the website. Locked unless a super admin has allowed template switching.',
      },
    },
    {
      type: 'group',
      name: 'template01',
      label: 'Template 01 — Editorial',
      admin: {
        condition: (data) => (data?.activeTemplate || DEFAULT_TEMPLATE) === 'template-01',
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
