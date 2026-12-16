import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://manahilfatima-portfolio.vercel.app'),
  title: 'Manahil Fatima | Unity Game Developer & Full-Stack Developer',
  description:
    'Portfolio of Manahil Fatima: Unity/C# game developer (Pixel Gem Loop, live on Google Play) and full-stack developer (React, Next.js, Node.js, FastAPI, Flutter). Software Engineering @ COMSATS Lahore.',
  keywords: ['Manahil Fatima', 'Unity developer', 'game developer', 'full-stack developer', 'Flutter', 'Lahore', 'portfolio'],
  openGraph: {
    title: 'Manahil Fatima | Unity Game Developer & Full-Stack Developer',
    description: 'Games, web platforms and mobile apps by Manahil Fatima.',
    type: 'website',
    url: '/',
    siteName: 'Manahil Fatima',
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f7f7fb',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
