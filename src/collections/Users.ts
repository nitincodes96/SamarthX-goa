import type { Access, CollectionBeforeChangeHook, CollectionBeforeDeleteHook, CollectionConfig } from 'payload'
import { Forbidden, ValidationError } from 'payload'
import {
  DEPARTMENT_ASSIGNABLE_ROLES,
  hiddenUnlessSchoolAdmin,
  isAdmin,
  isDepartmentAdminOnly,
  isManagedByDepartmentAdmin,
  isSchoolAdmin,
  roles,
  schoolAdminFieldAccess,
  type Role,
} from '../access/roles'

const sameId = (a: unknown, b: unknown) => a != null && b != null && String(a) === String(b)

/** Super admins and department admins see every account of the site; everyone else only their own. */
const readUsers: Access = ({ req: { user } }) => {
  if (!user) return false
  if (isSchoolAdmin(user)) return true
  return { id: { equals: user.id } }
}

/** Department admins may edit accounts they manage (checked in `guardChanges`); everyone else only their own. */
const updateUsers: Access = ({ req: { user } }) => {
  if (!user) return false
  if (isSchoolAdmin(user)) return true
  return { id: { equals: user.id } }
}

/** `viewer` is the default and only means "no other role", so it is dropped when another role is given. */
function normaliseRoles(value: unknown): Role[] {
  const list = (Array.isArray(value) ? value : []).filter((r): r is Role => roles.some((o) => o.value === r))
  const unique = [...new Set(list)]
  const withoutViewer = unique.filter((r) => r !== 'viewer')
  return withoutViewer.length ? withoutViewer : ['viewer']
}

const rolesError = (message: string) => new ValidationError({ errors: [{ message, path: 'roles' }] })

/**
 * Who may give which role, enforced on every create and update (admin panel,
 * REST, GraphQL). Department admins manage Content Editors and Viewers only,
 * never other admins, and never their own roles.
 */
const guardChanges: CollectionBeforeChangeHook = ({ data, originalDoc, operation, req: { user } }) => {
  if (!user) return data
  const editingSelf = operation === 'update' && sameId(originalDoc?.id, user.id)
  const requested = data.roles === undefined ? undefined : normaliseRoles(data.roles)

  if (isAdmin(user)) {
    if (requested) {
      if (editingSelf && !requested.includes('super_admin')) {
        throw rolesError('You cannot remove the Super Admin role from your own account.')
      }
      data.roles = requested
    }
    return data
  }

  if (isDepartmentAdminOnly(user)) {
    if (operation === 'update' && !editingSelf && !isManagedByDepartmentAdmin(originalDoc)) {
      throw new Forbidden()
    }
    if (editingSelf) {
      data.roles = originalDoc?.roles
      return data
    }
    const next = requested ?? (operation === 'create' ? ['content_editor'] : undefined)
    if (next && next.some((r) => !DEPARTMENT_ASSIGNABLE_ROLES.includes(r))) {
      throw rolesError('Admins can only give the Content Editor or Viewer role.')
    }
    if (next) data.roles = next
    return data
  }

  // Content editors and viewers can edit their own name, email and password only.
  if (operation === 'create') throw new Forbidden()
  data.roles = originalDoc?.roles
  return data
}

const guardDelete: CollectionBeforeDeleteHook = async ({ id, req }) => {
  const { user } = req
  if (!user || isAdmin(user)) return
  if (!isDepartmentAdminOnly(user) || sameId(id, user.id)) throw new Forbidden()
  const target = await req.payload.findByID({ collection: 'users', id, depth: 0, req, disableErrors: true })
  if (!target || !isManagedByDepartmentAdmin(target)) throw new Forbidden()
}

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    group: 'Admin',
    defaultColumns: ['email', 'firstName', 'lastName', 'roles'],
    hidden: hiddenUnlessSchoolAdmin,
  },
  auth: true,
  access: {
    read: readUsers,
    create: ({ req: { user } }) => isSchoolAdmin(user),
    update: updateUsers,
    delete: ({ req: { user } }) => isSchoolAdmin(user),
  },
  hooks: {
    beforeChange: [guardChanges],
    beforeDelete: [guardDelete],
  },
  fields: [
    {
      name: 'firstName',
      type: 'text',
    },
    {
      name: 'lastName',
      type: 'text',
    },
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      defaultValue: ['viewer'],
      options: roles,
      required: true,
      saveToJWT: true,
      access: {
        create: schoolAdminFieldAccess,
        update: schoolAdminFieldAccess,
      },
      filterOptions: ({ options, req: { user } }) =>
        isAdmin(user)
          ? options
          : options.filter((o) => DEPARTMENT_ASSIGNABLE_ROLES.includes((typeof o === 'string' ? o : o.value) as Role)),
      admin: {
        description:
          'Super Admin: whole platform. Admin: this department’s content, users and allowed templates. Content Editor: website content only.',
      },
    },
  ],
}
