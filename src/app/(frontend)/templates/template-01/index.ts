import type { SiteTemplate } from '../types'
import Header from './Header'
import Footer from './Footer'
import EditorialRenderer, { EDITORIAL_SLUGS } from './EditorialRenderer'
import './styles.css'

/** Template 01 — Editorial: square, ruled layout with a drawn school elevation in the hero. */
const template01: SiteTemplate = {
  slug: 'template-01',
  label: 'Editorial',
  Header,
  Footer,
  Page: EditorialRenderer,
  designsPage: (slug) => EDITORIAL_SLUGS.includes(slug),
}

export default template01
