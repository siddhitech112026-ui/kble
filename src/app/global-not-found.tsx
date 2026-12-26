import './globals.css';
import React from 'react';
import { SiteShell } from '@/components/layout/SiteShell';
import { NotFoundView } from '@/components/pages/InnerPages';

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
