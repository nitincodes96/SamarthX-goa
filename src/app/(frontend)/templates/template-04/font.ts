import { Libre_Caslon_Text } from 'next/font/google'

const serif = Libre_Caslon_Text({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-t4-serif',
  display: 'swap',
})

export const fonts = serif.variable
