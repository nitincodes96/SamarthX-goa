import type { SiteTemplate } from '../types'
import Header from './Header'
import Footer from './Footer'
import Template09Page from './Renderer'
import './styles.css'

const DESIGNED_PAGES = ['about-us', 'circulars']

/** Template 09 — Prestige: flat blocks of brand colour, stepped corners and accent squares. */
const template09: SiteTemplate = {
  slug: 'template-09',
  label: 'Prestige',
  Header,
  Footer,
  Page: Template09Page,
  designsPage: (slug) => DESIGNED_PAGES.includes(slug),
}

export default template09
