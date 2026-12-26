import React from 'react';
import { SiteShell } from '@/components/layout/SiteShell';
import { RouteContent } from '@/components/pages/RouteContent';

export default function KannadaHomePage() {
  return (
    <SiteShell locale="kn" isHome>
      <RouteContent locale="kn" slug={[]} />
    </SiteShell>
  );
}
