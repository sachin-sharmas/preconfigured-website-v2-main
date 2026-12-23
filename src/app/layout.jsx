import { Plus_Jakarta_Sans } from 'next/font/google'
import SmoothScroll from '@/components/layout/SmoothScroll.jsx'
import Header from '@/components/layout/Header.jsx'
import Footer from '@/components/layout/Footer.jsx'
import './globals.css'

// The whole site uses Plus Jakarta Sans (font-sans / font-display / font-inter all map to it in globals.css).
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata = {
  title: { default: 'Preconfigured', template: '%s | Preconfigured' },
  description: 'AI Transformation for Manufacturers and Industrials',
  // favicon: the orange Preconfigured mark (public/Group.svg)
  icons: {
    icon: [{ url: '/Group.svg', type: 'image/svg+xml' }],
    shortcut: '/Group.svg',
    apple: '/Group.svg',
  },
}

/**
 * RootLayout — the site chrome every page shares: the fixed Header (a white pill floating over the top of each page),
 * the page itself, and the Footer. Pages only compose their sections.
 */
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jakarta.variable}>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to
          <body> before React hydrates; this only ignores attribute mismatches on <body> itself, not its children */}
      <body suppressHydrationWarning>
        <SmoothScroll>
          <Header />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  )
}
