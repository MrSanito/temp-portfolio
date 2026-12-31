import type { Metadata } from 'next'
import './portfolio.css'
import { PortfolioClient } from './PortfolioClient'
import { PORTFOLIO_ASSETS } from './data'

export const metadata: Metadata = {
  title: 'Vishal (Zynito) | Backend & AI Engineer',
  description:
    'Backend & AI Engineer building real-time AI voice agents, telephony pipelines, full-stack web apps, and scalable APIs. Founding Developer at SoloBuild AI.',
  openGraph: {
    title: 'Vishal (Zynito) | Backend & AI Engineer',
    description:
      'Real-time AI voice agents, telephony pipelines, full-stack web apps, and scalable backend systems.',
    url: 'https://zynito.in/portfolio',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vishal (Zynito) | Backend & AI Engineer',
    description:
      'Real-time AI voice agents, telephony pipelines, full-stack web apps, and scalable backend systems.',
  },
  icons: {
    icon: [
      { url: PORTFOLIO_ASSETS.favicon, type: 'image/png' },
    ],
    shortcut: PORTFOLIO_ASSETS.favicon,
    apple: PORTFOLIO_ASSETS.favicon,
  },
}

export default function PortfolioPage() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Caveat:wght@500;600;700&family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=Freehand&family=Manrope:wght@500;600;700&family=Mona+Sans:wght@500;600;700&family=Noto+Nastaliq+Urdu:wght@400;700&family=Noto+Serif+Devanagari:wght@400;700&family=Noto+Serif+JP:wght@400;700&family=Noto+Serif+KR:wght@400;700&family=Playfair+Display:ital,wght@0,700;1,600&display=swap"
      />
      <PortfolioClient />
    </>
  )
}
