import type { SiteTemplate } from '../types'
import Header from './Header'
import Footer from './Footer'
import Template08Page from './Renderer'
import './styles.css'

const DESIGNED_PAGES = ['about-us', 'circulars']

/** Template 08 — Heritage: serif headlines, sharp-edged photo panels, arrow tiles and traceried windows. */
const template08: SiteTemplate = {
  slug: 'template-08',
  label: 'Heritage',
  Header,
  Footer,
  Page: Template08Page,
  designsPage: (slug) => DESIGNED_PAGES.includes(slug),
}

export default template08
