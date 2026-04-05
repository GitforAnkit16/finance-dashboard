import { Inter } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import MobileNav from '@/components/layout/MobileNav';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: 'FinanceHub — Smart Dashboard',
  description:
    'Track your finances, analyze spending patterns, and manage your budget with FinanceHub.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-[var(--bg-primary)] transition-colors duration-300">
        <AppProvider>
          <div className="flex min-h-screen animate-fade-in">
            {/* Sidebar (desktop) */}
            <Sidebar />

            {/* Main Content */}
            <div className="flex-1 flex flex-col md:ml-[var(--sidebar-width)] min-h-screen transition-all duration-300">
              <Header />
              <main className="flex-1 p-4 md:p-6 lg:p-8 pb-20 md:pb-8 animate-fade-in">
                {children}
              </main>
            </div>

            {/* Mobile Bottom Nav */}
            <MobileNav />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
