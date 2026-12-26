import type { Metadata } from 'next';
import React from 'react';
import { SERVICE_SLUG_ALIASES, SERVICE_SLUGS, resolveServiceSlug } from '@/config/business';
import { getServiceBySlug } from '@/content/services';
import { SiteShell } from '@/components/layout/SiteShell';
import { RouteContent } from '@/components/pages/RouteContent';

const KANNADA_ROUTES = [
  'about',
  'services',
  'who-we-serve',
  'process',
  'contact',
  'enquiry',
  'privacy',
  ...SERVICE_SLUGS.map((s) => `services/${s}`),
  ...Object.keys(SERVICE_SLUG_ALIASES).map((s) => `services/${s}`),
];

export function generateStaticParams() {
  return KANNADA_ROUTES.map((p) => ({ slug: p.split('/') }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [first, second] = slug;

  if (first === 'services' && second) {
    const resolved = resolveServiceSlug(second);
    if (resolved) {
      const s = getServiceBySlug(resolved);
      return {
        title: `${s.name.kn} | KBL ಎಂಟರ್‌ಪ್ರೈಸಸ್`,
        description: s.desc.kn,
        robots: { index: false, follow: false },
      };
    }
  }

  return {
    title: 'KBL ಎಂಟರ್‌ಪ್ರೈಸಸ್ | ಹಲವು ಸೇವೆಗಳು. ಒಂದೇ ವಿಶ್ವಾಸಾರ್ಹ ತಾಣ.',
    robots: { index: false, follow: false },
  };
}

export default async function KannadaSubPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  return (
    <SiteShell locale="kn">
      <RouteContent locale="kn" slug={slug} />
    </SiteShell>
  );
}
