import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CookieBanner from '@/components/CookieBanner'

export const metadata: Metadata = {
  title: 'IRONIX SMART TRADE S.R.L. | Automotive Parts Supply Romania',
  description:
    'IRONIX SMART TRADE S.R.L. provides B2B automotive parts and accessories trade solutions for companies in Romania and across Europe.',
  keywords:
    'automotive parts Romania, wholesale car parts, B2B automotive supply, vehicle accessories, IRONIX SMART TRADE, auto parts trade Europe',
  openGraph: {
    title: 'IRONIX SMART TRADE S.R.L. | Automotive Parts Supply Romania',
    description:
      'B2B automotive parts and accessories trade solutions for companies in Romania and across Europe.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  )
}
