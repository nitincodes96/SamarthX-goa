import { Hanken_Grotesk, Newsreader } from 'next/font/google'

const serif = Newsreader({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-t8-serif',
  display: 'swap',
})

const sans = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-t8-sans',
  display: 'swap',
})

/** Template 08's typefaces as CSS variables, set on the header, page and footer roots. */
export const fonts = `${serif.variable} ${sans.variable}`
