import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { SearchModal } from '@/components/SearchModal';
import { ToastNotification } from '@/components/ToastNotification';

export const metadata: Metadata = {
  title: 'KROMA — Haute Couture & Architectural Streetwear',
  description: 'Modern Indian luxury fashion house. Oversized heavyweight tees, structured tailoring, 700 GSM French terry hoodies, and Cash on Delivery across all Indian PIN codes.',
  keywords: 'KROMA, Indian streetwear, luxury fashion India, cash on delivery fashion, oversized t-shirts, kwabey fashion, bespoke tailoring, haute couture New Delhi',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;800;900&family=JetBrains+Mono:wght@300;400;500;600&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300&family=Syne:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-obsidian text-luxury-white selection:bg-metallic-silver selection:text-obsidian antialiased overflow-x-hidden min-h-screen flex flex-col">
        <StoreProvider>
          {/* Subtle Grain Texture Overlay */}
          <div className="grain-overlay" />

          {/* Main Navigation */}
          <Navbar />

          {/* Page Body */}
          <main className="flex-1">{children}</main>

          {/* Site Footer */}
          <Footer />

          {/* Global Interactive Modals & Drawers */}
          <CartDrawer />
          <SearchModal />
          <ToastNotification />
        </StoreProvider>
      </body>
    </html>
  );
}
