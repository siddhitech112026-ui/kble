import type { Locale, ServiceSlug } from '@/config/business';

export interface ServiceFaqItem {
  q: string;
  a: string;
}

export interface ServiceDivision {
  slug: ServiceSlug;
  index: string;
  image: string;
  imageAlt: Record<Locale, string>;
  short: Record<Locale, string>;
  name: Record<Locale, string>;
  category: Record<Locale, string>;
  headline: Record<Locale, string>;
  headlineAccent: Record<Locale, string>;
  desc: Record<Locale, string>;
  overview: Record<Locale, string>;
  audienceSummary: Record<Locale, string>;
  audiences: Record<Locale, string[]>;
  items: Record<Locale, string[]>;
  note?: Record<Locale, string>;
  faqs: Record<Locale, ServiceFaqItem[]>;
  related: ServiceSlug[];
}

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    slug: 'real-estate-property',
    index: '01',
    image: '/images/architecture.png',
    imageAlt: {
      en: 'Illustrative warm sandstone architectural residence in golden evening light',
      kn: 'ಸಂಜೆಯ ಹೊಂಬಿಸಿಲಿನಲ್ಲಿ ಆಧುನಿಕ ಮರಳುಗಲ್ಲಿನ ವಸತಿ ವಾಸ್ತುಶಿಲ್ಪದ ಸಾಂಕೇತಿಕ ಚಿತ್ರಣ',
    },
    short: { en: 'Property', kn: 'ಆಸ್ತಿ' },
    name: { en: 'Real Estate & Property', kn: 'ರಿಯಲ್ ಎಸ್ಟೇಟ್ ಮತ್ತು ಆಸ್ತಿ' },
    category: { en: 'REAL ESTATE & PROPERTY', kn: 'ರಿಯಲ್ ಎಸ್ಟೇಟ್ ಮತ್ತು ಆಸ್ತಿ' },
    headline: {
      en: 'Find your place.',
      kn: 'ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಕಂಡುಕೊಳ್ಳಿ.',
    },
    headlineAccent: {
      en: 'Move forward with clarity.',
      kn: 'ಸ್ಪಷ್ಟತೆಯೊಂದಿಗೆ ಮುಂದುವರಿಯಿರಿ.',
    },
    desc: {
      en: 'Property buying, selling, rental and lease assistance shaped around your location and requirements.',
      kn: 'ನಿಮ್ಮ ಸ್ಥಳ ಮತ್ತು ಅಗತ್ಯಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ಆಸ್ತಿ ಖರೀದಿ, ಮಾರಾಟ, ಬಾಡಿಗೆ ಮತ್ತು ಗುತ್ತಿಗೆ ಸಹಾಯ.',
    },
    overview: {
      en: 'Whether you are considering a residential site, an independent house, land or a rental arrangement, KBL Enterprises provides a direct conversation to discuss your property requirements without navigating fragmented brokers or listing portals.',
      kn: 'ನೀವು ವಸತಿ ನಿವೇಶನ, ಸ್ವತಂತ್ರ ಮನೆ, ಜಮೀನು ಅಥವಾ ಬಾಡಿಗೆ ವ್ಯವಸ್ಥೆಯನ್ನು ಪರಿಗಣಿಸುತ್ತಿದ್ದರೆ, KBL ಎಂಟರ್‌ಪ್ರೈಸಸ್ ನಿಮ್ಮ ಆಸ್ತಿ ಅಗತ್ಯಗಳ ಕುರಿತು ನೇರ ಸಂವಾದಕ್ಕೆ ಅವಕಾಶ ನೀಡುತ್ತದೆ.',
    },
    audienceSummary: {
      en: 'Homebuyers, families, landowners and tenants seeking direct property guidance.',
      kn: 'ನೇರ ಆಸ್ತಿ ಮಾರ್ಗದರ್ಶನವನ್ನು ಬಯಸುವ ಮನೆ ಖರೀದಿದಾರರು, ಕುಟುಂಬಗಳು, ಭೂಮಾಲೀಕರು ಮತ್ತು ಬಾಡಿಗೆದಾರರು.',
    },
    audiences: {
      en: [
        'Families looking for residential sites, plots or independent houses',
        'Property owners exploring sale, rental or lease discussions',
        'Customers pairing property decisions with documentation or construction enquiries',
      ],
      kn: [
        'ವಸತಿ ನಿವೇಶನಗಳು, ಪ್ಲಾಟ್‌ಗಳು ಅಥವಾ ಮನೆಗಳನ್ನು ಹುಡುಕುತ್ತಿರುವ ಕುಟುಂಬಗಳು',
        'ಮಾರಾಟ, ಬಾಡಿಗೆ ಅಥವಾ ಗುತ್ತಿಗೆ ಚರ್ಚಿಸಲು ಬಯಸುವ ಆಸ್ತಿ ಮಾಲೀಕರು',
        'ಆಸ್ತಿ ನಿರ್ಧಾರಗಳೊಂದಿಗೆ ದಾಖಲಾತಿ ಅಥವಾ ನಿರ್ಮಾಣ ವಿಚಾರಣೆಯನ್ನು ಸಂಯೋಜಿಸುವ ಗ್ರಾಹಕರು',
      ],
    },
    items: {
      en: [
        'Property buying and selling',
        'Residential sites and plots',
        'Houses and land',
        'Rental assistance',
        'Lease assistance',
      ],
      kn: [
        'ಆಸ್ತಿ ಖರೀದಿ ಮತ್ತು ಮಾರಾಟ',
        'ವಸತಿ ನಿವೇಶನಗಳು ಮತ್ತು ಪ್ಲಾಟ್‌ಗಳು',
        'ಮನೆಗಳು ಮತ್ತು ಜಮೀನು',
        'ಬಾಡಿಗೆ ಸಹಾಯ',
        'ಗುತ್ತಿಗೆ ಸಹಾಯ',
      ],
    },
    note: {
      en: 'This website introduces our property assistance division; we do not publish live property listings or inventory here.',
      kn: 'ಈ ಜಾಲತಾಣವು ನಮ್ಮ ಆಸ್ತಿ ಸಹಾಯ ವಿಭಾಗವನ್ನು ಪರಿಚಯಿಸುತ್ತದೆ; ಇಲ್ಲಿ ಆಸ್ತಿ ಪಟ್ಟಿಗಳನ್ನು ಪ್ರಕಟಿಸಲಾಗುವುದಿಲ್ಲ.',
    },
    faqs: {
      en: [
        {
          q: 'How do I share a property requirement with KBL?',
          a: 'Call any of our listed phone numbers or prepare an enquiry noting whether you are looking to buy, sell, rent or lease along with your preferred area.',
        },
        {
          q: 'Can I combine property enquiries with documentation help?',
          a: 'Yes. You can discuss both property requirements and related registration or Khata documentation together during your enquiry.',
        },
      ],
      kn: [
        {
          q: 'KBL ನೊಂದಿಗೆ ಆಸ್ತಿ ಅಗತ್ಯವನ್ನು ಹೇಗೆ ಹಂಚಿಕೊಳ್ಳುವುದು?',
          a: 'ನಮ್ಮ ದೂರವಾಣಿ ಸಂಖ್ಯೆಗಳಿಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ನೀವು ಖರೀದಿ, ಮಾರಾಟ, ಬಾಡಿಗೆ ಅಥವಾ ಗುತ್ತಿಗೆ ಹುಡುಕುತ್ತಿದ್ದೀರಾ ಎಂಬುದನ್ನು ಆದ್ಯತೆಯ ಪ್ರದೇಶದೊಂದಿಗೆ ವಿಚಾರಣೆಯಲ್ಲಿ ತಿಳಿಸಿ.',
        },
        {
          q: 'ಆಸ್ತಿ ವಿಚಾರಣೆಯೊಂದಿಗೆ ದಾಖಲಾತಿ ಸಹಾಯವನ್ನು ಸೇರಿಸಬಹುದೇ?',
          a: 'ಹೌದು. ಆಸ್ತಿ ಅಗತ್ಯಗಳು ಮತ್ತು ಸಂಬಂಧಿತ ನೋಂದಣಿ ಅಥವಾ ಖಾತಾ ದಾಖಲಾತಿಗಳನ್ನು ಒಟ್ಟಿಗೆ ಚರ್ಚಿಸಬಹುದು.',
        },
      ],
    },
    related: ['registration-documentation', 'construction-planning', 'financial-assistance'],
  },
  {
    slug: 'registration-documentation',
    index: '02',
    image: '/images/documentation.jpg',
    imageAlt: {
      en: 'Illustrative archival property folios and fountain pen on a honed stone consultation desk',
      kn: 'ಕಲ್ಲಿನ ಮೇಜಿನ ಮೇಲೆ ದಾಖಲೆಗಳ ಕಡತಗಳು ಮತ್ತು ಲೇಖನಿಯ ಸಾಂಕೇತಿಕ ಚಿತ್ರಣ',
    },
    short: { en: 'Documentation', kn: 'ದಾಖಲಾತಿ' },
    name: { en: 'Registration & Documentation', kn: 'ನೋಂದಣಿ ಮತ್ತು ದಾಖಲಾತಿ' },
    category: { en: 'REGISTRATION & DOCUMENTATION', kn: 'ನೋಂದಣಿ ಮತ್ತು ದಾಖಲಾತಿ' },
    headline: {
      en: 'Important paperwork.',
      kn: 'ಪ್ರಮುಖ ದಾಖಲೆಗಳು.',
    },
    headlineAccent: {
      en: 'Simplified assistance.',
      kn: 'ಸರಳೀಕೃತ ಸಹಾಯ.',
    },
    desc: {
      en: 'Structured guidance for property registration, GBA E & A Khata assistance, property tax payments and paper registration.',
      kn: 'ಆಸ್ತಿ ನೋಂದಣಿ, GBA E & A ಖಾತಾ ಸಹಾಯ, ಆಸ್ತಿ ತೆರಿಗೆ ಪಾವತಿ ಮತ್ತು ಪೇಪರ್ ನೋಂದಣಿಗೆ ವ್ಯವಸ್ಥಿತ ಮಾರ್ಗದರ್ಶನ.',
    },
    overview: {
      en: 'Property and administrative paperwork often feels overwhelming when handled piecemeal. KBL Enterprises helps you organize your documentation enquiries clearly—from registration assistance and GBA E & A Khata support to property tax and legalization discussions.',
      kn: 'ಆಸ್ತಿ ಮತ್ತು ಆಡಳಿತಾತ್ಮಕ ದಾಖಲೆಗಳ ಪ್ರಕ್ರಿಯೆಯು ಗೊಂದಲಮಯವಾಗಿರಬಹುದು. ನೋಂದಣಿ ಸಹಾಯ, GBA E & A ಖಾತಾ, ಆಸ್ತಿ ತೆರಿಗೆ ಮತ್ತು ದಾಖಲೆಗಳ ಕಾನೂನುಬದ್ಧಗೊಳಿಸುವಿಕೆಯ ಕುರಿತು ಸ್ಪಷ್ಟ ಸಂವಾದ ಆರಂಭಿಸಲು KBL ನಿಮಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
    },
    audienceSummary: {
      en: 'Property owners, buyers, businesses and families preparing official paperwork.',
      kn: 'ಅಧಿಕೃತ ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತಿರುವ ಆಸ್ತಿ ಮಾಲೀಕರು, ಖರೀದಿದಾರರು, ವ್ಯವಹಾರಗಳು ಮತ್ತು ಕುಟುಂಬಗಳು.',
    },
    audiences: {
      en: [
        'Homeowners and plot buyers preparing for property registration',
        'Owners seeking GBA E & A Khata or property tax payment assistance',
        'Individuals and professionals needing document legalization guidance',
      ],
      kn: [
        'ಆಸ್ತಿ ನೋಂದಣಿಗೆ ಸಿದ್ಧರಾಗುತ್ತಿರುವ ಮನೆ ಮತ್ತು ನಿವೇಶನ ಖರೀದಿದಾರರು',
        'GBA E & A ಖಾತಾ ಅಥವಾ ಆಸ್ತಿ ತೆರಿಗೆ ಪಾವತಿ ಸಹಾಯ ಬಯಸುವ ಮಾಲೀಕರು',
        'ದಾಖಲೆಗಳ ಕಾನೂನುಬದ್ಧಗೊಳಿಸುವಿಕೆಯ ಮಾರ್ಗದರ್ಶನ ಅಗತ್ಯವಿರುವ ವ್ಯಕ್ತಿಗಳು ಮತ್ತು ವೃತ್ತಿಪರರು',
      ],
    },
    items: {
      en: [
        'Registration assistance',
        'GBA E & A Khata-related assistance',
        'GBA property tax payment assistance',
        'Legalization of documents',
        'Paper registration',
        'Documentation-related assistance',
      ],
      kn: [
        'ನೋಂದಣಿ ಸಹಾಯ',
        'GBA E & A ಖಾತಾ ಸಂಬಂಧಿತ ಸಹಾಯ',
        'GBA ಆಸ್ತಿ ತೆರಿಗೆ ಪಾವತಿ ಸಹಾಯ',
        'ದಾಖಲೆಗಳ ಕಾನೂನುಬದ್ಧಗೊಳಿಸುವಿಕೆ',
        'ಪೇಪರ್ ನೋಂದಣಿ',
        'ದಾಖಲಾತಿ ಸಂಬಂಧಿತ ಸಹಾಯ',
      ],
    },
    note: {
      en: 'Terminology reflects displayed service scope provisionally. KBL Enterprises provides private documentation assistance and is not a government authority; official eligibility, fees and timelines remain subject to the relevant department.',
      kn: 'ಇಲ್ಲಿರುವ ಪದಗಳು ಪ್ರಸ್ತುತ ಸೇವಾ ವ್ಯಾಪ್ತಿಯನ್ನು ತಾತ್ಕಾಲಿಕವಾಗಿ ಸೂಚಿಸುತ್ತವೆ. KBL ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಖಾಸಗಿ ದಾಖಲಾತಿ ಸಹಾಯವನ್ನು ನೀಡುತ್ತದೆ ಮತ್ತು ಯಾವುದೇ ಸರ್ಕಾರಿ ಪ್ರಾಧಿಕಾರವಲ್ಲ.',
    },
    faqs: {
      en: [
        {
          q: 'Does KBL guarantee government approval or fixed processing times?',
          a: 'No. Documentation assistance helps you understand and organize your requirements, while official approvals, statutory fees and processing timelines remain governed by the relevant authority.',
        },
        {
          q: 'What should I share before a documentation enquiry?',
          a: 'Mention the type of assistance—such as registration, Khata, tax payment or paper registration—along with the general property location.',
        },
      ],
      kn: [
        {
          q: 'KBL ಸರ್ಕಾರಿ ಅನುಮೋದನೆ ಅಥವಾ ನಿಗದಿತ ಸಮಯದ ಖಾತರಿ ನೀಡುತ್ತದೆಯೇ?',
          a: 'ಇಲ್ಲ. ದಾಖಲಾತಿ ಸಹಾಯವು ನಿಮ್ಮ ಅಗತ್ಯಗಳನ್ನು ವ್ಯವಸ್ಥಿತಗೊಳಿಸಲು ನೆರವಾಗುತ್ತದೆ; ಅಧಿಕೃತ ಅನುಮೋದನೆಗಳು ಮತ್ತು ಸಮಯವು ಸಂಬಂಧಿತ ಪ್ರಾಧಿಕಾರದ ನಿಯಮಗಳಿಗೆ ಒಳಪಟ್ಟಿರುತ್ತವೆ.',
        },
        {
          q: 'ದಾಖಲಾತಿ ವಿಚಾರಣೆಗೆ ಮುನ್ನ ನಾನು ಏನು ತಿಳಿಸಬೇಕು?',
          a: 'ನೋಂದಣಿ, ಖಾತಾ, ತೆರಿಗೆ ಪಾವತಿ ಅಥವಾ ಪೇಪರ್ ನೋಂದಣಿ ಮುಂತಾದ ಸಹಾಯದ ಪ್ರಕಾರ ಮತ್ತು ಆಸ್ತಿಯ ಸಾಮಾನ್ಯ ಸ್ಥಳವನ್ನು ತಿಳಿಸಿ.',
        },
      ],
    },
    related: ['real-estate-property', 'construction-planning', 'financial-assistance'],
  },
  {
    slug: 'construction-planning',
    index: '03',
    image: '/images/construction.jpg',
    imageAlt: {
      en: 'Illustrative architectural drafting table with rolled blueprints overlooking modern construction',
      kn: 'ಆಧುನಿಕ ಕಟ್ಟಡ ನಿರ್ಮಾಣ ಮತ್ತು ವಾಸ್ತುಶಿಲ್ಪ ಯೋಜನಾ ಮೇಜಿನ ಸಾಂಕೇತಿಕ ಚಿತ್ರಣ',
    },
    short: { en: 'Construction', kn: 'ನಿರ್ಮಾಣ' },
    name: { en: 'Construction & Planning', kn: 'ನಿರ್ಮಾಣ ಮತ್ತು ಯೋಜನೆ' },
    category: { en: 'CONSTRUCTION & PLANNING', kn: 'ನಿರ್ಮಾಣ ಮತ್ತು ಯೋಜನೆ' },
    headline: {
      en: 'Give your vision',
      kn: 'ನಿಮ್ಮ ಕನಸಿಗೆ',
    },
    headlineAccent: {
      en: 'a foundation.',
      kn: 'ಅಡಿಪಾಯ ಹಾಕಿ.',
    },
    desc: {
      en: 'Start thoughtful conversations around building construction, planning stages and structural requirements.',
      kn: 'ಕಟ್ಟಡ ನಿರ್ಮಾಣ, ಯೋಜನಾ ಹಂತಗಳು ಮತ್ತು ನಿರ್ಮಾಣ ಅಗತ್ಯಗಳ ಕುರಿತು ಸ್ಪಷ್ಟ ಸಂವಾದವನ್ನು ಆರಂಭಿಸಿ.',
    },
    overview: {
      en: 'Turning a site or building idea into a clear plan begins with an open requirement discussion. KBL Enterprises welcomes construction and planning enquiries tailored to your plot, scope and expectations.',
      kn: 'ನಿವೇಶನ ಅಥವಾ ಕಟ್ಟಡದ ಕಲ್ಪನೆಯನ್ನು ಸ್ಪಷ್ಟ ಯೋಜನೆಯನ್ನಾಗಿ ರೂಪಿಸಲು ಪ್ರಾರಂಭಿಕ ಚರ್ಚೆ ಅಗತ್ಯ. ನಿಮ್ಮ ನಿವೇಶನ ಮತ್ತು ವ್ಯಾಪ್ತಿಗೆ ಅನುಗುಣವಾದ ನಿರ್ಮಾಣ ಮತ್ತು ಯೋಜನಾ ವಿಚಾರಣೆಗಳನ್ನು KBL ಸ್ವಾಗತಿಸುತ್ತದೆ.',
    },
    audienceSummary: {
      en: 'Plot owners, residential builders and property developers discussing upcoming builds.',
      kn: 'ಮುಂಬರುವ ನಿರ್ಮಾಣದ ಕುರಿತು ಚರ್ಚಿಸುತ್ತಿರುವ ನಿವೇಶನ ಮಾಲೀಕರು, ಮನೆ ನಿರ್ಮಾಣದಾರರು ಮತ್ತು ಡೆವಲಪರ್‌ಗಳು.',
    },
    audiences: {
      en: [
        'Plot owners planning residential or mixed-use construction',
        'Families exploring building construction options after acquiring land',
        'Property developers initiating early construction requirement discussions',
      ],
      kn: [
        'ವಸತಿ ಅಥವಾ ಕಟ್ಟಡ ನಿರ್ಮಾಣವನ್ನು ಯೋಜಿಸುತ್ತಿರುವ ನಿವೇಶನ ಮಾಲೀಕರು',
        'ಜಮೀನು ಖರೀದಿಸಿದ ನಂತರ ಕಟ್ಟಡ ನಿರ್ಮಾಣದ ಆಯ್ಕೆಗಳನ್ನು ಅನ್ವೇಷಿಸುವ ಕುಟುಂಬಗಳು',
        'ಆರಂಭಿಕ ನಿರ್ಮಾಣ ಅಗತ್ಯಗಳ ಕುರಿತು ಚರ್ಚಿಸಲು ಬಯಸುವ ಪ್ರಾಪರ್ಟಿ ಡೆವಲಪರ್‌ಗಳು',
      ],
    },
    items: {
      en: [
        'Building construction',
        'Construction planning',
        'Construction requirement discussions',
      ],
      kn: [
        'ಕಟ್ಟಡ ನಿರ್ಮಾಣ',
        'ನಿರ್ಮಾಣ ಯೋಜನೆ',
        'ನಿರ್ಮಾಣ ಅಗತ್ಯಗಳ ಚರ್ಚೆ',
      ],
    },
    note: {
      en: 'Architectural visuals are illustrative. Specific construction scopes, drawings, timelines and estimates are discussed per project requirement and confirmed directly.',
      kn: 'ಚಿತ್ರಗಳು ಸಾಂಕೇತಿಕವಾಗಿವೆ. ನಿರ್ದಿಷ್ಟ ನಿರ್ಮಾಣ ವ್ಯಾಪ್ತಿ, ವೆಚ್ಚ ಮತ್ತು ಸಮಯವನ್ನು ಪ್ರತಿ ಯೋಜನೆಯ ಅಗತ್ಯಕ್ಕೆ ಅನುಗುಣವಾಗಿ ನೇರವಾಗಿ ಚರ್ಚಿಸಲಾಗುತ್ತದೆ.',
    },
    faqs: {
      en: [
        {
          q: 'Do you publish fixed per-square-foot construction rates online?',
          a: 'No. Construction costs depend on plot conditions, structural scope, materials and design preferences, so quotations are discussed after reviewing your requirement.',
        },
        {
          q: 'Can I discuss planning even before finalizing property registration?',
          a: 'Yes, early requirement discussions help clarify practical considerations alongside your property or documentation plans.',
        },
      ],
      kn: [
        {
          q: 'ನೀವು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ನಿಗದಿತ ಚದರ ಅಡಿ ದರಗಳನ್ನು ಪ್ರಕಟಿಸುತ್ತೀರಾ?',
          a: 'ಇಲ್ಲ. ನಿರ್ಮಾಣ ವೆಚ್ಚವು ನಿವೇಶನದ ಸ್ಥಿತಿ, ವಿನ್ಯಾಸ ಮತ್ತು ಅಗತ್ಯಗಳ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿರುವುದರಿಂದ ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿದ ನಂತರ ಚರ್ಚಿಸಲಾಗುತ್ತದೆ.',
        },
        {
          q: 'ಆಸ್ತಿ ನೋಂದಣಿ ಪೂರ್ಣಗೊಳ್ಳುವ ಮುನ್ನವೇ ಯೋಜನೆಯ ಬಗ್ಗೆ ಚರ್ಚಿಸಬಹುದೇ?',
          a: 'ಹೌದು, ಆರಂಭಿಕ ಚರ್ಚೆಯು ನಿಮ್ಮ ಆಸ್ತಿ ಮತ್ತು ದಾಖಲಾತಿ ಯೋಜನೆಗಳೊಂದಿಗೆ ಪ್ರಾಯೋಗಿಕ ಅಂಶಗಳನ್ನು ಸ್ಪಷ್ಟಪಡಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
        },
      ],
    },
    related: ['real-estate-property', 'registration-documentation', 'financial-assistance'],
  },
  {
    slug: 'financial-assistance',
    index: '04',
    image: '/images/finance.jpg',
    imageAlt: {
      en: 'Illustrative quiet advisory consultation room in warm timber and golden afternoon light',
      kn: 'ಹಣಕಾಸು ಸಲಹಾ ಸಂವಾದ ಕೊಠಡಿಯ ಸಾಂಕೇತಿಕ ಚಿತ್ರಣ',
    },
    short: { en: 'Finance', kn: 'ಹಣಕಾಸು' },
    name: { en: 'Loans & Financial Assistance', kn: 'ಸಾಲ ಮತ್ತು ಹಣಕಾಸು ಸಹಾಯ' },
    category: { en: 'LOANS & FINANCIAL ASSISTANCE', kn: 'ಸಾಲ ಮತ್ತು ಹಣಕಾಸು ಸಹಾಯ' },
    headline: {
      en: 'Explore options for',
      kn: 'ನಿಮ್ಮ ಹಣಕಾಸಿನ ಅಗತ್ಯಗಳಿಗೆ',
    },
    headlineAccent: {
      en: 'your financial needs.',
      kn: 'ಆಯ್ಕೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.',
    },
    desc: {
      en: 'Discuss bank loan assistance and vehicle refinancing options aligned with your circumstances.',
      kn: 'ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಗೆ ಅನುಗುಣವಾಗಿ ಬ್ಯಾಂಕ್ ಸಾಲ ಸಹಾಯ ಮತ್ತು ವಾಹನ ಮರುಹಣಕಾಸು ಆಯ್ಕೆಗಳ ಕುರಿತು ಚರ್ಚಿಸಿ.',
    },
    overview: {
      en: 'Property purchases, construction milestones and vehicle ownership frequently require structured financial support. KBL Enterprises helps you discuss bank loan assistance and vehicle refinancing enquiries clearly.',
      kn: 'ಆಸ್ತಿ ಖರೀದಿ, ನಿರ್ಮಾಣ ಹಂತಗಳು ಮತ್ತು ವಾಹನ ಮಾಲೀಕತ್ವಕ್ಕೆ ಹಲವೊಮ್ಮೆ ಹಣಕಾಸು ಸಹಾಯ ಅಗತ್ಯವಾಗುತ್ತದೆ. ಬ್ಯಾಂಕ್ ಸಾಲ ಸಹಾಯ ಮತ್ತು ವಾಹನ ಮರುಹಣಕಾಸು ವಿಚಾರಣೆಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಚರ್ಚಿಸಲು KBL ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
    },
    audienceSummary: {
      en: 'Property buyers, vehicle owners and commercial operators exploring financing assistance.',
      kn: 'ಹಣಕಾಸು ಸಹಾಯವನ್ನು ಅನ್ವೇಷಿಸುತ್ತಿರುವ ಆಸ್ತಿ ಖರೀದಿದಾರರು, ವಾಹನ ಮಾಲೀಕರು ಮತ್ತು ವಾಣಿಜ್ಯ ನಿರ್ವಾಹಕರು.',
    },
    audiences: {
      en: [
        'Homebuyers and construction customers exploring bank loan assistance',
        'Private vehicle owners considering refinancing enquiries',
        'Commercial vehicle operators reviewing refinancing options',
      ],
      kn: [
        'ಬ್ಯಾಂಕ್ ಸಾಲ ಸಹಾಯವನ್ನು ಅನ್ವೇಷಿಸುತ್ತಿರುವ ಮನೆ ಖರೀದಿದಾರರು ಮತ್ತು ನಿರ್ಮಾಣ ಗ್ರಾಹಕರು',
        'ಮರುಹಣಕಾಸು ವಿಚಾರಣೆ ಪರಿಗಣಿಸುತ್ತಿರುವ ಖಾಸಗಿ ವಾಹನ ಮಾಲೀಕರು',
        'ಮರುಹಣಕಾಸು ಆಯ್ಕೆಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿರುವ ವಾಣಿಜ್ಯ ವಾಹನ ನಿರ್ವಾಹಕರು',
      ],
    },
    items: {
      en: [
        'Bank loan assistance',
        'Vehicle refinancing',
      ],
      kn: [
        'ಬ್ಯಾಂಕ್ ಸಾಲ ಸಹಾಯ',
        'ವಾಹನ ಮರುಹಣಕಾಸು',
      ],
    },
    note: {
      en: 'Loan eligibility, interest terms, sanction limits and approval remain strictly subject to the relevant bank or lender’s assessment. KBL Enterprises does not guarantee loan approval.',
      kn: 'ಸಾಲದ ಅರ್ಹತೆ, ಬಡ್ಡಿದರ ಮತ್ತು ಅನುಮೋದನೆಯು ಸಂಬಂಧಿತ ಬ್ಯಾಂಕ್ ಅಥವಾ ಸಾಲದಾತರ ಮೌಲ್ಯಮಾಪನಕ್ಕೆ ಒಳಪಟ್ಟಿರುತ್ತದೆ. KBL ಸಾಲ ಅನುಮೋದನೆಯ ಖಾತರಿ ನೀಡುವುದಿಲ್ಲ.',
    },
    faqs: {
      en: [
        {
          q: 'Do you accept sensitive bank documents on this website?',
          a: 'No. Never submit financial credentials or sensitive identity documents online here. Start with a brief requirement summary and discuss details directly.',
        },
        {
          q: 'Are interest rates or approval guaranteed?',
          a: 'No. All loan terms, eligibility criteria and final approvals are determined solely by the participating bank or financial institution.',
        },
      ],
      kn: [
        {
          q: 'ಈ ಜಾಲತಾಣದಲ್ಲಿ ಬ್ಯಾಂಕ್ ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಬೇಕೇ?',
          a: 'ಇಲ್ಲ. ಇಲ್ಲಿ ಯಾವುದೇ ಸೂಕ್ಷ್ಮ ಹಣಕಾಸು ಅಥವಾ ಗುರುತಿನ ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಬೇಡಿ. ಸಂಕ್ಷಿಪ್ತ ವಿಚಾರಣೆಯೊಂದಿಗೆ ಪ್ರಾರಂಭಿಸಿ ನೇರವಾಗಿ ಚರ್ಚಿಸಿ.',
        },
        {
          q: 'ಬಡ್ಡಿದರ ಅಥವಾ ಸಾಲದ ಅನುಮೋದನೆ ಖಾತರಿಯಾಗಿದೆಯೇ?',
          a: 'ಇಲ್ಲ. ಎಲ್ಲಾ ಸಾಲದ ನಿಯಮಗಳು, ಅರ್ಹತೆ ಮತ್ತು ಅಂತಿಮ ಅನುಮೋದನೆಯನ್ನು ಸಂಬಂಧಿತ ಬ್ಯಾಂಕ್ ಅಥವಾ ಹಣಕಾಸು ಸಂಸ್ಥೆಯೇ ನಿರ್ಧರಿಸುತ್ತದೆ.',
        },
      ],
    },
    related: ['real-estate-property', 'automobile-rto', 'registration-documentation'],
  },
  {
    slug: 'automobile-rto',
    index: '05',
    image: '/images/automobile.jpg',
    imageAlt: {
      en: 'Illustrative dark executive sedan beside sandstone architecture at golden hour',
      kn: 'ಸಂಜೆಯ ಹೊಂಬಿಸಿಲಿನಲ್ಲಿ ಮರಳುಗಲ್ಲಿನ ವಾಸ್ತುಶಿಲ್ಪದ ಬಳಿ ನಿಂತಿರುವ ಕಾರಿನ ಸಾಂಕೇತಿಕ ಚಿತ್ರಣ',
    },
    short: { en: 'Automobile', kn: 'ವಾಹನ' },
    name: { en: 'Automobile & RTO Services', kn: 'ವಾಹನ ಮತ್ತು RTO ಸೇವೆಗಳು' },
    category: { en: 'AUTOMOBILE & RTO SERVICES', kn: 'ವಾಹನ ಮತ್ತು RTO ಸೇವೆಗಳು' },
    headline: {
      en: 'Your mobility.',
      kn: 'ನಿಮ್ಮ ಸಂಚಾರ.',
    },
    headlineAccent: {
      en: 'Our assistance.',
      kn: 'ನಮ್ಮ ಸಹಾಯ.',
    },
    desc: {
      en: 'Guidance across vehicle buying and selling, RTO work, insurance enquiries, interstate permits and refinancing.',
      kn: 'ವಾಹನ ಖರೀದಿ ಮತ್ತು ಮಾರಾಟ, RTO ಕೆಲಸ, ವಿಮಾ ವಿಚಾರಣೆ, ಅಂತರರಾಜ್ಯ ಪರವಾನಗಿ ಮತ್ತು ಮರುಹಣಕಾಸು ಸಹಾಯ.',
    },
    overview: {
      en: 'Managing a personal car or commercial vehicle often pairs transaction decisions with RTO paperwork, permits and insurance. KBL Enterprises brings these automotive enquiries together under one dependable conversation.',
      kn: 'ಖಾಸಗಿ ಕಾರು ಅಥವಾ ವಾಣಿಜ್ಯ ವಾಹನ ನಿರ್ವಹಣೆಯಲ್ಲಿ ಖರೀದಿ-ಮಾರಾಟದೊಂದಿಗೆ RTO ದಾಖಲೆಗಳು, ಪರವಾನಗಿ ಮತ್ತು ವಿಮೆ ಸೇರಿರುತ್ತವೆ. ಈ ಎಲ್ಲಾ ವಾಹನ ವಿಚಾರಣೆಗಳನ್ನು KBL ಒಂದೇ ವೇದಿಕೆಯಲ್ಲಿ ತರುತ್ತದೆ.',
    },
    audienceSummary: {
      en: 'Private motorists, used car buyers and commercial fleet operators.',
      kn: 'ಖಾಸಗಿ ವಾಹನ ಚಾಲಕರು, ಬಳಸಿದ ಕಾರು ಖರೀದಿದಾರರು ಮತ್ತು ವಾಣಿಜ್ಯ ವಾಹನ ನಿರ್ವಾಹಕರು.',
    },
    audiences: {
      en: [
        'Individuals enquiring about buying or selling used cars',
        'Commercial vehicle operators handling interstate permits or refinancing',
        'Motorists needing structured RTO-related or insurance enquiry assistance',
      ],
      kn: [
        'ಬಳಸಿದ ಕಾರುಗಳ ಖರೀದಿ ಅಥವಾ ಮಾರಾಟದ ಕುರಿತು ವಿಚಾರಿಸುವ ವ್ಯಕ್ತಿಗಳು',
        'ಅಂತರರಾಜ್ಯ ಪರವಾನಗಿ ಅಥವಾ ಮರುಹಣಕಾಸು ನಿರ್ವಹಿಸುವ ವಾಣಿಜ್ಯ ವಾಹನ ನಿರ್ವಾಹಕರು',
        'RTO ಸಂಬಂಧಿತ ಅಥವಾ ವಿಮಾ ವಿಚಾರಣೆ ಸಹಾಯ ಬಯಸುವ ವಾಹನ ಮಾಲೀಕರು',
      ],
    },
    items: {
      en: [
        'Vehicle buying and selling',
        'Used cars',
        'Commercial vehicles',
        'RTO-related assistance',
        'Vehicle insurance enquiries',
        'Interstate vehicle permits',
        'Vehicle refinancing',
      ],
      kn: [
        'ವಾಹನ ಖರೀದಿ ಮತ್ತು ಮಾರಾಟ',
        'ಬಳಸಿದ ಕಾರುಗಳು',
        'ವಾಣಿಜ್ಯ ವಾಹನಗಳು',
        'RTO ಸಂಬಂಧಿತ ಸಹಾಯ',
        'ವಾಹನ ವಿಮಾ ವಿಚಾರಣೆ',
        'ಅಂತರರಾಜ್ಯ ವಾಹನ ಪರವಾನಗಿ',
        'ವಾಹನ ಮರುಹಣಕಾಸು',
      ],
    },
    note: {
      en: 'This website does not list used vehicle inventory or guarantee statutory RTO timelines. All vehicle availability and documentation requirements are discussed directly.',
      kn: 'ಈ ಜಾಲತಾಣದಲ್ಲಿ ವಾಹನಗಳ ಮಾರಾಟ ಪಟ್ಟಿ ಇರುವುದಿಲ್ಲ. ಎಲ್ಲಾ ವಾಹನ ಮತ್ತು ದಾಖಲಾತಿ ವಿವರಗಳನ್ನು ನೇರವಾಗಿ ಚರ್ಚಿಸಲಾಗುತ್ತದೆ.',
    },
    faqs: {
      en: [
        {
          q: 'Can I browse available used cars on this website?',
          a: 'No. KBL Enterprises does not operate an online vehicle marketplace; share your vehicle requirement via phone or enquiry to discuss options directly.',
        },
        {
          q: 'Do you assist with commercial vehicle permits and refinancing?',
          a: 'Yes, both commercial vehicle enquiries—including interstate permits and refinancing discussions—can be initiated here.',
        },
      ],
      kn: [
        {
          q: 'ಈ ಜಾಲತಾಣದಲ್ಲಿ ಲಭ್ಯವಿರುವ ಬಳಸಿದ ಕಾರುಗಳನ್ನು ನೋಡಬಹುದೇ?',
          a: 'ಇಲ್ಲ. KBL ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಆನ್‌ಲೈನ್ ವಾಹನ ಮಾರುಕಟ್ಟೆಯಲ್ಲ; ನೇರವಾಗಿ ಆಯ್ಕೆಗಳನ್ನು ಚರ್ಚಿಸಲು ದೂರವಾಣಿ ಅಥವಾ ವಿಚಾರಣೆಯ ಮೂಲಕ ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.',
        },
        {
          q: 'ವಾಣಿಜ್ಯ ವಾಹನ ಪರವಾನಗಿ ಮತ್ತು ಮರುಹಣಕಾಸಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತೀರಾ?',
          a: 'ಹೌದು, ಅಂತರರಾಜ್ಯ ಪರವಾನಗಿ ಮತ್ತು ಮರುಹಣಕಾಸು ಚರ್ಚೆಗಳು ಸೇರಿದಂತೆ ವಾಣಿಜ್ಯ ವಾಹನ ವಿಚಾರಣೆಗಳನ್ನು ಇಲ್ಲಿ ಆರಂಭಿಸಬಹುದು.',
        },
      ],
    },
    related: ['financial-assistance', 'tours-travels', 'registration-documentation'],
  },
  {
    slug: 'tours-travels',
    index: '06',
    image: '/images/travel.jpg',
    imageAlt: {
      en: 'Illustrative touring vehicle along a sunlit tree-lined highway at dusk',
      kn: 'ಸಂಜೆಯ ಹೊಂಬಿಸಿಲಿನಲ್ಲಿ ಮರಗಳಿಂದ ಕೂಡಿದ ಹೆದ್ದಾರಿಯಲ್ಲಿ ಸಾಗುತ್ತಿರುವ ಪ್ರವಾಸಿ ವಾಹನದ ಸಾಂಕೇತಿಕ ಚಿತ್ರಣ',
    },
    short: { en: 'Travel', kn: 'ಪ್ರಯಾಣ' },
    name: { en: 'Tours & Travels', kn: 'ಪ್ರವಾಸ ಮತ್ತು ಪ್ರಯಾಣ' },
    category: { en: 'TOURS & TRAVELS', kn: 'ಪ್ರವಾಸ ಮತ್ತು ಪ್ರಯಾಣ' },
    headline: {
      en: 'Making every journey',
      kn: 'ಪ್ರತಿ ಪ್ರಯಾಣವನ್ನು',
    },
    headlineAccent: {
      en: 'more convenient.',
      kn: 'ಹೆಚ್ಚು ಅನುಕೂಲಕರವಾಗಿಸಿ.',
    },
    desc: {
      en: 'Enquire about local vehicle rentals, travel requirements and 4-hour, 8-hour or 12-hour travel packages.',
      kn: 'ಸ್ಥಳೀಯ ವಾಹನ ಬಾಡಿಗೆ, ಪ್ರಯಾಣದ ಅಗತ್ಯಗಳು ಮತ್ತು 4, 8 ಅಥವಾ 12 ಗಂಟೆಗಳ ಪ್ರಯಾಣ ಪ್ಯಾಕೇಜ್‌ಗಳ ಕುರಿತು ವಿಚಾರಿಸಿ.',
    },
    overview: {
      en: 'Whether planning a short city itinerary, family travel or a full-day trip, KBL Enterprises lets you discuss vehicle rental requirements and hourly package options directly over a quick call or enquiry.',
      kn: 'ಸಣ್ಣ ನಗರ ಪ್ರವಾಸ, ಕುಟುಂಬ ಪ್ರಯಾಣ ಅಥವಾ ಪೂರ್ಣ ದಿನದ ಪ್ರಯಾಣಕ್ಕಾಗಿ ವಾಹನ ಬಾಡಿಗೆ ಮತ್ತು ಗಂಟೆಗಳ ಪ್ಯಾಕೇಜ್ ಆಯ್ಕೆಗಳನ್ನು ನೇರ ಕರೆ ಅಥವಾ ವಿಚಾರಣೆಯ ಮೂಲಕ ಚರ್ಚಿಸಬಹುದು.',
    },
    audienceSummary: {
      en: 'Individuals, families, visiting guests and corporate travellers.',
      kn: 'ವ್ಯಕ್ತಿಗಳು, ಕುಟುಂಬಗಳು, ಅತಿಥಿಗಳು ಮತ್ತು ವ್ಯಾಪಾರ ಪ್ರಯಾಣಿಕರು.',
    },
    audiences: {
      en: [
        'Families and individuals planning local or outstation travel',
        'Professionals needing 4-hour, 8-hour or 12-hour vehicle packages',
        'Visitors coordinating multi-stop city schedules',
      ],
      kn: [
        'ಸ್ಥಳೀಯ ಅಥವಾ ಹೊರವಲಯದ ಪ್ರಯಾಣ ಯೋಜಿಸುತ್ತಿರುವ ಕುಟುಂಬಗಳು ಮತ್ತು ವ್ಯಕ್ತಿಗಳು',
        '4, 8 ಅಥವಾ 12 ಗಂಟೆಗಳ ವಾಹನ ಪ್ಯಾಕೇಜ್ ಅಗತ್ಯವಿರುವ ವೃತ್ತಿಪರರು',
        'ಬಹು ನಿಲ್ದಾಣಗಳ ನಗರ ಪ್ರಯಾಣವನ್ನು ಯೋಜಿಸುತ್ತಿರುವ ಅತಿಥಿಗಳು',
      ],
    },
    items: {
      en: [
        'Vehicle rental enquiries',
        'Travel requirements',
        '4-hour packages',
        '8-hour packages',
        '12-hour packages',
      ],
      kn: [
        'ವಾಹನ ಬಾಡಿಗೆ ವಿಚಾರಣೆ',
        'ಪ್ರಯಾಣದ ಅಗತ್ಯಗಳು',
        '4 ಗಂಟೆಗಳ ಪ್ಯಾಕೇಜ್',
        '8 ಗಂಟೆಗಳ ಪ್ಯಾಕೇಜ್',
        '12 ಗಂಟೆಗಳ ಪ್ಯಾಕೇಜ್',
      ],
    },
    note: {
      en: 'Package pricing, fleet availability, distance limits and the formal relationship with the adjacent travel signboard are subject to direct confirmation prior to booking.',
      kn: 'ಪ್ಯಾಕೇಜ್ ದರ, ವಾಹನ ಲಭ್ಯತೆ, ದೂರದ ಮಿತಿಗಳು ಮತ್ತು ಪ್ರವಾಸ ವಿಭಾಗದ ಸಂಬಂಧಿತ ವಿವರಗಳು ನೇರ ದೃಢೀಕರಣಕ್ಕೆ ಒಳಪಟ್ಟಿರುತ್ತವೆ.',
    },
    faqs: {
      en: [
        {
          q: 'Can I book or pay for a vehicle online here?',
          a: 'No. This website prepares your travel enquiry without online reservations or payments. Call our listed numbers or prepare an enquiry to confirm package availability.',
        },
        {
          q: 'What should I include in a travel package enquiry?',
          a: 'Share your preferred duration (4, 8 or 12 hours), expected date, pickup area and approximate itinerary.',
        },
      ],
      kn: [
        {
          q: 'ಇಲ್ಲಿ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ವಾಹನವನ್ನು ಬುಕ್ ಅಥವಾ ಪಾವತಿ ಮಾಡಬಹುದೇ?',
          a: 'ಇಲ್ಲ. ಈ ಜಾಲತಾಣವು ಆನ್‌ಲೈನ್ ಬುಕಿಂಗ್ ಅಥವಾ ಪಾವತಿ ಇಲ್ಲದೆ ನಿಮ್ಮ ಪ್ರಯಾಣ ವಿಚಾರಣೆಯನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತದೆ. ಪ್ಯಾಕೇಜ್ ಲಭ್ಯತೆಯನ್ನು ದೃಢಪಡಿಸಲು ಕರೆ ಮಾಡಿ ಅಥವಾ ವಿಚಾರಣೆ ಸಿದ್ಧಪಡಿಸಿ.',
        },
        {
          q: 'ಪ್ರಯಾಣ ಪ್ಯಾಕೇಜ್ ವಿಚಾರಣೆಯಲ್ಲಿ ನಾನು ಏನು ತಿಳಿಸಬೇಕು?',
          a: 'ನಿಮ್ಮ ಆದ್ಯತೆಯ ಅವಧಿ (4, 8 ಅಥವಾ 12 ಗಂಟೆಗಳು), ದಿನಾಂಕ, ಪಿಕಪ್ ಪ್ರದೇಶ ಮತ್ತು ಅಂದಾಜು ಮಾರ್ಗವನ್ನು ತಿಳಿಸಿ.',
        },
      ],
    },
    related: ['automobile-rto', 'real-estate-property', 'financial-assistance'],
  },
];

export function getServiceBySlug(slug: ServiceSlug): ServiceDivision {
  return SERVICE_DIVISIONS.find((s) => s.slug === slug) ?? SERVICE_DIVISIONS[0];
}
