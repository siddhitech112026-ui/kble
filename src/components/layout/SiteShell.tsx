'use client';
import { MotionConfig } from 'motion/react';
import { usePathname } from 'next/navigation';
import type { Locale } from '@/config/business';
import { Header } from './Header';
import { Footer } from './Footer';
import { ContactIsland } from '../brand/ContactIsland';
export function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const path = usePathname();
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main-content">
        {locale === 'kn' ? 'ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ' : 'Skip to content'}
      </a>
      <Header locale={locale} />
      <main id="main-content" key={path}>
        {children}
      </main>
      <Footer locale={locale} />
      <ContactIsland locale={locale} />
    </MotionConfig>
  );
}
