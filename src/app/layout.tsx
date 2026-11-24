import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { SearchModal } from '@/components/SearchModal';
import { ToastNotification } from '@/components/ToastNotification';
import { FloatingSaleBanner } from '@/components/FloatingSaleBanner';

export const metadata: Metadata = {
  title: 'KROMA — Modern Streetwear & Fashion (Official Store)',
  description: 'Buy Trendy Oversized T-Shirts, Hoodies, Cargo Pants & Tailored Streetwear. 100% Cash On Delivery Available Across India.',
  keywords: 'KROMA, Kwabey, Indian streetwear, oversized t-shirts, cash on delivery clothing, combos 3 for 999, graphic tees, hoodies',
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
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#f0f2f5] text-[#2e2e2e] antialiased overflow-x-hidden min-h-screen font-sans">
        {/* Kwabey Signature Mobile-First Centered Container Frame */}
        <div className="w-full max-w-[480px] mx-auto bg-white min-h-screen flex flex-col shadow-2xl relative border-x border-gray-200">
          <StoreProvider>
            {/* Main Sticky Header */}
            <Navbar />

            {/* Page Body */}
            <main className="flex-1 bg-white pb-14">{children}</main>

            {/* Site Footer */}
            <Footer />

            {/* Kwabey Sticky Bottom Sale Countdown Banner */}
            <FloatingSaleBanner />

            {/* Global Interactive Modals & Drawers */}
            <CartDrawer />
            <SearchModal />
            <ToastNotification />
          </StoreProvider>
        </div>
      </body>
    </html>
  );
}
