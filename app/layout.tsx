import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Med-Link',
  description: 'Offline-first emergency assessment and QR-based patient record transfer for first responders',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
