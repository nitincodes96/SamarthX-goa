import { Inter_Tight } from 'next/font/google'

/** Template 07's heading typeface; its CSS variable is set on the header, page and footer roots. */
export const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
})
