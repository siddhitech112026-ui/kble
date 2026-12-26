import { SiteShell } from '@/components/layout/SiteShell';
import '../globals.css';
import type { Metadata, Viewport } from 'next';
import React from 'react';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'Kalabhairaveshwara Enterprises | Multiple Services. One Trusted Destination.',
  description:
    'Kalabhairaveshwara Enterprises brings together Real Estate & Property, Registration & Documentation, Construction & Planning, Loans & Financial Assistance, Automobile & RTO Services, and Tours & Travels.',
  robots: {
    index: false,
    follow: false,
  },
  icons: {
    icon: '/brand/kbl-emblem.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteShell locale="en">{children}</SiteShell>
      </body>
    </html>
  );
}
