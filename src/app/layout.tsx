import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import { AppToaster } from '@/shared/ui/toaster';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Taskly',
  description: 'Task management for teams',
  appleWebApp: { title: 'Taskly' },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Script id="recovery-hash-redirect" strategy="beforeInteractive">
          {`(function(){var h=location.hash;if(!h)return;var p=new URLSearchParams(h.slice(1));if(p.get("type")==="recovery"&&p.get("access_token")&&location.pathname!=="/reset-password"){location.replace("/reset-password"+h);}})();`}
        </Script>
        {children}
        <AppToaster />
      </body>
    </html>
  );
}
