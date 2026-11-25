import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { WishlistDrawer } from '@/components/WishlistDrawer';
import { QuickViewModal } from '@/components/QuickViewModal';
import { SearchModal } from '@/components/SearchModal';
import { ToastNotification } from '@/components/ToastNotification';
import { FloatingSaleBanner } from '@/components/FloatingSaleBanner';

export const metadata: Metadata = {
  title: 'KROMA — Dress Like You Mean It | Modern Indian Streetwear',
  description: 'Shop Trendy Boxy Full Sleeves, Heavyweight 280 GSM Graphic Tees, French Terry Hoodies & Utility Cargos. 100% Cash On Delivery Available Across India.',
  keywords: 'KROMA, Kwabey, Indian streetwear, oversized t-shirts, boxy full sleeves, cash on delivery fashion, graphic tees, hoodies, Gen Z clothing',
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
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white lg:bg-[#F2F2F2] text-[#2E2E2E] antialiased overflow-x-hidden min-h-screen font-sans">
        {/* Kwabey Exact Mobile-First Centered Container Frame */}
        <div className="w-full max-w-[480px] mx-auto bg-white min-h-screen flex flex-col shadow-2xl relative border-x border-gray-200">
          <StoreProvider>
            {/* Top Yellow Marquee Ticker & Sticky Header */}
            <Navbar />

            {/* Page Body */}
            <main className="flex-1 bg-white pb-14">{children}</main>

            {/* Footer */}
            <Footer />

            {/* Kwabey Bottom Sale Countdown Banner */}
            <FloatingSaleBanner />

            {/* Global Interactive Modals & Drawers */}
            <CartDrawer />
            <WishlistDrawer />
            <QuickViewModal />
            <SearchModal />
            <ToastNotification />
          </StoreProvider>
        </div>
      </body>
    </html>
  );
}
