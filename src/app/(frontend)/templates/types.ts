import type React from 'react'
import type { TemplateSlug } from '@/templates/catalog'

/**
 * What a website template provides. All templates render the same CMS data
 * (header, footer and page globals/collections); only layout and design differ.
 */
export interface SiteTemplate {
  slug: TemplateSlug
  label: string
  /** Site header. Receives the `header` global. */
  Header: React.ComponentType<{ data: any }>
  /** Site footer. Receives the `footer` and `site-settings` globals. Must show `FooterStatus` on its copyright line. */
  Footer: React.ComponentType<{ data: any; siteSettings: any; lastUpdated?: string }>
  /** Renders a page's layout blocks. Inner pages pass their title; the home page does not. */
  Page: React.ComponentType<{ blocks: any[]; title?: string }>
  /**
   * Inner page slugs the template designs itself. Others keep the standard
   * banner and blocks. Omit to design every page.
   */
  designsPage?: (slug: string) => boolean
}
