import type { Metadata } from 'next';
import React from 'react';
import { SERVICE_SLUG_ALIASES, SERVICE_SLUGS, resolveServiceSlug } from '@/config/business';
import { getServiceBySlug } from '@/content/services';
import { SiteShell } from '@/components/layout/SiteShell';
import { RouteContent } from '@/components/pages/RouteContent';

const BASE_ROUTES = [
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
  const paths = [...BASE_ROUTES, 'en', ...BASE_ROUTES.map((r) => `en/${r}`)];
  return paths.map((p) => ({ slug: p.split('/') }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const normalized = slug[0] === 'en' ? slug.slice(1) : slug;
  const [first, second] = normalized;

  if (first === 'services' && second) {
    const resolved = resolveServiceSlug(second);
    if (resolved) {
      const s = getServiceBySlug(resolved);
      return {
        title: `${s.name.en} | KBL Enterprises`,
        description: s.desc.en,
        robots: { index: false, follow: false },
      };
    }
  }

  const titles: Record<string, string> = {
    about: 'About Us | KBL Enterprises',
    services: 'Our Services | KBL Enterprises',
    'who-we-serve': 'Who We Serve | KBL Enterprises',
    process: 'Our Process | KBL Enterprises',
    contact: 'Contact Us | KBL Enterprises',
    enquiry: 'Request an Enquiry | KBL Enterprises',
    privacy: 'Privacy & Demonstration Notice | KBL Enterprises',
  };

  return {
    title: titles[first ?? ''] || 'KBL Enterprises | Multiple Services. One Trusted Destination.',
    robots: { index: false, follow: false },
  };
}

export default async function DynamicEnglishPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const isHome = slug.length === 1 && slug[0] === 'en';
  return (
    <SiteShell locale="en" isHome={isHome}>
      <RouteContent locale="en" slug={slug} />
    </SiteShell>
  );
}
