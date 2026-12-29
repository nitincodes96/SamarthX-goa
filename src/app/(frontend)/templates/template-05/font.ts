import { Inter } from 'next/font/google'

/** Template 05's typeface (stands in for Inter Display); its CSS variable is set on the header, page and footer roots. */
export const inter = Inter({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-inter',
  display: 'swap',
})
