import './globals.css';
import type { Viewport } from 'next';
import React from 'react';
import { SiteShell } from '@/components/layout/SiteShell';
import { NotFoundView } from '@/components/pages/InnerPages';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function NotFoundPage() {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/brand/kbl-emblem.svg" />
      </head>
      <body>
        <SiteShell locale="en">
          <NotFoundView locale="en" />
        </SiteShell>
      </body>
    </html>
  );
}
