import { MapPin } from 'lucide-react';
import { BUSINESS, type Locale } from '@/config/business';

export function BusinessAddress({ locale }: { locale: Locale }) {
  return (
    <address className="mt-4 text-sm leading-relaxed not-italic">
      <a
        href={BUSINESS.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-start gap-2.5 underline decoration-current/40 underline-offset-4 hover:decoration-current"
      >
        <MapPin aria-hidden size={16} className="mt-1 shrink-0" />
        <span>
          {BUSINESS.address[locale]}
          <span className="sr-only">
            {locale === 'kn' ? ' Google Maps ನಲ್ಲಿ ತೆರೆಯಿರಿ' : ' Open in Google Maps'}
          </span>
        </span>
      </a>
    </address>
  );
}
