import type { CollectionConfig } from 'payload'
import { editorAccess, schoolAdminAccess } from '../access/roles'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
    create: editorAccess,
    update: editorAccess,
    delete: schoolAdminAccess,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
  upload: true,
}
