import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import MouseTracker from '@/components/MouseTracker/MouseTracker';
import GlobalStarfield from '@/components/GlobalStarfield/GlobalStarfield';
import WhatsAppButton from '@/components/WhatsAppButton/WhatsAppButton';

export const metadata: Metadata = {
  title: 'Nextia — Soluciones Inteligentes',
  description:
    'Automatizaciones con IA para tu negocio. Bots de WhatsApp, reservas automáticas y más.',
  icons: { icon: '/images/logo.png' },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps): React.ReactElement {
  return (
    <html lang="es">
      <body>
        <MouseTracker />
        <GlobalStarfield />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
