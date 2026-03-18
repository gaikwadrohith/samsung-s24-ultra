import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Samsung Galaxy S24 Ultra',
  description: 'The ultimate expression of Galaxy. Titanium-built. AI-powered.',
  openGraph: {
    title: 'Samsung Galaxy S24 Ultra',
    description: 'The ultimate expression of Galaxy.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
