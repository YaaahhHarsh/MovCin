import type { ReactNode } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { MobileNavDrawer } from '@/components/layout/MobileNavDrawer';
import { Footer } from '@/components/layout/Footer';

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#08080A] text-[#F4F4F5]">
      <Navbar />
      <MobileNavDrawer />
      <main className="flex-1 pt-16">{children}</main>
      <Footer />
    </div>
  );
}
