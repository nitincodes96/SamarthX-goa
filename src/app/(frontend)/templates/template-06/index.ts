import type { SiteTemplate } from '../types'
import Header from './Header'
import Footer from './Footer'
import Template06Page from './Renderer'
import './styles.css'

const DESIGNED_PAGES = ['about-us', 'circulars']

/** Template 06 — Lumina: tinted cards that move at their own depths under a drawn lamp and its beam. */
const template06: SiteTemplate = {
  slug: 'template-06',
  label: 'Lumina',
  Header,
  Footer,
  Page: Template06Page,
  designsPage: (slug) => DESIGNED_PAGES.includes(slug),
}

export default template06
