import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'Dom Mateo Barbearia | Barbearia Premium Masculina',
  description: 'Barbearia premium masculina. Cortes de cabelo, barba, pigmentação e tratamentos exclusivos. Agende seu horário e experimente a excelência.',
  keywords: ['barbearia', 'corte masculino', 'barba', 'barbearia premium', 'Dom Mateo'],
  authors: [{ name: 'Dom Mateo Barbearia' }],
  openGraph: {
    title: 'Dom Mateo Barbearia',
    description: 'Estilo, presença e excelência em cada detalhe.',
    type: 'website',
    locale: 'pt_BR',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="bg-background">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
