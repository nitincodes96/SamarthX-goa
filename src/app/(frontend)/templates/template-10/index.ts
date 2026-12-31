import type { SiteTemplate } from '../types'
import Header from './Header'
import Footer from './Footer'
import Template10Page from './Renderer'
import './styles.css'

const DESIGNED_PAGES = ['about-us', 'circulars']

/** Template 10 — Bloom: soft washes of brand colour, capsule shapes and photos that open like petals. */
const template10: SiteTemplate = {
  slug: 'template-10',
  label: 'Bloom',
  Header,
  Footer,
  Page: Template10Page,
  designsPage: (slug) => DESIGNED_PAGES.includes(slug),
}

export default template10
