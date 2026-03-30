import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Osteria Mbare — Italian Restaurant & Cocktail Bar, Clapham',
  description:
    'Osteria Mbare is a vibrant Italian restaurant and cocktail bar in the heart of Clapham, London. Bottomless pasta, craft cocktails, drag brunch, and pasta masterclasses.',
  keywords: ['Italian restaurant Clapham', 'bottomless pasta London', 'cocktail bar Clapham', 'Osteria Mbare'],
  openGraph: {
    title: 'Osteria Mbare — Italian Restaurant & Cocktail Bar',
    description: 'Where life is just an interlude between meals. Italian dining in Clapham, London.',
    type: 'website',
    locale: 'en_GB',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Osteria Mbare — Italian Restaurant & Cocktail Bar',
    description: 'Where life is just an interlude between meals.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased bg-cream text-charcoal">
        {children}
      </body>
    </html>
  )
}
