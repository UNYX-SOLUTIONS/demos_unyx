import type { Metadata, Viewport } from 'next';
import { Manrope, Inter } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'SISMEING 2.0 | Modernización Integral de Gestión Técnica y Climatización',
  description: 'Propuesta comercial de UNYX SOLUTIONS para la modernización del sistema de gestión de servicios técnicos y climatización de SISMEING. Aplicación móvil Flutter, plataforma web React/Next.js, arquitectura escalable.',
  keywords: ['SISMEING', 'climatización', 'HVAC', 'mantenimiento técnico', 'gestión de servicios', 'Flutter', 'React', 'Next.js', 'UNYX SOLUTIONS'],
  authors: [{ name: 'UNYX SOLUTIONS S.A.S.' }],
  creator: 'UNYX SOLUTIONS S.A.S.',
  publisher: 'UNYX SOLUTIONS S.A.S.',
  robots: 'noindex, nofollow',
  openGraph: {
    title: 'SISMEING 2.0 | Propuesta de Modernización Tecnológica',
    description: 'Modernizamos el sistema de gestión de mantenimiento y climatización para ofrecer una experiencia más ágil, segura y conectada.',
    type: 'website',
    locale: 'es_EC',
    siteName: 'UNYX SOLUTIONS',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SISMEING 2.0 | Propuesta de Modernización',
    description: 'Una nueva generación de gestión de servicios técnicos y climatización.',
  },
};

export const viewport: Viewport = {
  themeColor: '#075985',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-EC" className={`${manrope.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}