import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { SearchModal } from '@/components/SearchModal';
import { ToastNotification } from '@/components/ToastNotification';

export const metadata: Metadata = {
  title: 'KROMA — Premium Indian Fashion & Streetwear',
  description: 'Designed in India. Heavyweight 280 GSM oversized tees, structured blazers, 700 GSM French terry hoodies, and verified Cash on Delivery across all Indian PIN codes.',
  keywords: 'KROMA, Indian streetwear, fashion e-commerce India, cash on delivery clothing, oversized t-shirts, kwabey fashion, designer blazers, New Delhi fashion',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Syne:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-gray-900 selection:bg-gray-900 selection:text-white antialiased overflow-x-hidden min-h-screen flex flex-col">
        <StoreProvider>
          {/* Main Navigation */}
          <Navbar />

          {/* Page Body */}
          <main className="flex-1 bg-white">{children}</main>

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
