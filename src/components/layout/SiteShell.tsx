'use client';

import React from 'react';
import { MotionConfig } from 'motion/react';
import type { Locale } from '@/config/business';
import { Header } from './Header';
import { Footer } from './Footer';
import { ContactIsland } from '../brand/ContactIsland';
import { RouteTransition } from '../motion/RouteTransition';
import { ScrollProgress } from '../motion/ScrollProgress';

export function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main-content">
        {locale === 'kn' ? 'ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ' : 'Skip to content'}
      </a>
      <ScrollProgress />
      <Header locale={locale} />
      <main id="main-content">
        <RouteTransition>{children}</RouteTransition>
      </main>
      <Footer locale={locale} />
      <ContactIsland locale={locale} />
    </MotionConfig>
  );
}
