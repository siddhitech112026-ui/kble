'use client';

import React, { useEffect } from 'react';
import type { Locale } from '@/config/business';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { BrandIntro } from '@/components/motion/BrandIntro';
import { PageTransition } from '@/components/motion/PageTransition';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ContactIsland } from '@/components/brand/ContactIsland';

export function SiteShell({
  locale,
  isHome = false,
  children,
}: {
  locale: Locale;
  isHome?: boolean;
  children: React.ReactNode;
}) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <MotionProvider locale={locale}>
      <div lang={locale} className="flex min-h-screen flex-col">
        <BrandIntro isHome={isHome} />
        <Header locale={locale} />
        <main id="main-content" className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer locale={locale} />
        <ContactIsland locale={locale} />
      </div>
    </MotionProvider>
  );
}
