import type { SiteTemplate } from '../types'
import Header from './Header'
import Footer from './Footer'
import EditorialRenderer, { EDITORIAL_SLUGS } from './EditorialRenderer'
import './styles.css'

/** Template 01 — Editorial: airy layout, line-art decoration and a drawn campus hero. */
const template01: SiteTemplate = {
  slug: 'template-01',
  label: 'Template 01 — Editorial',
  Header,
  Footer,
  Page: EditorialRenderer,
  designsPage: (slug) => EDITORIAL_SLUGS.includes(slug),
}

export default template01
