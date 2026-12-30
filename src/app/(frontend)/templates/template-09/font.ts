import { Inter_Tight } from 'next/font/google'

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-t9',
  display: 'swap',
})

/** Template 09's one typeface as a CSS variable, set on the header, page and footer roots. */
export const fonts = interTight.variable
