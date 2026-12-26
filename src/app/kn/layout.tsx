import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'ಕಾಲಭೈರವೇಶ್ವರ ಎಂಟರ್‌ಪ್ರೈಸಸ್ | ಹಲವು ಸೇವೆಗಳು. ಒಂದೇ ವಿಶ್ವಾಸಾರ್ಹ ತಾಣ.',
  description:
    'ಆಸ್ತಿ, ದಾಖಲಾತಿ, ನಿರ್ಮಾಣ, ಹಣಕಾಸು ಸಹಾಯ, ವಾಹನ ಮತ್ತು ಪ್ರಯಾಣ ಸೇವೆಗಳನ್ನು ಒಂದೇ ಸಂಸ್ಥೆಯಡಿ ಪಡೆಯಿರಿ.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function KannadaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
