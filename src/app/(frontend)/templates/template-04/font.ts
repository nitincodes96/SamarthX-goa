import { Figtree, Libre_Caslon_Text } from 'next/font/google'

const sans = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-t4-sans',
  display: 'swap',
})

const serif = Libre_Caslon_Text({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-t4-serif',
  display: 'swap',
})

export const fonts = `${sans.variable} ${serif.variable}`
