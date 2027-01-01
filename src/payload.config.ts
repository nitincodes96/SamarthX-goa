import { postgresAdapter } from '@payloadcms/db-postgres'
import { fields as formFields, formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import {
  AlignFeature,
  lexicalEditor,
  EXPERIMENTAL_TableFeature,
  TextStateFeature,
} from '@payloadcms/richtext-lexical'
import { HighlightColorFeature, TextColorFeature } from 'payloadcms-lexical-ext'
import path from 'path'
import { buildConfig, type Block, type Field } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { News } from './collections/News'
import { Blogs } from './collections/Blogs'
import { TeamPage } from './collections/TeamPage'
import { Resumes } from './collections/Resumes'
import { JobApplications } from './collections/JobApplications'
import { SiteSettings } from './globals/SiteSettings'
import { Header } from './globals/Header'
import { Footer } from './globals/Footer'
import { TemplateSettings } from './globals/TemplateSettings'
import { editorAccess, schoolAdminAccess } from './access/roles'
import { lastUpdatedPlugin } from './lib/lastUpdated'

// The form builder only offers a placeholder on select fields. Add one, as a
// full-width row above "Required", to the other fields that can show it.
function withPlaceholder(block: Block): Block {
  const placeholder: Field = { name: 'placeholder', type: 'text', label: 'Placeholder' }
  const fields = [...block.fields]
  const at = fields.findIndex((field) => 'name' in field && field.name === 'required')
  fields.splice(at === -1 ? fields.length : at, 0, { type: 'row', fields: [placeholder] })
  return { ...block, fields }
}

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const databaseUrl = process.env.CMS_DATABASE_URL || ''

// Local Postgres usually has no SSL support; any other host must use SSL
function isLocalDatabase(value: string): boolean {
  try {
    return ['localhost', '127.0.0.1', '[::1]'].includes(new URL(value).hostname)
  } catch {
    return false
  }
}

function maskDatabaseUrl(value: string): string {
  if (!value) return '<empty>'

  try {
    const parsed = new URL(value)
    const user = parsed.username || '<user>'
    const host = parsed.hostname || '<host>'
    const port = parsed.port || '<port>'
    const dbName = parsed.pathname?.replace(/^\//, '') || '<db>'
    return `${parsed.protocol}//${user}:***@${host}:${port}/${dbName}`
  } catch {
    return '<invalid-url>'
  }
}

export default buildConfig({
  onInit: async (payload) => {
    payload.logger.info('[DB] Payload initialized')
    payload.logger.info(`[DB] CMS_DATABASE_URL=${maskDatabaseUrl(databaseUrl)}`)
  },
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      beforeDashboard: ['@/components/admin/RoleDashboardIntro#default'],
      afterDashboard: ['@/components/admin/ApplicationsDashboardGate#default'],
    },
  },
  collections: [Users, Media, Pages, News, Blogs, TeamPage, Resumes, JobApplications],
  globals: [SiteSettings, Header, Footer, TemplateSettings],
  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [
      ...defaultFeatures,
      AlignFeature(),
      TextStateFeature({
        state: {
          fontSize: {
            sm: { label: 'Small', css: { 'font-size': '0.875rem' } },
            base: { label: 'Normal', css: { 'font-size': '1rem' } },
            lg: { label: 'Large', css: { 'font-size': '1.125rem' } },
            xl: { label: 'XL', css: { 'font-size': '1.25rem' } },
            '2xl': { label: '2XL', css: { 'font-size': '1.5rem' } },
          },
        },
      }),
      TextColorFeature(),
      HighlightColorFeature(),
      EXPERIMENTAL_TableFeature(),
    ],
  }),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: databaseUrl,
      ssl: isLocalDatabase(databaseUrl)
        ? false
        : {
            ca: process.env.DB_SSL_CA,
            // Env vars are strings; pg expects a boolean here
            rejectUnauthorized: process.env.DB_SSL_FLAG !== 'false',
          },
    },
    push: false,
  }),
  sharp,
  plugins: [
    formBuilderPlugin({
      redirectRelationships: ['pages'],
      fields: {
        resumeUpload: {
          slug: 'resumeUpload',
          labels: {
            singular: 'Resume Upload',
            plural: 'Resume Upload Fields',
          },
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'name',
                  type: 'text',
                  label: 'Name (lowercase, no special characters)',
                  required: true,
                  admin: {
                    width: '50%',
                  },
                },
                {
                  name: 'label',
                  type: 'text',
                  label: 'Label',
                  localized: true,
                  admin: {
                    width: '50%',
                  },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'accept',
                  type: 'text',
                  label: 'Accepted MIME Types',
                  defaultValue: 'application/pdf',
                  admin: {
                    width: '50%',
                    description: 'Comma-separated list, e.g. application/pdf,image/*',
                  },
                },
                {
                  name: 'maxSizeMB',
                  type: 'number',
                  label: 'Max File Size (MB)',
                  defaultValue: 5,
                  min: 1,
                  max: 20,
                  admin: {
                    width: '50%',
                  },
                },
              ],
            },
            {
              name: 'helperText',
              type: 'text',
              label: 'Helper Text',
              defaultValue: 'Only PDF files accepted. Maximum size: 5 MB.',
            },
            {
              name: 'required',
              type: 'checkbox',
              label: 'Required',
              defaultValue: true,
            },
          ],
        } as any,
        payment: false,
        text: withPlaceholder(formFields.text as Block),
        textarea: withPlaceholder(formFields.textarea as Block),
        email: withPlaceholder(formFields.email as Block),
        number: withPlaceholder(formFields.number as Block),
      },
      formOverrides: {
        fields: ({ defaultFields }) => {
          return defaultFields.map((field) => {
            if ('name' in field && field.name === 'title') {
              return {
                ...field,
                required: false,
              }
            }

            return field
          })
        },
        access: {
          create: editorAccess,
          update: editorAccess,
          delete: schoolAdminAccess,
        },
        admin: {
          hidden: true,
        },
      },
      formSubmissionOverrides: {
        access: {
          read: schoolAdminAccess,
          delete: schoolAdminAccess,
        },
        admin: {
          hidden: true,
        },
      },
    }),
    // Last, so it also covers the collections the plugins above add.
    lastUpdatedPlugin,
  ],
})
