import type { SiteTemplate } from '../types'
import Header from './Header'
import Footer from './Footer'
import Template03Page from './Renderer'
import './styles.css'

const DESIGNED_PAGES = ['about-us', 'circulars']

const template03: SiteTemplate = {
  slug: 'template-03',
  label: 'Template 03 — Modern',
  Header,
  Footer,
  Page: Template03Page,
  designsPage: (slug) => DESIGNED_PAGES.includes(slug),
}

export default template03
