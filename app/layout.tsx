import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Sans, Fraunces, Poppins } from 'next/font/google'
import './globals.css'

const body = DM_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' })
const display = Fraunces({ subsets: ['latin'], variable: '--font-display', display: 'swap', axes: ['opsz'] })
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-poppins', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://idealpsychiatrynj.com'),
  title: { default: 'Ideal Psych Behavioral Health | Personalized Mental Health Care', template: '%s | Ideal Psych' },
  description: 'Compassionate psychiatric care, therapy, medication management, addiction services, and telepsychiatry in Parlin, New Jersey.',
  applicationName: 'Ideal Psych Behavioral Health',
  icons: { icon: '/ideal-psych-icon.png', apple: '/ideal-psych-icon.png' },
  openGraph: {
    title: 'Ideal Psych Behavioral Health | Personalized Mental Health Care',
    description: 'Compassionate psychiatric care, therapy, medication management, addiction services, and telepsychiatry in Parlin, New Jersey.',
    images: [{ url: '/ideal-psych-og.jpg', width: 1200, height: 630, alt: 'Ideal Psych Behavioral Health' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ideal Psych Behavioral Health | Personalized Mental Health Care',
    description: 'Compassionate psychiatric care, therapy, medication management, addiction services, and telepsychiatry in Parlin, New Jersey.',
    images: ['/ideal-psych-og.jpg'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1a7a76',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`bg-background ${body.variable} ${display.variable} ${poppins.variable}`}><body className="font-sans antialiased">{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}