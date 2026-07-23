import './globals.css';
import type { Metadata } from 'next';
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider';
import { HoverInvert } from '@/components/ui/hover-invert';

export const metadata: Metadata = {
  title: 'OperaCars — Where Engineering Becomes Art',
  description: 'Cinematic automotive sculptures engineered without limits. Private atelier, Monaco.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <HoverInvert>
          <SmoothScrollProvider>
            {children}
          </SmoothScrollProvider>
        </HoverInvert>
      </body>
    </html>
  );
}


