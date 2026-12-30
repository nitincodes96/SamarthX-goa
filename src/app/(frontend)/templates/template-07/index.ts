import type { SiteTemplate } from '../types'
import Header from './Header'
import Footer from './Footer'
import Template07Page from './Renderer'
import './styles.css'

const DESIGNED_PAGES = ['about-us', 'circulars']

/** Template 07 — EduVance: white and grey bands, panels that open on scroll, cards that climb into line. */
const template07: SiteTemplate = {
  slug: 'template-07',
  label: 'EduVance',
  Header,
  Footer,
  Page: Template07Page,
  designsPage: (slug) => DESIGNED_PAGES.includes(slug),
}

export default template07
