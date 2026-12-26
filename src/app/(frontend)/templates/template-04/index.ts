import type { SiteTemplate } from '../types'
import Header from './Header'
import Footer from './Footer'
import Template04Page from './Renderer'
import './styles.css'

const DESIGNED_PAGES = ['about-us', 'circulars']

const template04: SiteTemplate = {
  slug: 'template-04',
  label: 'Hearth',
  Header,
  Footer,
  Page: Template04Page,
  designsPage: (slug) => DESIGNED_PAGES.includes(slug),
}

export default template04
