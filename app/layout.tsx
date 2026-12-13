import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Montserrat, Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({ subsets: ['latin'], variable: '--font-poppins', weight: ['400', '500', '600'] })
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', weight: ['400', '500', '600'] })

export const metadata: Metadata = {
  title: { default: 'Ideal Psych Behavioral Health | Personalized Mental Health Care', template: '%s | Ideal Psych' },
  description: 'Compassionate psychiatric care, therapy, medication management, addiction services, and telepsychiatry in Parlin, New Jersey.',
  applicationName: 'Ideal Psych Behavioral Health',
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#329b98',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className={`${poppins.variable} ${montserrat.variable} font-sans antialiased`}>{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
