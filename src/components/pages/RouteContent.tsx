import React from 'react';
import { resolveServiceSlug, type Locale } from '@/config/business';
import { HomeView } from '@/components/home/HomeView';
import {
  AboutPageView,
  ContactPageView,
  EnquiryPageView,
  NotFoundView,
  PrivacyPageView,
  ProcessPageView,
  ServiceDetailView,
  ServicesOverviewView,
  WhoWeServeView,
} from '@/components/pages/InnerPages';

export function RouteContent({ locale, slug = [] }: { locale: Locale; slug?: string[] }) {
  // Support optional /en prefix cleanly
  const normalized = slug[0] === 'en' ? slug.slice(1) : slug;

  if (normalized.length === 0) {
    return <HomeView locale={locale} />;
  }

  const [first, second] = normalized;

  if (first === 'about' && !second) return <AboutPageView locale={locale} />;
  if (first === 'services' && !second) return <ServicesOverviewView locale={locale} />;
  if (first === 'services' && second) {
    const resolved = resolveServiceSlug(second);
    if (resolved) return <ServiceDetailView locale={locale} slug={resolved} />;
  }
  if (first === 'who-we-serve' && !second) return <WhoWeServeView locale={locale} />;
  if (first === 'process' && !second) return <ProcessPageView locale={locale} />;
  if (first === 'contact' && !second) return <ContactPageView locale={locale} />;
  if (first === 'enquiry' && !second) return <EnquiryPageView locale={locale} />;
  if (first === 'privacy' && !second) return <PrivacyPageView locale={locale} />;

  return <NotFoundView locale={locale} />;
}
