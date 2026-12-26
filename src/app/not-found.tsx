import React from 'react';
import { SiteShell } from '@/components/layout/SiteShell';
import { NotFoundView } from '@/components/pages/InnerPages';

export default function NotFoundPage() {
  return (
    <SiteShell locale="en">
      <NotFoundView locale="en" />
    </SiteShell>
  );
}
