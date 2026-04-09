import type { Metadata } from 'next';
import AppShell from '@/components/shell/AppShell';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nasif Noor | Performance Console',
  description: 'Premium developer portfolio with IDE interface and real-time performance metrics',
  authors: [{ name: 'Nasif Noor' }],
  openGraph: {
    title: 'Nasif Noor | Performance Console',
    description: 'Premium developer portfolio',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
