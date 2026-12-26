import type { Access, FieldAccess } from 'payload'

export type Role = 'super_admin' | 'school_admin' | 'content_editor' | 'viewer'

export const roles: { label: string; value: Role }[] = [
  { label: 'Super Admin', value: 'super_admin' },
  { label: 'Admin (department)', value: 'school_admin' },
  { label: 'Content Editor', value: 'content_editor' },
  { label: 'Viewer', value: 'viewer' },
]

/** Roles a department admin may give to the users they manage. */
export const DEPARTMENT_ASSIGNABLE_ROLES: Role[] = ['content_editor', 'viewer']

/** Roles only a super admin may give or take away. */
export const PRIVILEGED_ROLES: Role[] = ['super_admin', 'school_admin']

export function hasRole(user: any, role: Role[]): boolean {
  if (!Array.isArray(user?.roles)) return false
  return user.roles.some((r: string) => role.includes(r as Role))
}

/** Super admin only. */
export const isAdmin = (user: any): boolean => hasRole(user, ['super_admin'])

/** Super admin or department admin. */
export const isSchoolAdmin = (user: any): boolean => hasRole(user, ['super_admin', 'school_admin'])

/** Anyone who may manage website content. */
export const isEditor = (user: any): boolean =>
  hasRole(user, ['super_admin', 'school_admin', 'content_editor'])

/** A department admin who is not also a super admin. */
export const isDepartmentAdminOnly = (user: any): boolean => !isAdmin(user) && hasRole(user, ['school_admin'])

/** True when every role of the target user is one a department admin may manage. */
export const isManagedByDepartmentAdmin = (target: any): boolean => !hasRole(target, PRIVILEGED_ROLES)

export const isLoggedIn = (user: any): boolean => Boolean(user)

// Collection-level access helpers
export const adminAccess: Access = ({ req: { user } }) => isAdmin(user)

export const schoolAdminAccess: Access = ({ req: { user } }) => isSchoolAdmin(user)

export const editorAccess: Access = ({ req: { user } }) => isEditor(user)

export const loggedInAccess: Access = ({ req: { user } }) => isLoggedIn(user)

export const publicAccess: Access = () => true

export const adminOrSelf: Access = ({ req: { user } }) => {
  if (!user) return false
  if (isAdmin(user)) return true
  return { id: { equals: user.id } }
}

// Published pages: public can read published, editors can read all
export const publishedOrEditor: Access = ({ req: { user } }) => {
  if (user && isEditor(user)) return true
  return { status: { equals: 'published' } }
}

// Field-level access helpers
export const adminFieldAccess: FieldAccess = ({ req: { user } }) => isAdmin(user)

export const schoolAdminFieldAccess: FieldAccess = ({ req: { user } }) => isSchoolAdmin(user)

export const editorFieldAccess: FieldAccess = ({ req: { user } }) => isEditor(user)

/** Hides an admin-panel entry from everyone but super admins and department admins. */
export const hiddenUnlessSchoolAdmin = ({ user }: { user: any }) => !isSchoolAdmin(user)

/** Hides an admin-panel entry from everyone but super admins. */
export const hiddenUnlessAdmin = ({ user }: { user: any }) => !isAdmin(user)
