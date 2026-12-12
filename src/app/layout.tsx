import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AppToaster } from '@/shared/ui/toaster';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Taskly',
  description: 'Task management for teams',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        {children}
        <AppToaster />
      </body>
    </html>
  );
}
