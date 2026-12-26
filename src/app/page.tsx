import React from 'react';
import { SiteShell } from '@/components/layout/SiteShell';
import { RouteContent } from '@/components/pages/RouteContent';

export default function HomePage() {
  return (
    <SiteShell locale="en" isHome>
      <RouteContent locale="en" slug={[]} />
    </SiteShell>
  );
}
