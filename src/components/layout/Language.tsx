'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Globe2 } from 'lucide-react';
import { switchLocalePath, type Locale } from '@/config/business';
import { SITE_CONTENT } from '@/content/site-content';

export function Language({ locale }: { locale: Locale }) {
  const path = usePathname();
  const { languageTarget, languageLabel } = SITE_CONTENT[locale].nav;
  const [suffix, set] = useState('');

  useEffect(() => {
    function sync() {
      set(location.search + location.hash);
    }
    sync();
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    window.addEventListener('kbl-selection', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
      window.removeEventListener('kbl-selection', sync);
    };
  }, [path]);

  const base = switchLocalePath(
    path === '/_not-found' || path === '/404' ? '/' : path,
    languageTarget,
  );

  return (
    <a
      className="language"
      href={base + suffix}
      onClick={(e) => {
        e.currentTarget.href = base + location.search + location.hash;
      }}
      hrefLang={languageTarget}
      lang={languageTarget}
    >
      <Globe2 size={17} className="language-globe" />
      <span>{languageLabel}</span>
    </a>
  );
}
