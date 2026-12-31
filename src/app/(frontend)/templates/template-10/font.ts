import { Outfit } from 'next/font/google'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-t10',
  display: 'swap',
})

/** Template 10's one typeface as a CSS variable, set on the header, page and footer roots. */
export const fonts = outfit.variable
