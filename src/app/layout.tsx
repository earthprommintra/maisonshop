import type { Metadata } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/lib/cart-context'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500'],
  variable: '--font-jost',
})

export const metadata: Metadata = {
  title: 'MAISON — Luxury Fashion',
  description: 'Curated luxury fashion. Timeless pieces crafted with intention.',
  keywords: ['luxury fashion', 'sustainable clothing', 'premium quality'],
  openGraph: {
    title: 'MAISON — Luxury Fashion',
    description: 'Curated luxury fashion. Timeless pieces crafted with intention.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="bg-cream font-sans antialiased">
        <CartProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
        </CartProvider>
      </body>
    </html>
  )
}
