import React from 'react'
import Link from 'next/link'
import type { ServerProps } from 'payload'
import { isAdmin, isEditor, isSchoolAdmin } from '@/access/roles'

type Area = { label: string; href: string; note: string }

const CONTENT: Area[] = [
  { label: 'Pages', href: '/admin/collections/pages', note: 'Edit and publish website pages' },
  { label: 'News', href: '/admin/collections/news', note: 'Post and update news' },
  { label: 'Blogs', href: '/admin/collections/blogs', note: 'Write and edit blog posts' },
  { label: 'Team', href: '/admin/collections/team-page', note: 'Team profiles' },
  { label: 'Media', href: '/admin/collections/media', note: 'Images and files' },
]

const DEPARTMENT: Area[] = [
  { label: 'Users', href: '/admin/collections/users', note: 'Add and manage Content Editors' },
  { label: 'Website Template', href: '/admin/globals/template-settings', note: 'Switch between the allowed templates' },
  { label: 'Header & Footer', href: '/admin/globals/header', note: 'Navigation, logos and footer links' },
]

const PLATFORM: Area[] = [
  { label: 'Users', href: '/admin/collections/users', note: 'All accounts and roles' },
  { label: 'Website Template', href: '/admin/globals/template-settings', note: 'Switching mode, allowed and active template' },
  { label: 'Site Settings', href: '/admin/globals/site-settings', note: 'Name, favicon, theme colours' },
]

function Section({ title, areas }: { title: string; areas: Area[] }) {
  return (
    <section style={{ marginBottom: 'calc(var(--base) * 1.5)' }}>
      <h4 style={{ marginBottom: 'calc(var(--base) / 2)' }}>{title}</h4>
      <ul
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: 'calc(var(--base) / 2)',
          margin: 0,
          padding: 0,
          listStyle: 'none',
        }}
      >
        {areas.map((area) => (
          <li key={area.href + area.label}>
            <Link
              href={area.href}
              style={{
                display: 'block',
                height: '100%',
                padding: 'calc(var(--base) * 0.75)',
                border: '1px solid var(--theme-elevation-150)',
                borderRadius: 'var(--style-radius-m)',
                background: 'var(--theme-elevation-0)',
                color: 'var(--theme-text)',
                textDecoration: 'none',
              }}
            >
              <strong style={{ display: 'block' }}>{area.label}</strong>
              <span style={{ color: 'var(--theme-elevation-600)', fontSize: '0.875rem' }}>{area.note}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Top of the admin dashboard: which workspace this is and shortcuts to what the role may use. */
export default function RoleDashboardIntro({ user }: ServerProps) {
  if (!user) return null
  const name = [user.firstName, user.lastName].filter(Boolean).join(' ') || user.email

  const [title, intro] = isAdmin(user)
    ? ['Dashboard', 'You manage the whole platform: users, roles, template permissions and settings.']
    : isSchoolAdmin(user)
      ? ['Dashboard', 'You manage this department’s content and it’s Content Editors.']
      : isEditor(user)
        ? ['Dashboard', 'You can add and update website content.']
        : ['Viewer', 'Your account can view the admin panel but not change content. Ask an Admin for a role.']

  return (
    <div style={{ marginBottom: 'calc(var(--base) * 2)' }}>
      <p style={{ margin: 0, color: 'var(--theme-elevation-600)' }}>Signed in as {name}</p>
      <h2 style={{ margin: '4px 0 8px' }}>{title}</h2>
      <p style={{ marginTop: 0, maxWidth: '62ch' }}>{intro}</p>
      {isEditor(user) && <Section title="Website content" areas={CONTENT} />}
      {isAdmin(user) ? (
        <Section title="Platform" areas={PLATFORM} />
      ) : (
        isSchoolAdmin(user) && <Section title="Department" areas={DEPARTMENT} />
      )}
    </div>
  )
}
