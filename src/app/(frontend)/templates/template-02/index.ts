import type { SiteTemplate } from '../types'
import Header from './Header'
import Footer from './Footer'
import Template02Page from './Renderer'
import './styles.css'

/** Inner pages template 02 designs; other pages keep the standard banner and blocks. */
const DESIGNED_PAGES = ['about-us', 'circulars']

/**
 * Template 02: a modern campus site. Every section is one screen, with Lenis
 * smooth scrolling and scroll-linked parallax (GSAP ScrollTrigger).
 */
const template02: SiteTemplate = {
  slug: 'template-02',
  label: 'Template 02 — Institutional',
  Header,
  Footer,
  Page: Template02Page,
  designsPage: (slug) => DESIGNED_PAGES.includes(slug),
}

export default template02
