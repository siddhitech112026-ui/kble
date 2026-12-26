export type Locale = 'en' | 'kn';

export const BUSINESS = {
  legalName: {
    en: 'Kalabhairaveshwara Enterprises',
    kn: 'ಕಾಲಭೈರವೇಶ್ವರ ಎಂಟರ್‌ಪ್ರೈಸಸ್',
  },
  shortName: {
    en: 'KBL Enterprises',
    kn: 'KBL ಎಂಟರ್‌ಪ್ರೈಸಸ್',
  },
  tagline: {
    en: 'Multiple Services. One Trusted Destination.',
    kn: 'ಹಲವು ಸೇವೆಗಳು. ಒಂದೇ ವಿಶ್ವಾಸಾರ್ಹ ತಾಣ.',
  },
  mapsUrl: 'https://maps.google.com/maps?q=13.001480102539062%2C77.48374938964844&z=17&hl=en',
  address: {
    en: 'Ramaswamy Badavane Andrahalli, Near Govt. School, Bengaluru - 91.',
    kn: 'ರಾಮಸ್ವಾಮಿ ಬಡಾವಣೆ, ಅಂದ್ರಹಳ್ಳಿ, ಸರ್ಕಾರಿ ಶಾಲೆಯ ಹತ್ತಿರ, ಬೆಂಗಳೂರು - 91.',
  },
  phones: [
    { display: '+91 88844 40562', href: 'tel:+918884440562' },
    { display: '+91 88844 40572', href: 'tel:+918884440572' },
    { display: '+91 96867 62491', href: 'tel:+919686762491' },
  ],
  email: 'nagarajgowda795@gmail.com',
  whatsappConfigured: false,
  demoNotice: {
    en: 'Your enquiry has been prepared for this demonstration. No information has been sent to the enterprise.',
    kn: 'ಈ ಪ್ರಾತ್ಯಕ್ಷಿಕೆಗಾಗಿ ನಿಮ್ಮ ವಿಚಾರಣೆಯನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ. ಸಂಸ್ಥೆಗೆ ಯಾವುದೇ ಮಾಹಿತಿ ಕಳುಹಿಸಲಾಗಿಲ್ಲ.',
  },
} as const;

export const SERVICE_SLUGS = [
  'real-estate-property',
  'registration-documentation',
  'construction-planning',
  'financial-assistance',
  'automobile-rto',
  'tours-travels',
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

/** Maps legacy short slugs to canonical service slugs so existing URLs continue resolving. */
export const SERVICE_SLUG_ALIASES: Record<string, ServiceSlug> = {
  property: 'real-estate-property',
  documentation: 'registration-documentation',
  construction: 'construction-planning',
  finance: 'financial-assistance',
  automobile: 'automobile-rto',
  travel: 'tours-travels',
};

export function resolveServiceSlug(slug: string): ServiceSlug | undefined {
  if ((SERVICE_SLUGS as readonly string[]).includes(slug)) {
    return slug as ServiceSlug;
  }
  return Object.hasOwn(SERVICE_SLUG_ALIASES,slug) ? SERVICE_SLUG_ALIASES[slug] : undefined;
}

export function localePath(locale: Locale, path = ''): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const clean = normalized === '/' ? '' : normalized;
  return locale === 'kn' ? `/kn${clean}` : clean || '/';
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  let base = pathname || '/';
  if (base === '/kn' || base === '/en') {
    base = '/';
  } else if (base.startsWith('/kn/')) {
    base = base.slice(3);
  } else if (base.startsWith('/en/')) {
    base = base.slice(3);
  }
  return localePath(targetLocale, base);
}
