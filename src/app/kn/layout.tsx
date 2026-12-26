import { SiteShell } from '@/components/layout/SiteShell';
import '../globals.css';
import type { Metadata, Viewport } from 'next';
import React from 'react';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  icons: { icon: '/brand/kbl-emblem.svg' },
  title: 'ಕಾಲಭೈರವೇಶ್ವರ ಎಂಟರ್‌ಪ್ರೈಸಸ್ | ಹಲವು ಸೇವೆಗಳು. ಒಂದೇ ವಿಶ್ವಾಸಾರ್ಹ ತಾಣ.',
  description: 'ಆಸ್ತಿ, ದಾಖಲಾತಿ, ನಿರ್ಮಾಣ, ಹಣಕಾಸು ಸಹಾಯ, ವಾಹನ ಮತ್ತು ಪ್ರಯಾಣ ಸೇವೆಗಳನ್ನು ಒಂದೇ ಸಂಸ್ಥೆಯಡಿ ಪಡೆಯಿರಿ.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function KannadaLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="kn">
      <body>
        <SiteShell locale="kn">{children}</SiteShell>
      </body>
    </html>
  );
}
