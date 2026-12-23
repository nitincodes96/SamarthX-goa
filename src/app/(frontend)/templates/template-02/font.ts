import { Poppins } from 'next/font/google'

/** Template 02's typeface; its CSS variable is set on the header, page and footer roots. */
export const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})
