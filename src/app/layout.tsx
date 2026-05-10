import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Pixel Hub - AI Agent Platform',
  description: 'Build, chat, and deploy with AI agents. Pixel layer visual coding, chat layer with personas, funnel layer for marketing.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  );
}