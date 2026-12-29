import type { SiteTemplate } from '../types'
import Header from './Header'
import Footer from './Footer'
import Template05Page from './Renderer'
import './styles.css'

const DESIGNED_PAGES = ['about-us', 'circulars']

/** Template 05 — Nexora: a flat, colour-blocked product-site look with drawn network lines and scroll parallax. */
const template05: SiteTemplate = {
  slug: 'template-05',
  label: 'Nexora',
  Header,
  Footer,
  Page: Template05Page,
  designsPage: (slug) => DESIGNED_PAGES.includes(slug),
}

export default template05
