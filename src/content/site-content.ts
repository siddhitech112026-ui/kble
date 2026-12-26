import type { Locale } from '@/config/business';

export interface NavItem {
  label: string;
  href: string;
  hasMegaMenu?: boolean;
}

export interface StoryChapter {
  number: string;
  tag: string;
  title: string;
  description: string;
  servicesLabel: string;
  image: string;
  imageAlt: string;
}

export interface AudienceGroup {
  title: string;
  description: string;
  relevantDivisions: string[];
}

export interface WhyItem {
  index: string;
  title: string;
  description: string;
}

export interface ProcessStage {
  index: string;
  title: string;
  summary: string;
  detail: string;
}

export interface FaqEntry {
  q: string;
  a: string;
}

export interface SiteContent {
  nav: {
    items: NavItem[];
    cta: string;
    languageLabel: string;
    languageTarget: Locale;
    megaMenuTitle: string;
    megaMenuSubtitle: string;
    megaMenuViewAll: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  };
  hero: {
    eyebrow: string;
    line1: string;
    line2Accent: string;
    line3: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    scrollHint: string;
    bottomTag: string;
    imageAlt: string;
  };
  stripLabel: string;
  aboutIntro: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    body: string;
    cta: string;
    statement: string;
  };
  expertise: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    exploreLabel: string;
    forLabel: string;
  };
  showroom: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    explorePrefix: string;
    previousLabel: string;
    nextLabel: string;
    highlightsLabel: string;
  };
  story: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    footnote: string;
    chapters: StoryChapter[];
  };
  whoWeServe: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    pageHeadlineStart: string;
    pageHeadlineAccent: string;
    pageIntro: string;
    groups: AudienceGroup[];
  };
  whyKbl: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    items: WhyItem[];
  };
  process: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    linkLabel: string;
    pageHeadlineStart: string;
    pageHeadlineAccent: string;
    pageIntro: string;
    note: string;
    stages: ProcessStage[];
  };
  quotation: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    body: string;
    cta: string;
  };
  faq: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    items: FaqEntry[];
  };
  contactSplit: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    body: string;
    directCallLabel: string;
    enquiryCta: string;
    whatsappPending: string;
  };
  aboutPage: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    lead: string;
    paragraphs: string[];
    approachTitle: string;
    approachBody: string;
    notice: string;
    cta: string;
  };
  servicesPage: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    exploreCta: string;
  };
  serviceDetail: {
    breadcrumbHome: string;
    breadcrumbServices: string;
    howWeHelpEyebrow: string;
    howWeHelpTitleStart: string;
    howWeHelpTitleAccent: string;
    offeringsTitle: string;
    whoItsForTitle: string;
    processEyebrow: string;
    processTitleStart: string;
    processTitleAccent: string;
    faqTitle: string;
    relatedEyebrow: string;
    relatedTitle: string;
    ctaButton: string;
  };
  enquiryPage: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    fields: {
      name: string;
      namePlaceholder: string;
      mobile: string;
      mobilePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      service: string;
      servicePlaceholder: string;
      multipleServicesOption: string;
      location: string;
      locationPlaceholder: string;
      contactMethod: string;
      contactPhone: string;
      contactEmail: string;
      requirement: string;
      requirementPlaceholder: string;
      consent: string;
      submit: string;
    };
    errors: {
      nameRequired: string;
      mobileInvalid: string;
      emailInvalid: string;
      serviceRequired: string;
      requirementShort: string;
      consentRequired: string;
    };
    result: {
      heading: string;
      copyButton: string;
      copiedButton: string;
      resetButton: string;
      whatsappNote: string;
    };
  };
  privacyPage: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    intro: string;
    points: { title: string; body: string }[];
  };
  island: {
    collapsedLabel: string;
    closeLabel: string;
    heading: string;
    subheading: string;
    callPrefix: string;
    enquiryAction: string;
    serviceEnquiryPrefix: string;
    whatsappNote: string;
  };
  footer: {
    exploreHeading: string;
    servicesHeading: string;
    contactHeading: string;
    prepareEnquiry: string;
    privacyLabel: string;
    confirmationNote: string;
    copyrightSuffix: string;
  };
  notFound: {
    eyebrow: string;
    title: string;
    body: string;
    cta: string;
  };
}

export const SITE_CONTENT: Record<Locale, SiteContent> = {
  en: {
    nav: {
      items: [
        { label: 'Home', href: '/' },
        { label: 'About', href: '/about' },
        { label: 'Services', href: '/services', hasMegaMenu: true },
        { label: 'Who We Serve', href: '/who-we-serve' },
        { label: 'Our Process', href: '/process' },
        { label: 'Contact', href: '/contact' },
      ],
      cta: 'Request an Enquiry',
      languageLabel: 'ಕನ್ನಡ',
      languageTarget: 'kn',
      megaMenuTitle: 'Six Service Divisions',
      megaMenuSubtitle: 'One unified enterprise for everyday and major decisions.',
      megaMenuViewAll: 'View all divisions',
      menuOpenLabel: 'Open navigation menu',
      menuCloseLabel: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'PROPERTY · DOCUMENTATION · MOBILITY',
      line1: 'Your needs.',
      line2Accent: 'Our expertise.',
      line3: 'One destination.',
      subtitle:
        'Bringing together property, documentation, construction, financial assistance, automobile and travel services to simplify your everyday requirements.',
      primaryCta: 'Explore Our Services',
      secondaryCta: 'Discuss Your Requirement',
      scrollHint: 'SCROLL TO DISCOVER',
      bottomTag: 'SIX DIVISIONS · ONE ENTERPRISE',
      imageAlt: 'Illustrative warm sandstone residence framed by trees in golden evening light',
    },
    stripLabel: 'Six specialized divisions within one enterprise',
    aboutIntro: {
      eyebrow: 'ABOUT KBL ENTERPRISES',
      titleStart: 'More than a service provider.',
      titleAccent: 'Your partner in everyday decisions.',
      body: 'Important property, documentation, construction, financial and vehicle requirements rarely stand alone. Kalabhairaveshwara Enterprises brings six dedicated service divisions together under one roof so you always have a single, approachable point of contact.',
      cta: 'Discover our enterprise',
      statement: 'Different needs. One enterprise. Many possibilities.',
    },
    expertise: {
      eyebrow: 'OUR EXPERTISE',
      titleStart: 'Comprehensive services.',
      titleAccent: 'Simplified experiences.',
      subtitle:
        'Six organized business divisions designed to help individuals, families and businesses start the right conversation.',
      exploreLabel: 'Explore service',
      forLabel: 'Relevant for',
    },
    showroom: {
      eyebrow: 'THE KBL EXPERIENCE',
      titleStart: 'One enterprise.',
      titleAccent: 'Many possibilities.',
      subtitle:
        'Select any division to explore how KBL Enterprises assists across property, paperwork, construction, finance, automobiles and travel.',
      explorePrefix: 'Explore',
      previousLabel: 'Previous division',
      nextLabel: 'Next division',
      highlightsLabel: 'Key areas of assistance',
    },
    story: {
      eyebrow: 'VISUAL CUSTOMER JOURNEY',
      titleStart: 'At every important step,',
      titleAccent: 'we’re here to assist.',
      footnote: 'An illustrative customer narrative; every requirement is discussed individually.',
      chapters: [
        {
          number: '01 / FIND',
          tag: 'Property & Sites',
          title: 'Finding your place.',
          description:
            'Explore property buying, selling, residential plot, house, land, rental or lease assistance tailored to what you are looking for.',
          servicesLabel: 'Real Estate & Property',
          image: '/images/architecture.png',
          imageAlt: 'Contemporary Indian residence bathed in warm evening light',
        },
        {
          number: '02 / PREPARE',
          tag: 'Paperwork & Financing',
          title: 'Getting the essentials in order.',
          description:
            'Discuss registration assistance, GBA E & A Khata, property tax, document legalization and bank loan assistance in a structured way.',
          servicesLabel: 'Registration, Documentation & Finance',
          image: '/images/documentation.jpg',
          imageAlt: 'Archival folios and consultation desk in warm sunlight',
        },
        {
          number: '03 / BUILD',
          tag: 'Architecture & Execution',
          title: 'Turning plans into possibilities.',
          description:
            'Begin thoughtful construction planning and building construction discussions aligned with your site and goals.',
          servicesLabel: 'Construction & Planning',
          image: '/images/construction.jpg',
          imageAlt: 'Architectural drafting table overlooking a building under construction',
        },
        {
          number: '04 / MOVE',
          tag: 'Vehicles & Journeys',
          title: 'Moving through life.',
          description:
            'Discuss used cars, commercial vehicles, RTO assistance, interstate permits, refinancing and 4, 8 or 12-hour travel packages.',
          servicesLabel: 'Automobile, RTO & Travel',
          image: '/images/travel.jpg',
          imageAlt: 'Touring vehicle along a tree-lined South Indian highway at dusk',
        },
      ],
    },
    whoWeServe: {
      eyebrow: 'WHO WE SERVE',
      titleStart: 'Diverse customers.',
      titleAccent: 'Focused attention.',
      subtitle: 'How individuals, property owners, operators and businesses work with KBL Enterprises.',
      pageHeadlineStart: 'Different people.',
      pageHeadlineAccent: 'Different possibilities.',
      pageIntro:
        'Explore how each division connects to practical everyday and milestone requirements across households, motorists and enterprises.',
      groups: [
        {
          title: 'Individuals & Families',
          description: 'Everyday property, documentation, personal vehicle and family travel enquiries handled through one reachable contact.',
          relevantDivisions: ['Property', 'Documentation', 'Travel'],
        },
        {
          title: 'Homebuyers & Property Owners',
          description: 'Assistance spanning property buying or selling, rental/lease discussions, registration, Khata and property tax paperwork.',
          relevantDivisions: ['Property', 'Documentation', 'Finance'],
        },
        {
          title: 'Property Developers',
          description: 'Discussions around land, planning coordination, building construction and structured documentation assistance.',
          relevantDivisions: ['Property', 'Construction', 'Documentation'],
        },
        {
          title: 'Construction Customers',
          description: 'Requirement-first conversations covering building construction, planning considerations and related bank loan enquiries.',
          relevantDivisions: ['Construction', 'Finance'],
        },
        {
          title: 'Vehicle Owners & Buyers',
          description: 'Support for buying or selling used cars, RTO assistance, vehicle insurance enquiries and refinancing discussions.',
          relevantDivisions: ['Automobile', 'Finance'],
        },
        {
          title: 'Commercial Vehicle Operators',
          description: 'Focused assistance for commercial vehicle transactions, interstate vehicle permits, RTO work and refinancing.',
          relevantDivisions: ['Automobile', 'Finance'],
        },
        {
          title: 'Businesses & Professionals',
          description: 'Convenient handling of documentation legalization, property leases, commercial mobility and hourly travel needs.',
          relevantDivisions: ['Documentation', 'Property', 'Travel'],
        },
        {
          title: 'Travellers',
          description: 'Direct enquiries for vehicle rentals and flexible 4-hour, 8-hour or 12-hour travel packages.',
          relevantDivisions: ['Travel'],
        },
      ],
    },
    whyKbl: {
      eyebrow: 'WHY KBL ENTERPRISES',
      titleStart: 'Different requirements.',
      titleAccent: 'One place to begin.',
      items: [
        {
          index: '01',
          title: 'Multiple services through one enterprise',
          description: 'Connect across property, documentation, construction, finance, vehicles and travel without starting over each time.',
        },
        {
          index: '02',
          title: 'Requirement-focused assistance',
          description: 'Every conversation begins by listening to your actual situation rather than forcing fixed online packages.',
        },
        {
          index: '03',
          title: 'Direct communication',
          description: 'Speak directly with the business over phone or prepare a tailored enquiry for prompt human follow-up.',
        },
        {
          index: '04',
          title: 'Documentation support',
          description: 'Clear guidance on organizing registration, Khata, property tax, RTO and permit-related paperwork.',
        },
        {
          index: '05',
          title: 'Convenient enquiries',
          description: 'Reach out from desktop or mobile with preselected service context whenever a need arises.',
        },
        {
          index: '06',
          title: 'Personalized service discussions',
          description: 'Applicable charges, documents and next steps are discussed transparently for your specific requirement.',
        },
      ],
    },
    process: {
      eyebrow: 'OUR PROCESS',
      titleStart: 'From your first enquiry',
      titleAccent: 'to the next step.',
      linkLabel: 'View full process',
      pageHeadlineStart: 'A straightforward path',
      pageHeadlineAccent: 'from enquiry to clarity.',
      pageIntro:
        'We keep the process conversational and transparent. Requirements, supporting documents, applicable charges and timelines vary by request and are always clarified directly.',
      note: 'Each division adapts to individual requirements; no universal turnaround times or guaranteed statutory outcomes are implied.',
      stages: [
        {
          index: '01',
          title: 'Share your requirement',
          summary: 'Tell us which service division—or combination of services—you are exploring.',
          detail: 'Call one of our listed phone numbers or prepare an enquiry noting your preferred area, service category and basic context.',
        },
        {
          index: '02',
          title: 'Discuss the details',
          summary: 'Review your situation, questions and relevant paperwork options directly.',
          detail: 'We clarify what the requirement involves—whether property terms, Khata/RTO formalities, construction scope or travel duration.',
        },
        {
          index: '03',
          title: 'Receive guidance & quotation',
          summary: 'Understand the practical next steps and applicable service charges.',
          detail: 'Because every request differs, applicable charges, third-party/statutory criteria and conditions are discussed individually.',
        },
        {
          index: '04',
          title: 'Proceed with assistance',
          summary: 'Coordinate the agreed assistance smoothly with KBL Enterprises.',
          detail: 'Move forward at your pace with clear communication and a single dependable point of contact.',
        },
      ],
    },
    quotation: {
      eyebrow: 'TAILORED TO YOUR REQUIREMENT',
      titleStart: 'Every requirement is different.',
      titleAccent: 'Let’s find the right way forward.',
      body: 'Because property, documentation, construction, financing, vehicle and travel requirements vary significantly from person to person, service charges and next steps are discussed individually rather than forced into fixed tiers.',
      cta: 'Request an Enquiry',
    },
    faq: {
      eyebrow: 'QUESTIONS & ANSWERS',
      titleStart: 'Good to know',
      titleAccent: 'before you begin.',
      items: [
        {
          q: 'What service divisions does Kalabhairaveshwara Enterprises offer?',
          a: 'KBL Enterprises organizes its services across six divisions: Real Estate & Property, Registration & Documentation, Construction & Planning, Loans & Financial Assistance, Automobile & RTO Services, and Tours & Travels.',
        },
        {
          q: 'How can I contact the enterprise to discuss a requirement?',
          a: 'You can call +91 88844 40562, +91 88844 40572, or +91 96867 62491 directly, or use the Request an Enquiry page to prepare a structured requirement message.',
        },
        {
          q: 'Do you list available properties or used vehicles on this website?',
          a: 'No. This is a corporate service showcase, not a property or vehicle marketplace. Share your requirement with us directly to discuss suitable options.',
        },
        {
          q: 'Can I enquire about multiple services together?',
          a: 'Yes. Many customers combine property with documentation, construction with bank loan enquiries, or vehicle purchases with RTO and insurance assistance. Select "Multiple services" on the enquiry form.',
        },
        {
          q: 'What property assistance can I discuss with KBL?',
          a: 'You can discuss property buying and selling, residential sites and plots, houses and land, as well as rental and lease assistance.',
        },
        {
          q: 'What registration and documentation assistance is available?',
          a: 'Displayed services include registration assistance, GBA E & A Khata-related assistance, GBA property tax payment assistance, legalization of documents, paper registration and related documentation support. Statutory approvals remain subject to the relevant authority.',
        },
        {
          q: 'How do construction and planning enquiries work?',
          a: 'Share your site context and whether you are looking for building construction, construction planning or an initial requirement discussion. Estimates are discussed after understanding your scope.',
        },
        {
          q: 'Does KBL guarantee bank loan or vehicle refinancing approval?',
          a: 'No. KBL provides bank loan assistance and vehicle refinancing enquiries, while eligibility, interest terms and final sanction remain strictly subject to the relevant bank or lender.',
        },
        {
          q: 'What vehicle and RTO services are covered?',
          a: 'Enquiries cover buying and selling used cars and commercial vehicles, RTO-related assistance, vehicle insurance enquiries, interstate vehicle permits and vehicle refinancing.',
        },
        {
          q: 'How do the 4-hour, 8-hour and 12-hour travel packages work?',
          a: 'You can enquire about vehicle rentals and 4, 8 or 12-hour travel packages by sharing your date and pickup location. Package rates, fleet availability and conditions are confirmed directly.',
        },
        {
          q: 'How are service charges determined?',
          a: 'Charges depend on the specific division, paperwork scope, location and requirements involved. After reviewing your enquiry, applicable charges are discussed transparently.',
        },
      ],
    },
    contactSplit: {
      eyebrow: 'GET IN TOUCH',
      titleStart: 'Let’s discuss',
      titleAccent: 'what you need.',
      body: 'Call any of our confirmed numbers directly or prepare a local enquiry summary ready to share during your conversation.',
      directCallLabel: 'Confirmed phone lines',
      enquiryCta: 'Open full enquiry form',
      whatsappPending: 'Direct WhatsApp click-to-chat will be enabled once the primary WhatsApp number is confirmed by the owner.',
    },
    aboutPage: {
      eyebrow: 'ABOUT KBL ENTERPRISES',
      titleStart: 'One enterprise.',
      titleAccent: 'A broader perspective.',
      lead: 'Kalabhairaveshwara Enterprises brings six essential everyday and milestone services together under one clear, approachable corporate identity.',
      paragraphs: [
        'People rarely encounter major decisions in neat isolation. Buying a residential plot brings registration and Khata documentation; planning a home brings construction and bank loan conversations; owning or operating a vehicle involves RTO formalities, insurance, permits or refinancing.',
        'Rather than leaving customers to piece together fragmented contacts for each step, KBL Enterprises organizes these six capabilities—Property, Documentation, Construction, Financial Assistance, Automobile & RTO, and Tours & Travels—as coordinated divisions within one enterprise.',
        'Our proposed approach centers on direct, personal communication: listening to your exact requirement first, explaining what documentation or steps may apply, and discussing service charges transparently before you proceed.',
      ],
      approachTitle: 'Our proposed customer philosophy',
      approachBody: 'Clear communication, requirement-led guidance and dependable coordination across every division—without pressure, hidden portals or generic automation.',
      notice: 'Note: Proposed corporate brand philosophy, logo modernization and travel division relationship details are documented for owner confirmation prior to commercial publication.',
      cta: 'Explore all six divisions',
    },
    servicesPage: {
      eyebrow: 'OUR EXPERTISE',
      titleStart: 'Different needs.',
      titleAccent: 'Comprehensive assistance.',
      subtitle: 'Explore each of the six KBL Enterprises divisions to review advertised capabilities, customer audiences and enquiry options.',
      exploreCta: 'Explore division',
    },
    serviceDetail: {
      breadcrumbHome: 'Home',
      breadcrumbServices: 'Services',
      howWeHelpEyebrow: 'HOW WE CAN HELP',
      howWeHelpTitleStart: 'Let’s discuss',
      howWeHelpTitleAccent: 'what matters to you.',
      offeringsTitle: 'What we can assist you with',
      whoItsForTitle: 'Who commonly enquires',
      processEyebrow: 'YOUR NEXT STEP',
      processTitleStart: 'A conversation is',
      processTitleAccent: 'where it begins.',
      faqTitle: 'Division questions',
      relatedEyebrow: 'EXPLORE MORE',
      relatedTitle: 'Related KBL divisions',
      ctaButton: 'Enquire about this service',
    },
    enquiryPage: {
      eyebrow: 'START A CONVERSATION',
      titleStart: 'Your requirement.',
      titleAccent: 'A personalized discussion.',
      subtitle: 'Prepare a structured enquiry locally on your device. No personal information is transmitted or stored in browser storage.',
      fields: {
        name: 'Full name',
        namePlaceholder: 'Enter your full name',
        mobile: 'Mobile number',
        mobilePlaceholder: '10-digit mobile number',
        email: 'Email address (optional)',
        emailPlaceholder: 'you@example.com',
        service: 'Service division',
        servicePlaceholder: 'Select a service division',
        multipleServicesOption: 'Multiple services',
        location: 'Preferred location (optional)',
        locationPlaceholder: 'Area, city or preferred locality',
        contactMethod: 'Preferred contact method',
        contactPhone: 'Phone call',
        contactEmail: 'Email',
        requirement: 'Tell us about your requirement',
        requirementPlaceholder: 'Briefly describe what assistance you are looking for...',
        consent: 'I understand this demonstration prepares the enquiry summary locally on my device without sending data to a server.',
        submit: 'Prepare enquiry summary',
      },
      errors: {
        nameRequired: 'Please enter your full name (at least 2 characters).',
        mobileInvalid: 'Please enter a valid 10+ digit mobile number.',
        emailInvalid: 'Please enter a valid email address or leave this blank.',
        serviceRequired: 'Please select a service division.',
        requirementShort: 'Please describe your requirement in at least 10 characters.',
        consentRequired: 'Please confirm that you understand this local demonstration.',
      },
      result: {
        heading: 'Prepared Enquiry Summary',
        copyButton: 'Copy enquiry message',
        copiedButton: 'Copied to clipboard',
        resetButton: 'Prepare another enquiry',
        whatsappNote: 'WhatsApp click-to-chat is disabled until a verified enterprise WhatsApp number is confirmed.',
      },
    },
    privacyPage: {
      eyebrow: 'PRIVACY & DEMONSTRATION NOTICE',
      titleStart: 'Frontend-only clarity.',
      titleAccent: 'Your data stays with you.',
      intro: 'This website is a static, frontend-only corporate demonstration built for Kalabhairaveshwara Enterprises prior to public release.',
      points: [
        {
          title: 'No server transmission',
          body: 'Submitting the enquiry form validates your input in your browser and formats a text summary locally. Nothing is sent over the network to any server, database or CRM.',
        },
        {
          title: 'No localStorage persistence',
          body: 'Personal contact details entered in the enquiry form are never saved to localStorage, sessionStorage or tracking cookies.',
        },
        {
          title: 'Direct telephone calls',
          body: 'Clicking a telephone link initiates a standard phone call from your device using the three confirmed phone numbers visible on enterprise signage.',
        },
        {
          title: 'Pending publication review',
          body: 'Search indexing is disabled (noindex) until business credentials, address, WhatsApp number and Kannada translations are formally approved by the owner.',
        },
      ],
    },
    island: {
      collapsedLabel: 'How can we help?',
      closeLabel: 'Close contact assistant',
      heading: 'Start a conversation',
      subheading: 'Call KBL directly or prepare a requirement enquiry.',
      callPrefix: 'Call',
      enquiryAction: 'Request assistance',
      serviceEnquiryPrefix: 'Enquire about',
      whatsappNote: 'WhatsApp number pending confirmation',
    },
    footer: {
      exploreHeading: 'EXPLORE',
      servicesHeading: 'OUR DIVISIONS',
      contactHeading: 'CONNECT DIRECTLY',
      prepareEnquiry: 'Prepare an enquiry',
      privacyLabel: 'Privacy & Demo Notice',
      confirmationNote: 'Demonstration build (noindex). Logo, travel relationship & business specifics await owner confirmation.',
      copyrightSuffix: 'Kalabhairaveshwara Enterprises',
    },
    notFound: {
      eyebrow: '404 · PAGE NOT FOUND',
      title: 'We could not find that page.',
      body: 'Explore our six service divisions or return to the homepage to start a conversation with KBL Enterprises.',
      cta: 'Return to homepage',
    },
  },
  kn: {
    nav: {
      items: [
        { label: 'ಮುಖಪುಟ', href: '/kn' },
        { label: 'ನಮ್ಮ ಬಗ್ಗೆ', href: '/kn/about' },
        { label: 'ಸೇವೆಗಳು', href: '/kn/services', hasMegaMenu: true },
        { label: 'ನಾವು ಸೇವೆ ನೀಡುವವರು', href: '/kn/who-we-serve' },
        { label: 'ನಮ್ಮ ಪ್ರಕ್ರಿಯೆ', href: '/kn/process' },
        { label: 'ಸಂಪರ್ಕ', href: '/kn/contact' },
      ],
      cta: 'ವಿಚಾರಣೆ ಆರಂಭಿಸಿ',
      languageLabel: 'EN',
      languageTarget: 'en',
      megaMenuTitle: 'ಆರು ಸೇವಾ ವಿಭಾಗಗಳು',
      megaMenuSubtitle: 'ದೈನಂದಿನ ಮತ್ತು ಪ್ರಮುಖ ನಿರ್ಧಾರಗಳಿಗೆ ಒಂದೇ ಸಂಸ್ಥೆ.',
      megaMenuViewAll: 'ಎಲ್ಲಾ ವಿಭಾಗಗಳನ್ನು ನೋಡಿ',
      menuOpenLabel: 'ನ್ಯಾವಿಗೇಷನ್ ಮೆನು ತೆರೆಯಿರಿ',
      menuCloseLabel: 'ನ್ಯಾವಿಗೇಷನ್ ಮೆನು ಮುಚ್ಚಿ',
    },
    hero: {
      eyebrow: 'ಆಸ್ತಿ · ದಾಖಲಾತಿ · ಸಂಚಾರ',
      line1: 'ನಿಮ್ಮ ಅಗತ್ಯಗಳು.',
      line2Accent: 'ನಮ್ಮ ಪರಿಣತಿ.',
      line3: 'ಒಂದೇ ತಾಣ.',
      subtitle:
        'ಆಸ್ತಿ, ದಾಖಲಾತಿ, ನಿರ್ಮಾಣ, ಹಣಕಾಸು ಸಹಾಯ, ವಾಹನ ಮತ್ತು ಪ್ರಯಾಣ ಸೇವೆಗಳನ್ನು ಒಟ್ಟುಗೂಡಿಸಿ ನಿಮ್ಮ ದೈನಂದಿನ ಅಗತ್ಯಗಳನ್ನು ಸರಳಗೊಳಿಸುತ್ತೇವೆ.',
      primaryCta: 'ನಮ್ಮ ಸೇವೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ',
      secondaryCta: 'ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ಚರ್ಚಿಸಿ',
      scrollHint: 'ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ',
      bottomTag: 'ಆರು ವಿಭಾಗಗಳು · ಒಂದೇ ಸಂಸ್ಥೆ',
      imageAlt: 'ಸಂಜೆಯ ಹೊಂಬಿಸಿಲಿನಲ್ಲಿ ಮರಗಳಿಂದ ಆವೃತವಾದ ಮರಳುಗಲ್ಲಿನ ವಸತಿ ವಾಸ್ತುಶಿಲ್ಪ',
    },
    stripLabel: 'ಒಂದೇ ಸಂಸ್ಥೆಯಡಿ ಆರು ವಿಶೇಷ ವಿಭಾಗಗಳು',
    aboutIntro: {
      eyebrow: 'KBL ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಬಗ್ಗೆ',
      titleStart: 'ಸೇವಾ ಪೂರೈಕೆದಾರರಿಗಿಂತ ಹೆಚ್ಚು.',
      titleAccent: 'ನಿಮ್ಮ ದೈನಂದಿನ ನಿರ್ಧಾರಗಳಲ್ಲಿ ಪಾಲುದಾರ.',
      body: 'ಪ್ರಮುಖ ಆಸ್ತಿ, ದಾಖಲಾತಿ, ನಿರ್ಮಾಣ, ಹಣಕಾಸು ಮತ್ತು ವಾಹನ ಅಗತ್ಯಗಳು ಒಂದಕ್ಕೊಂದು ಸಂಬಂಧಿಸಿರುತ್ತವೆ. ಕಾಲಭೈರವೇಶ್ವರ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಆರು ಸೇವಾ ವಿಭಾಗಗಳನ್ನು ಒಂದೇ ತಾಣದಲ್ಲಿ ಒದಗಿಸಿ, ನಿಮಗೆ ಸುಲಭ ಮತ್ತು ನೇರ ಸಂಪರ್ಕವನ್ನು ನೀಡುತ್ತದೆ.',
      cta: 'ನಮ್ಮ ಸಂಸ್ಥೆಯ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ',
      statement: 'ವಿಭಿನ್ನ ಅಗತ್ಯಗಳು. ಒಂದೇ ಸಂಸ್ಥೆ. ಹಲವು ಸಾಧ್ಯತೆಗಳು.',
    },
    expertise: {
      eyebrow: 'ನಮ್ಮ ಪರಿಣತಿ',
      titleStart: 'ಸಮಗ್ರ ಸೇವೆಗಳು.',
      titleAccent: 'ಸರಳ ಅನುಭವಗಳು.',
      subtitle: 'ವ್ಯಕ್ತಿಗಳು, ಕುಟುಂಬಗಳು ಮತ್ತು ವ್ಯವಹಾರಗಳು ಸರಿಯಾದ ಸಂವಾದವನ್ನು ಪ್ರಾರಂಭಿಸಲು ರೂಪಿಸಲಾದ ಆರು ವಿಭಾಗಗಳು.',
      exploreLabel: 'ಸೇವೆ ಅನ್ವೇಷಿಸಿ',
      forLabel: 'ಉಪಯುಕ್ತತೆ',
    },
    showroom: {
      eyebrow: 'KBL ಅನುಭವ',
      titleStart: 'ಒಂದೇ ಸಂಸ್ಥೆ.',
      titleAccent: 'ಹಲವು ಸಾಧ್ಯತೆಗಳು.',
      subtitle: 'ಆಸ್ತಿ, ದಾಖಲಾತಿ, ನಿರ್ಮಾಣ, ಹಣಕಾಸು, ವಾಹನ ಮತ್ತು ಪ್ರಯಾಣದಲ್ಲಿ KBL ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ ಎಂಬುದನ್ನು ಆಯ್ಕೆಮಾಡಿ ನೋಡಿ.',
      explorePrefix: 'ಅನ್ವೇಷಿಸಿ',
      previousLabel: 'ಹಿಂದಿನ ವಿಭಾಗ',
      nextLabel: 'ಮುಂದಿನ ವಿಭಾಗ',
      highlightsLabel: 'ಪ್ರಮುಖ ಸಹಾಯ ಕ್ಷೇತ್ರಗಳು',
    },
    story: {
      eyebrow: 'ಗ್ರಾಹಕ ಪ್ರಯಾಣದ ಕಥನ',
      titleStart: 'ಪ್ರಮುಖ ಹೆಜ್ಜೆಗಳಲ್ಲಿ',
      titleAccent: 'ನಾವು ನಿಮ್ಮೊಂದಿಗಿದ್ದೇವೆ.',
      footnote: 'ಇದು ಸಾಂದರ್ಭಿಕ ಗ್ರಾಹಕ ನಿರೂಪಣೆ ಮಾತ್ರ; ಪ್ರತಿ ಅಗತ್ಯವನ್ನೂ ಪ್ರತ್ಯೇಕವಾಗಿ ಚರ್ಚಿಸಲಾಗುತ್ತದೆ.',
      chapters: [
        {
          number: '01 / ಹುಡುಕಿ',
          tag: 'ಆಸ್ತಿ ಮತ್ತು ನಿವೇಶನ',
          title: 'ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಕಂಡುಕೊಳ್ಳಿ.',
          description: 'ನಿಮ್ಮ ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕಂತೆ ಆಸ್ತಿ ಖರೀದಿ, ಮಾರಾಟ, ವಸತಿ ನಿವೇಶನ, ಮನೆ, ಜಮೀನು, ಬಾಡಿಗೆ ಅಥವಾ ಗುತ್ತಿಗೆ ಸಹಾಯವನ್ನು ಅನ್ವೇಷಿಸಿ.',
          servicesLabel: 'ರಿಯಲ್ ಎಸ್ಟೇಟ್ ಮತ್ತು ಆಸ್ತಿ',
          image: '/images/architecture.png',
          imageAlt: 'ಹೊಂಬಿಸಿಲಿನಲ್ಲಿ ಆಧುನಿಕ ವಸತಿ ವಾಸ್ತುಶಿಲ್ಪ',
        },
        {
          number: '02 / ಸಿದ್ಧರಾಗಿ',
          tag: 'ದಾಖಲೆ ಮತ್ತು ಹಣಕಾಸು',
          title: 'ಅಗತ್ಯಗಳನ್ನು ಕ್ರಮಬದ್ಧಗೊಳಿಸಿ.',
          description: 'ನೋಂದಣಿ ಸಹಾಯ, GBA E & A ಖಾತಾ, ಆಸ್ತಿ ತೆರಿಗೆ, ದಾಖಲೆಗಳ ಕಾನೂನುಬದ್ಧಗೊಳಿಸುವಿಕೆ ಮತ್ತು ಬ್ಯಾಂಕ್ ಸಾಲ ಸಹಾಯವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಚರ್ಚಿಸಿ.',
          servicesLabel: 'ನೋಂದಣಿ, ದಾಖಲಾತಿ ಮತ್ತು ಹಣಕಾಸು',
          image: '/images/documentation.jpg',
          imageAlt: 'ಕಲ್ಲಿನ ಮೇಜಿನ ಮೇಲೆ ದಾಖಲೆಗಳ ಕಡತಗಳು',
        },
        {
          number: '03 / ನಿರ್ಮಿಸಿ',
          tag: 'ಯೋಜನೆ ಮತ್ತು ನಿರ್ಮಾಣ',
          title: 'ಕನಸುಗಳನ್ನು ನನಸಾಗಿಸಿ.',
          description: 'ನಿಮ್ಮ ನಿವೇಶನ ಮತ್ತು ಗುರಿಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ಕಟ್ಟಡ ನಿರ್ಮಾಣ ಮತ್ತು ಯೋಜನಾ ಚರ್ಚೆಗಳನ್ನು ಆರಂಭಿಸಿ.',
          servicesLabel: 'ನಿರ್ಮಾಣ ಮತ್ತು ಯೋಜನೆ',
          image: '/images/construction.jpg',
          imageAlt: 'ವಾಸ್ತುಶಿಲ್ಪ ಯೋಜನಾ ಮೇಜು ಮತ್ತು ಕಟ್ಟಡ ನಿರ್ಮಾಣ',
        },
        {
          number: '04 / ಮುಂದುವರಿಯಿರಿ',
          tag: 'ವಾಹನ ಮತ್ತು ಪ್ರಯಾಣ',
          title: 'ಜೀವನದೊಂದಿಗೆ ಸುಗಮ ಪಯಣ.',
          description: 'ಬಳಸಿದ ಕಾರುಗಳು, ವಾಣಿಜ್ಯ ವಾಹನಗಳು, RTO ಸಹಾಯ, ಅಂತರರಾಜ್ಯ ಪರವಾನಗಿ, ಮರುಹಣಕಾಸು ಮತ್ತು 4, 8 ಅಥವಾ 12 ಗಂಟೆಗಳ ಪ್ರಯಾಣ ಪ್ಯಾಕೇಜ್‌ಗಳನ್ನು ಚರ್ಚಿಸಿ.',
          servicesLabel: 'ವಾಹನ, RTO ಮತ್ತು ಪ್ರಯಾಣ',
          image: '/images/travel.jpg',
          imageAlt: 'ಸಂಜೆಯ ಹೊಂಬಿಸಿಲಿನಲ್ಲಿ ಹೆದ್ದಾರಿಯಲ್ಲಿ ಸಾಗುತ್ತಿರುವ ಪ್ರವಾಸಿ ವಾಹನ',
        },
      ],
    },
    whoWeServe: {
      eyebrow: 'ನಾವು ಸೇವೆ ನೀಡುವವರು',
      titleStart: 'ವಿಭಿನ್ನ ಗ್ರಾಹಕರು.',
      titleAccent: 'ವೈಯಕ್ತಿಕ ಗಮನ.',
      subtitle: 'ವ್ಯಕ್ತಿಗಳು, ಆಸ್ತಿ ಮಾಲೀಕರು, ವಾಹನ ನಿರ್ವಾಹಕರು ಮತ್ತು ವ್ಯವಹಾರಗಳು KBL ನೊಂದಿಗೆ ಹೇಗೆ ಸಂಪರ್ಕ ಸಾಧಿಸಬಹುದು.',
      pageHeadlineStart: 'ವಿಭಿನ್ನ ಜನರು.',
      pageHeadlineAccent: 'ವಿಭಿನ್ನ ಸಾಧ್ಯತೆಗಳು.',
      pageIntro: 'ಪ್ರತಿ ವಿಭಾಗವು ಮನೆಮಂದಿ, ವಾಹನ ಮಾಲೀಕರು ಮತ್ತು ಉದ್ಯಮಗಳ ದೈನಂದಿನ ಅಗತ್ಯಗಳಿಗೆ ಹೇಗೆ ನೆರವಾಗುತ್ತದೆ ಎಂಬುದನ್ನು ನೋಡಿ.',
      groups: [
        {
          title: 'ವ್ಯಕ್ತಿಗಳು ಮತ್ತು ಕುಟುಂಬಗಳು',
          description: 'ದೈನಂದಿನ ಆಸ್ತಿ, ದಾಖಲಾತಿ, ವೈಯಕ್ತಿಕ ವಾಹನ ಮತ್ತು ಕುಟುಂಬ ಪ್ರಯಾಣದ ವಿಚಾರಣೆಗಳಿಗೆ ಒಂದೇ ಸುಲಭ ಸಂಪರ್ಕ.',
          relevantDivisions: ['ಆಸ್ತಿ', 'ದಾಖಲಾತಿ', 'ಪ್ರಯಾಣ'],
        },
        {
          title: 'ಮನೆ ಖರೀದಿದಾರರು ಮತ್ತು ಆಸ್ತಿ ಮಾಲೀಕರು',
          description: 'ಆಸ್ತಿ ಖರೀದಿ/ಮಾರಾಟ, ಬಾಡಿಗೆ/ಗುತ್ತಿಗೆ ಚರ್ಚೆ, ನೋಂದಣಿ, ಖಾತಾ ಮತ್ತು ತೆರಿಗೆ ದಾಖಲೆಗಳ ಸಹಾಯ.',
          relevantDivisions: ['ಆಸ್ತಿ', 'ದಾಖಲಾತಿ', 'ಹಣಕಾಸು'],
        },
        {
          title: 'ಪ್ರಾಪರ್ಟಿ ಡೆವಲಪರ್‌ಗಳು',
          description: 'ಭೂಮಿ, ಯೋಜನಾ ಸಮನ್ವಯ, ಕಟ್ಟಡ ನಿರ್ಮಾಣ ಮತ್ತು ವ್ಯವಸ್ಥಿತ ದಾಖಲಾತಿ ಸಹಾಯದ ಕುರಿತು ಚರ್ಚೆಗಳು.',
          relevantDivisions: ['ಆಸ್ತಿ', 'ನಿರ್ಮಾಣ', 'ದಾಖಲಾತಿ'],
        },
        {
          title: 'ನಿರ್ಮಾಣ ಗ್ರಾಹಕರು',
          description: 'ಕಟ್ಟಡ ನಿರ್ಮಾಣ, ಯೋಜನಾ ಅಂಶಗಳು ಮತ್ತು ಸಂಬಂಧಿತ ಬ್ಯಾಂಕ್ ಸಾಲ ವಿಚಾರಣೆಗಳ ನೇರ ಚರ್ಚೆ.',
          relevantDivisions: ['ನಿರ್ಮಾಣ', 'ಹಣಕಾಸು'],
        },
        {
          title: 'ವಾಹನ ಮಾಲೀಕರು ಮತ್ತು ಖರೀದಿದಾರರು',
          description: 'ಬಳಸಿದ ಕಾರುಗಳ ಖರೀದಿ-ಮಾರಾಟ, RTO ಸಹಾಯ, ವಾಹನ ವಿಮಾ ವಿಚಾರಣೆ ಮತ್ತು ಮರುಹಣಕಾಸು ಚರ್ಚೆಗಳು.',
          relevantDivisions: ['ವಾಹನ', 'ಹಣಕಾಸು'],
        },
        {
          title: 'ವಾಣಿಜ್ಯ ವಾಹನ ನಿರ್ವಾಹಕರು',
          description: 'ವಾಣಿಜ್ಯ ವಾಹನ ವ್ಯವಹಾರಗಳು, ಅಂತರರಾಜ್ಯ ಪರವಾನಗಿ, RTO ಕೆಲಸ ಮತ್ತು ಮರುಹಣಕಾಸು ಸಹಾಯ.',
          relevantDivisions: ['ವಾಹನ', 'ಹಣಕಾಸು'],
        },
        {
          title: 'ವ್ಯವಹಾರಗಳು ಮತ್ತು ವೃತ್ತಿಪರರು',
          description: 'ದಾಖಲೆಗಳ ಕಾನೂನುಬದ್ಧಗೊಳಿಸುವಿಕೆ, ಆಸ್ತಿ ಗುತ್ತಿಗೆ, ವಾಣಿಜ್ಯ ಸಂಚಾರ ಮತ್ತು ಗಂಟೆಗಳ ಪ್ರಯಾಣದ ಅಗತ್ಯಗಳು.',
          relevantDivisions: ['ದಾಖಲಾತಿ', 'ಆಸ್ತಿ', 'ಪ್ರಯಾಣ'],
        },
        {
          title: 'ಪ್ರಯಾಣಿಕರು',
          description: 'ವಾಹನ ಬಾಡಿಗೆ ಮತ್ತು 4, 8 ಅಥವಾ 12 ಗಂಟೆಗಳ ಪ್ರಯಾಣ ಪ್ಯಾಕೇಜ್‌ಗಳಿಗಾಗಿ ನೇರ ವಿಚಾರಣೆಗಳು.',
          relevantDivisions: ['ಪ್ರಯಾಣ'],
        },
      ],
    },
    whyKbl: {
      eyebrow: 'ಏಕೆ KBL ಎಂಟರ್‌ಪ್ರೈಸಸ್',
      titleStart: 'ವಿಭಿನ್ನ ಅಗತ್ಯಗಳು.',
      titleAccent: 'ಪ್ರಾರಂಭಿಸಲು ಒಂದೇ ಸ್ಥಳ.',
      items: [
        { index: '01', title: 'ಒಂದೇ ಸಂಸ್ಥೆಯಲ್ಲಿ ಹಲವು ಸೇವೆಗಳು', description: 'ಆಸ್ತಿ, ದಾಖಲಾತಿ, ನಿರ್ಮಾಣ, ಹಣಕಾಸು, ವಾಹನ ಮತ್ತು ಪ್ರಯಾಣ ಅಗತ್ಯಗಳನ್ನು ಒಂದೇ ಕಡೆ ಸಂಪರ್ಕಿಸಿ.' },
        { index: '02', title: 'ಅಗತ್ಯ-ಕೇಂದ್ರಿತ ಸಹಾಯ', description: 'ಪ್ರತಿ ಸಂವಾದವೂ ನಿಮ್ಮ ನೈಜ ಪರಿಸ್ಥಿತಿಯನ್ನು ಕೇಳುವ ಮೂಲಕ ಆರಂಭವಾಗುತ್ತದೆ.' },
        { index: '03', title: 'ನೇರ ಸಂವಹನ', description: 'ಸಂಸ್ಥೆಯೊಂದಿಗೆ ನೇರವಾಗಿ ದೂರವಾಣಿಯಲ್ಲಿ ಮಾತನಾಡಿ ಅಥವಾ ವಿಚಾರಣೆಯನ್ನು ಸಿದ್ಧಪಡಿಸಿ.' },
        { index: '04', title: 'ದಾಖಲಾತಿ ಮಾರ್ಗದರ್ಶನ', description: 'ನೋಂದಣಿ, ಖಾತಾ, ಆಸ್ತಿ ತೆರಿಗೆ, RTO ಮತ್ತು ಪರವಾನಗಿ ದಾಖಲೆಗಳನ್ನು ವ್ಯವಸ್ಥಿತಗೊಳಿಸಲು ಸ್ಪಷ್ಟ ಮಾರ್ಗದರ್ಶನ.' },
        { index: '05', title: 'ಸುಲಭ ವಿಚಾರಣೆಗಳು', description: 'ಯಾವುದೇ ಸಾಧನದಿಂದ ಆಯ್ದ ಸೇವಾ ವಿವರಗಳೊಂದಿಗೆ ವಿಚಾರಣೆಯನ್ನು ಸಿದ್ಧಪಡಿಸಿ.' },
        { index: '06', title: 'ವೈಯಕ್ತಿಕ ಚರ್ಚೆ', description: 'ನಿಮ್ಮ ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕ ಶುಲ್ಕಗಳು, ದಾಖಲೆಗಳು ಮತ್ತು ಮುಂದಿನ ಹಂತಗಳನ್ನು ಪಾರದರ್ಶಕವಾಗಿ ಚರ್ಚಿಸಲಾಗುತ್ತದೆ.' },
      ],
    },
    process: {
      eyebrow: 'ನಮ್ಮ ಪ್ರಕ್ರಿಯೆ',
      titleStart: 'ಮೊದಲ ವಿಚಾರಣೆಯಿಂದ',
      titleAccent: 'ಮುಂದಿನ ಹೆಜ್ಜೆಯವರೆಗೆ.',
      linkLabel: 'ಪೂರ್ಣ ಪ್ರಕ್ರಿಯೆ ನೋಡಿ',
      pageHeadlineStart: 'ವಿಚಾರಣೆಯಿಂದ ಸ್ಪಷ್ಟತೆಯವರೆಗೆ',
      pageHeadlineAccent: 'ಸರಳ ಹಾದಿ.',
      pageIntro: 'ನಮ್ಮ ಪ್ರಕ್ರಿಯೆಯು ಸರಳ ಮತ್ತು ನೇರವಾಗಿದೆ. ಅಗತ್ಯಗಳು, ದಾಖಲೆಗಳು, ಶುಲ್ಕಗಳು ಮತ್ತು ಸಮಯವು ಪ್ರತಿ ವಿಚಾರಣೆಗೆ ಅನುಗುಣವಾಗಿ ಬದಲಾಗುತ್ತವೆ.',
      note: 'ಪ್ರತಿ ವಿಭಾಗವೂ ಗ್ರಾಹಕರ ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕಂತೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ; ಯಾವುದೇ ನಿಗದಿತ ಸಮಯ ಅಥವಾ ಸರ್ಕಾರಿ ಅನುಮೋದನೆಯ ಖಾತರಿ ನೀಡಲಾಗುವುದಿಲ್ಲ.',
      stages: [
        { index: '01', title: 'ನಿಮ್ಮ ಅಗತ್ಯ ತಿಳಿಸಿ', summary: 'ನೀವು ಹುಡುಕುತ್ತಿರುವ ಸೇವಾ ವಿಭಾಗವನ್ನು ನಮಗೆ ತಿಳಿಸಿ.', detail: 'ನಮ್ಮ ದೂರವಾಣಿ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ಆದ್ಯತೆಯ ಪ್ರದೇಶ ಮತ್ತು ಅಗತ್ಯದೊಂದಿಗೆ ವಿಚಾರಣೆ ಸಿದ್ಧಪಡಿಸಿ.' },
        { index: '02', title: 'ವಿವರಗಳನ್ನು ಚರ್ಚಿಸಿ', summary: 'ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿ, ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ದಾಖಲಾತಿ ಆಯ್ಕೆಗಳನ್ನು ನೇರವಾಗಿ ಪರಿಶೀಲಿಸಿ.', detail: 'ಆಸ್ತಿ ನಿಯಮಗಳು, ಖಾತಾ/RTO ವಿವರಗಳು, ನಿರ್ಮಾಣ ವ್ಯಾಪ್ತಿ ಅಥವಾ ಪ್ರಯಾಣದ ಅವಧಿಯನ್ನು ಸ್ಪಷ್ಟಪಡಿಸಿಕೊಳ್ಳಿ.' },
        { index: '03', title: 'ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ದರಪಟ್ಟಿ ಪಡೆಯಿರಿ', summary: 'ಮುಂದಿನ ಹಂತಗಳು ಮತ್ತು ಅನ್ವಯವಾಗುವ ಶುಲ್ಕಗಳನ್ನು ತಿಳಿದುಕೊಳ್ಳಿ.', detail: 'ಪ್ರತಿ ಅಗತ್ಯವೂ ವಿಭಿನ್ನವಾಗಿರುವುದರಿಂದ ಶುಲ್ಕ ಮತ್ತು ಷರತ್ತುಗಳನ್ನು ನೇರವಾಗಿ ಚರ್ಚಿಸಲಾಗುತ್ತದೆ.' },
        { index: '04', title: 'ಸಹಾಯದೊಂದಿಗೆ ಮುಂದುವರಿಯಿರಿ', summary: 'KBL ಎಂಟರ್‌ಪ್ರೈಸಸ್‌ನೊಂದಿಗೆ ಒಪ್ಪಿದ ಸೇವೆಯನ್ನು ಸುಗಮವಾಗಿ ಸಂಯೋಜಿಸಿ.', detail: 'ಒಂದೇ ವಿಶ್ವಾಸಾರ್ಹ ಸಂಪರ್ಕದೊಂದಿಗೆ ನಿಮ್ಮ ವೇಗದಲ್ಲಿ ಮುಂದುವರಿಯಿರಿ.' },
      ],
    },
    quotation: {
      eyebrow: 'ನಿಮ್ಮ ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕಂತೆ',
      titleStart: 'ಪ್ರತಿ ಅಗತ್ಯವೂ ವಿಭಿನ್ನ.',
      titleAccent: 'ಸರಿಯಾದ ಮಾರ್ಗವನ್ನು ಒಟ್ಟಿಗೆ ಕಂಡುಕೊಳ್ಳೋಣ.',
      body: 'ಆಸ್ತಿ, ದಾಖಲಾತಿ, ನಿರ್ಮಾಣ, ಹಣಕಾಸು, ವಾಹನ ಮತ್ತು ಪ್ರಯಾಣ ಅಗತ್ಯಗಳು ವ್ಯಕ್ತಿಯಿಂದ ವ್ಯಕ್ತಿಗೆ ಭಿನ್ನವಾಗಿರುತ್ತವೆ. ಆದ್ದರಿಂದ ನಿಗದಿತ ದರಪಟ್ಟಿಗಳ ಬದಲು ನಿಮ್ಮ ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕಂತೆ ಚರ್ಚಿಸಲಾಗುತ್ತದೆ.',
      cta: 'ವಿಚಾರಣೆ ಆರಂಭಿಸಿ',
    },
    faq: {
      eyebrow: 'ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಉತ್ತರಗಳು',
      titleStart: 'ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು',
      titleAccent: 'ತಿಳಿದುಕೊಳ್ಳಬೇಕಾದದ್ದು.',
      items: [
        { q: 'ಕಾಲಭೈರವೇಶ್ವರ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಯಾವ ಸೇವಾ ವಿಭಾಗಗಳನ್ನು ನೀಡುತ್ತದೆ?', a: 'ರಿಯಲ್ ಎಸ್ಟೇಟ್ ಮತ್ತು ಆಸ್ತಿ, ನೋಂದಣಿ ಮತ್ತು ದಾಖಲಾತಿ, ನಿರ್ಮಾಣ ಮತ್ತು ಯೋಜನೆ, ಸಾಲ ಮತ್ತು ಹಣಕಾಸು ಸಹಾಯ, ವಾಹನ ಮತ್ತು RTO ಸೇವೆಗಳು ಹಾಗೂ ಪ್ರವಾಸ ಮತ್ತು ಪ್ರಯಾಣ.' },
        { q: 'ಅಗತ್ಯವನ್ನು ಚರ್ಚಿಸಲು ನಾನು ಸಂಸ್ಥೆಯನ್ನು ಹೇಗೆ ಸಂಪರ್ಕಿಸಬಹುದು?', a: '+91 88844 40562, +91 88844 40572, ಅಥವಾ +91 96867 62491 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ವಿಚಾರಣೆ ಪುಟದಲ್ಲಿ ಸಂದೇಶವನ್ನು ಸಿದ್ಧಪಡಿಸಿ.' },
        { q: 'ಈ ಜಾಲತಾಣದಲ್ಲಿ ಆಸ್ತಿ ಅಥವಾ ವಾಹನಗಳ ಮಾರಾಟ ಪಟ್ಟಿ ಇದೆಯೇ?', a: 'ಇಲ್ಲ. ಇದು ಕಾರ್ಪೊರೇಟ್ ಸೇವಾ ಪರಿಚಯ ತಾಣವಾಗಿದೆ, ಮಾರುಕಟ್ಟೆ ಪಟ್ಟಿಯಲ್ಲ. ಸೂಕ್ತ ಆಯ್ಕೆಗಳಿಗಾಗಿ ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ.' },
        { q: 'ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಸೇವೆಗಳ ಬಗ್ಗೆ ಒಟ್ಟಿಗೆ ವಿಚಾರಿಸಬಹುದೇ?', a: 'ಹೌದು. ವಿಚಾರಣಾ ಫಾರ್ಮ್‌ನಲ್ಲಿ "ಹಲವು ಸೇವೆಗಳು" ಆಯ್ಕೆಮಾಡುವ ಮೂಲಕ ನಿಮ್ಮ ಎಲ್ಲಾ ಅಗತ್ಯಗಳನ್ನು ಒಟ್ಟಿಗೆ ತಿಳಿಸಬಹುದು.' },
        { q: 'ದಾಖಲಾತಿ ಸಹಾಯದಲ್ಲಿ ಸರ್ಕಾರಿ ಅನುಮೋದನೆಯ ಖಾತರಿ ಇರುತ್ತದೆಯೇ?', a: 'ಇಲ್ಲ. ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಲು ಮತ್ತು ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಲು ಸಹಾಯ ಮಾಡಲಾಗುತ್ತದೆ; ಅಧಿಕೃತ ಅನುಮೋದನೆಗಳು ಸಂಬಂಧಿತ ಪ್ರಾಧಿಕಾರಕ್ಕೆ ಒಳಪಟ್ಟಿರುತ್ತವೆ.' },
        { q: 'ಬ್ಯಾಂಕ್ ಸಾಲ ಅಥವಾ ವಾಹನ ಮರುಹಣಕಾಸು ಅನುಮೋದನೆ ಖಾತರಿಯೇ?', a: 'ಇಲ್ಲ. ಅರ್ಹತೆ, ಬಡ್ಡಿದರ ಮತ್ತು ಅನುಮೋದನೆಯನ್ನು ಸಂಬಂಧಿತ ಬ್ಯಾಂಕ್ ಅಥವಾ ಸಾಲದಾತರೇ ನಿರ್ಧರಿಸುತ್ತಾರೆ.' },
        { q: '4, 8 ಮತ್ತು 12 ಗಂಟೆಗಳ ಪ್ರಯಾಣ ಪ್ಯಾಕೇಜ್‌ಗಳು ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತವೆ?', a: 'ನಿಮ್ಮ ದಿನಾಂಕ ಮತ್ತು ಪಿಕಪ್ ಸ್ಥಳದೊಂದಿಗೆ ವಿಚಾರಣೆ ಮಾಡಿ; ಪ್ಯಾಕೇಜ್ ದರ ಮತ್ತು ವಾಹನ ಲಭ್ಯತೆಯನ್ನು ನೇರವಾಗಿ ದೃಢಪಡಿಸಲಾಗುತ್ತದೆ.' },
        { q: 'ಸೇವಾ ಶುಲ್ಕವನ್ನು ಹೇಗೆ ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ?', a: 'ಶುಲ್ಕವು ಸೇವಾ ವಿಭಾಗ, ದಾಖಲೆಗಳ ವ್ಯಾಪ್ತಿ ಮತ್ತು ಸ್ಥಳವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ವಿಚಾರಣೆಯ ನಂತರ ನೇರವಾಗಿ ಚರ್ಚಿಸಲಾಗುತ್ತದೆ.' },
      ],
    },
    contactSplit: {
      eyebrow: 'ಸಂಪರ್ಕಿಸಿ',
      titleStart: 'ನಿಮ್ಮ ಅಗತ್ಯದ ಬಗ್ಗೆ',
      titleAccent: 'ಮಾತನಾಡೋಣ.',
      body: 'ದೃಢೀಕೃತ ದೂರವಾಣಿ ಸಂಖ್ಯೆಗಳಿಗೆ ನೇರವಾಗಿ ಕರೆ ಮಾಡಿ ಅಥವಾ ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿಯೇ ವಿಚಾರಣಾ ಸಾರಾಂಶವನ್ನು ಸಿದ್ಧಪಡಿಸಿ.',
      directCallLabel: 'ದೃಢೀಕೃತ ದೂರವಾಣಿ ಸಂಖ್ಯೆಗಳು',
      enquiryCta: 'ಪೂರ್ಣ ವಿಚಾರಣಾ ಫಾರ್ಮ್ ತೆರೆಯಿರಿ',
      whatsappPending: 'ಮಾಲೀಕರಿಂದ WhatsApp ಸಂಖ್ಯೆ ದೃಢೀಕೃತವಾದ ನಂತರ ನೇರ WhatsApp ಚಾಟ್ ಲಭ್ಯವಾಗುತ್ತದೆ.',
    },
    aboutPage: {
      eyebrow: 'KBL ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಬಗ್ಗೆ',
      titleStart: 'ಒಂದೇ ಸಂಸ್ಥೆ.',
      titleAccent: 'ವಿಶಾಲ ದೃಷ್ಟಿಕೋನ.',
      lead: 'ಕಾಲಭೈರವೇಶ್ವರ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಆರು ಪ್ರಮುಖ ದೈನಂದಿನ ಸೇವೆಗಳನ್ನು ಒಂದೇ ಸ್ಪಷ್ಟ ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ ಕಾರ್ಪೊರೇಟ್ ಗುರುತಿನಡಿ ಒಟ್ಟುಗೂಡಿಸುತ್ತದೆ.',
      paragraphs: [
        'ಜೀವನದ ಪ್ರಮುಖ ನಿರ್ಧಾರಗಳು ಒಂದೇ ಹಂತದಲ್ಲಿ ಮುಗಿಯುವುದಿಲ್ಲ. ನಿವೇಶನ ಖರೀದಿಯೊಂದಿಗೆ ನೋಂದಣಿ ಮತ್ತು ಖಾತಾ ದಾಖಲೆಗಳು ಬರುತ್ತವೆ; ಮನೆ ಯೋಜನೆಯೊಂದಿಗೆ ನಿರ್ಮಾಣ ಮತ್ತು ಬ್ಯಾಂಕ್ ಸಾಲದ ಚರ್ಚೆಗಳು ಸೇರುತ್ತವೆ; ವಾಹನ ಮಾಲೀಕತ್ವವು RTO ಕೆಲಸ, ವಿಮೆ ಮತ್ತು ಪರವಾನಗಿಗಳೊಂದಿಗೆ ಸಾಗುತ್ತದೆ.',
        'ಪ್ರತಿ ಹಂತಕ್ಕೂ ಬೇರೆ ಬೇರೆ ಕಡೆ ಅಲೆಯುವ ಬದಲು, KBL ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಆಸ್ತಿ, ದಾಖಲಾತಿ, ನಿರ್ಮಾಣ, ಹಣಕಾಸು, ವಾಹನ ಮತ್ತು ಪ್ರವಾಸ ವಿಭಾಗಗಳನ್ನು ಒಂದೇ ಸಂಸ್ಥೆಯಲ್ಲಿ ಸಂಯೋಜಿಸಿದೆ.',
        'ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ನೇರವಾಗಿ ಆಲಿಸುವುದು, ಅನ್ವಯವಾಗುವ ಕ್ರಮಗಳನ್ನು ಸ್ಪಷ್ಟಪಡಿಸುವುದು ಮತ್ತು ಪಾರದರ್ಶಕವಾಗಿ ಶುಲ್ಕಗಳನ್ನು ಚರ್ಚಿಸುವುದು ನಮ್ಮ ಪ್ರಸ್ತಾವಿತ ಸೇವಾ ತತ್ವವಾಗಿದೆ.',
      ],
      approachTitle: 'ನಮ್ಮ ಪ್ರಸ್ತಾವಿತ ಗ್ರಾಹಕ ತತ್ವ',
      approachBody: 'ಪ್ರತಿ ವಿಭಾಗದಲ್ಲೂ ಸ್ಪಷ್ಟ ಸಂವಹನ, ಅಗತ್ಯ-ಆಧಾರಿತ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ ಸಮನ್ವಯ.',
      notice: 'ಗಮನಿಸಿ: ಈ ಕನ್ನಡ ಅನುವಾದ, ಲೋಗೋ ನವೀಕರಣ ಮತ್ತು ಪ್ರವಾಸ ವಿಭಾಗದ ಸಂಬಂಧಿತ ವಿವರಗಳು ಸಾರ್ವಜನಿಕ ಪ್ರಕಟಣೆಗೆ ಮುನ್ನ ಮಾಲೀಕರ ಅನುಮೋದನೆಗೆ ಒಳಪಟ್ಟಿರುತ್ತವೆ.',
      cta: 'ಎಲ್ಲಾ ಆರು ವಿಭಾಗಗಳನ್ನು ನೋಡಿ',
    },
    servicesPage: {
      eyebrow: 'ನಮ್ಮ ಪರಿಣತಿ',
      titleStart: 'ವಿಭಿನ್ನ ಅಗತ್ಯಗಳು.',
      titleAccent: 'ಸಮಗ್ರ ಸಹಾಯ.',
      subtitle: 'KBL ಎಂಟರ್‌ಪ್ರೈಸಸ್‌ನ ಆರು ವಿಭಾಗಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದರ ಸೇವಾ ವ್ಯಾಪ್ತಿ ಮತ್ತು ವಿಚಾರಣಾ ಆಯ್ಕೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.',
      exploreCta: 'ವಿಭಾಗವನ್ನು ಅನ್ವೇಷಿಸಿ',
    },
    serviceDetail: {
      breadcrumbHome: 'ಮುಖಪುಟ',
      breadcrumbServices: 'ಸೇವೆಗಳು',
      howWeHelpEyebrow: 'ನಾವು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು',
      howWeHelpTitleStart: 'ನಿಮಗೆ ಮುಖ್ಯವಾದುದರ ಬಗ್ಗೆ',
      howWeHelpTitleAccent: 'ಮಾತನಾಡೋಣ.',
      offeringsTitle: 'ನಾವು ಸಹಾಯ ಮಾಡಬಹುದಾದ ವಿಷಯಗಳು',
      whoItsForTitle: 'ಯಾರು ಸಾಮಾನ್ಯವಾಗಿ ವಿಚಾರಿಸುತ್ತಾರೆ',
      processEyebrow: 'ನಿಮ್ಮ ಮುಂದಿನ ಹೆಜ್ಜೆ',
      processTitleStart: 'ಸಂವಾದದೊಂದಿಗೆ',
      processTitleAccent: 'ಪ್ರಾರಂಭವಾಗುತ್ತದೆ.',
      faqTitle: 'ವಿಭಾಗದ ಪ್ರಶ್ನೆಗಳು',
      relatedEyebrow: 'ಇನ್ನಷ್ಟು ನೋಡಿ',
      relatedTitle: 'ಸಂಬಂಧಿತ KBL ವಿಭಾಗಗಳು',
      ctaButton: 'ಈ ಸೇವೆಯ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ',
    },
    enquiryPage: {
      eyebrow: 'ಸಂವಾದ ಆರಂಭಿಸಿ',
      titleStart: 'ನಿಮ್ಮ ಅಗತ್ಯ.',
      titleAccent: 'ವೈಯಕ್ತಿಕ ಚರ್ಚೆ.',
      subtitle: 'ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿಯೇ ವ್ಯವಸ್ಥಿತ ವಿಚಾರಣೆಯನ್ನು ಸಿದ್ಧಪಡಿಸಿ. ಯಾವುದೇ ಮಾಹಿತಿಯನ್ನು ಸರ್ವರ್‌ಗೆ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.',
      fields: {
        name: 'ಪೂರ್ಣ ಹೆಸರು',
        namePlaceholder: 'ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
        mobile: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
        mobilePlaceholder: '10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
        email: 'ಇಮೇಲ್ ವಿಳಾಸ (ಐಚ್ಛಿಕ)',
        emailPlaceholder: 'you@example.com',
        service: 'ಸೇವಾ ವಿಭಾಗ',
        servicePlaceholder: 'ಸೇವಾ ವಿಭಾಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        multipleServicesOption: 'ಹಲವು ಸೇವೆಗಳು',
        location: 'ಆದ್ಯತೆಯ ಸ್ಥಳ (ಐಚ್ಛಿಕ)',
        locationPlaceholder: 'ಪ್ರದೇಶ ಅಥವಾ ನಗರ',
        contactMethod: 'ಆದ್ಯತೆಯ ಸಂಪರ್ಕ ವಿಧಾನ',
        contactPhone: 'ದೂರವಾಣಿ ಕರೆ',
        contactEmail: 'ಇಮೇಲ್',
        requirement: 'ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ವಿವರಿಸಿ',
        requirementPlaceholder: 'ನಿಮಗೆ ಯಾವ ಸಹಾಯ ಬೇಕು ಎಂಬುದನ್ನು ಸಂಕ್ಷಿಪ್ತವಾಗಿ ತಿಳಿಸಿ...',
        consent: 'ಈ ಪ್ರಾತ್ಯಕ್ಷಿಕೆಯು ನನ್ನ ಸಾಧನದಲ್ಲಿಯೇ ವಿಚಾರಣಾ ಸಾರಾಂಶವನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತದೆ ಮತ್ತು ಸರ್ವರ್‌ಗೆ ಡೇಟಾ ಕಳುಹಿಸುವುದಿಲ್ಲ ಎಂದು ನಾನು ಒಪ್ಪುತ್ತೇನೆ.',
        submit: 'ವಿಚಾರಣಾ ಸಾರಾಂಶ ಸಿದ್ಧಪಡಿಸಿ',
      },
      errors: {
        nameRequired: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
        mobileInvalid: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ 10+ ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
        emailInvalid: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ ಅಥವಾ ಖಾಲಿ ಬಿಡಿ.',
        serviceRequired: 'ದಯವಿಟ್ಟು ಒಂದು ಸೇವಾ ವಿಭಾಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
        requirementShort: 'ದಯವಿಟ್ಟು ಕನಿಷ್ಠ 10 ಅಕ್ಷರಗಳಲ್ಲಿ ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ವಿವರಿಸಿ.',
        consentRequired: 'ದಯವಿಟ್ಟು ಸ್ಥಳೀಯ ಪ್ರಾತ್ಯಕ್ಷಿಕೆಯ ಸಮ್ಮತಿಯನ್ನು ದೃಢಪಡಿಸಿ.',
      },
      result: {
        heading: 'ಸಿದ್ಧಪಡಿಸಿದ ವಿಚಾರಣಾ ಸಾರಾಂಶ',
        copyButton: 'ಸಂದೇಶ ನಕಲಿಸಿ',
        copiedButton: 'ನಕಲಿಸಲಾಗಿದೆ',
        resetButton: 'ಮತ್ತೊಂದು ವಿಚಾರಣೆ ಸಿದ್ಧಪಡಿಸಿ',
        whatsappNote: 'ಅಧಿಕೃತ WhatsApp ಸಂಖ್ಯೆ ದೃಢೀಕೃತವಾಗುವವರೆಗೆ WhatsApp ಚಾಟ್ ನಿಷ್ಕ್ರಿಯವಾಗಿರುತ್ತದೆ.',
      },
    },
    privacyPage: {
      eyebrow: 'ಗೌಪ್ಯತೆ ಮತ್ತು ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಸೂಚನೆ',
      titleStart: 'ಫ್ರಂಟ್‌ಎಂಡ್ ಸ್ಪಷ್ಟತೆ.',
      titleAccent: 'ನಿಮ್ಮ ಮಾಹಿತಿ ನಿಮ್ಮ ಬಳಿಯೇ ಇರುತ್ತದೆ.',
      intro: 'ಈ ಜಾಲತಾಣವು ಸಾರ್ವಜನಿಕ ಬಿಡುಗಡೆಗೆ ಮುನ್ನ ಕಾಲಭೈರವೇಶ್ವರ ಎಂಟರ್‌ಪ್ರೈಸಸ್‌ಗಾಗಿ ನಿರ್ಮಿಸಲಾದ ಸ್ಥಿರ (static), ಫ್ರಂಟ್‌ಎಂಡ್-ಮಾತ್ರ ಕಾರ್ಪೊರೇಟ್ ಪ್ರಾತ್ಯಕ್ಷಿಕೆಯಾಗಿದೆ.',
      points: [
        { title: 'ಸರ್ವರ್ ಪ್ರಸರಣವಿಲ್ಲ', body: 'ವಿಚಾರಣಾ ಫಾರ್ಮ್ ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿಯೇ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ಸ್ಥಳೀಯವಾಗಿ ಸಾರಾಂಶವನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತದೆ. ಯಾವುದೇ ಸರ್ವರ್‌ಗೆ ಮಾಹಿತಿ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.' },
        { title: 'localStorage ಸಂಗ್ರಹವಿಲ್ಲ', body: 'ಫಾರ್ಮ್‌ನಲ್ಲಿ ನಮೂದಿಸಿದ ವೈಯಕ್ತಿಕ ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು localStorage ಅಥವಾ ಕುಕೀಗಳಲ್ಲಿ ಉಳಿಸಲಾಗುವುದಿಲ್ಲ.' },
        { title: 'ನೇರ ದೂರವಾಣಿ ಕರೆಗಳು', body: 'ದೂರವಾಣಿ ಸಂಖ್ಯೆಯನ್ನು ಕ್ಲಿಕ್ ಮಾಡುವುದರಿಂದ ದೃಢೀಕೃತ ಸಂಖ್ಯೆಗಳಿಗೆ ನೇರ ಕರೆ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ.' },
        { title: 'ಪ್ರಕಟಣೆಗೆ ಮುನ್ನ ದೃಢೀಕರಣ', body: 'ಮಾಲೀಕರಿಂದ ವ್ಯವಹಾರ ವಿವರಗಳು ಮತ್ತು ಕನ್ನಡ ಅನುವಾದ ಅನುಮೋದನೆಗೊಳ್ಳುವವರೆಗೆ search indexing (noindex) ನಿಷ್ಕ್ರಿಯವಾಗಿರುತ್ತದೆ.' },
      ],
    },
    island: {
      collapsedLabel: 'ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
      closeLabel: 'ಸಂಪರ್ಕ ಸಹಾಯಕವನ್ನು ಮುಚ್ಚಿ',
      heading: 'ಸಂವಾದ ಆರಂಭಿಸಿ',
      subheading: 'KBL ಗೆ ನೇರವಾಗಿ ಕರೆ ಮಾಡಿ ಅಥವಾ ವಿಚಾರಣೆ ಸಿದ್ಧಪಡಿಸಿ.',
      callPrefix: 'ಕರೆ ಮಾಡಿ',
      enquiryAction: 'ಸಹಾಯ ಕೋರಿ',
      serviceEnquiryPrefix: 'ವಿಚಾರಿಸಿ:',
      whatsappNote: 'WhatsApp ಸಂಖ್ಯೆ ದೃಢೀಕರಣ ಬಾಕಿ ಇದೆ',
    },
    footer: {
      exploreHeading: 'ಅನ್ವೇಷಿಸಿ',
      servicesHeading: 'ನಮ್ಮ ವಿಭಾಗಗಳು',
      contactHeading: 'ನೇರ ಸಂಪರ್ಕ',
      prepareEnquiry: 'ವಿಚಾರಣೆ ಸಿದ್ಧಪಡಿಸಿ',
      privacyLabel: 'ಗೌಪ್ಯತೆ ಸೂಚನೆ',
      confirmationNote: 'ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಆವೃತ್ತಿ (noindex). ಲೋಗೋ, ಪ್ರವಾಸ ವಿಭಾಗದ ಸಂಬಂಧ ಮತ್ತು ವ್ಯವಹಾರ ವಿವರಗಳು ಮಾಲೀಕರ ದೃಢೀಕರಣಕ್ಕೆ ಒಳಪಟ್ಟಿವೆ.',
      copyrightSuffix: 'ಕಾಲಭೈರವೇಶ್ವರ ಎಂಟರ್‌ಪ್ರೈಸಸ್',
    },
    notFound: {
      eyebrow: '404 · ಪುಟ ಕಂಡುಬಂದಿಲ್ಲ',
      title: 'ನೀವು ಹುಡುಕಿದ ಪುಟ ಲಭ್ಯವಿಲ್ಲ.',
      body: 'ನಮ್ಮ ಆರು ಸೇವಾ ವಿಭಾಗಗಳನ್ನು ಅನ್ವೇಷಿಸಿ ಅಥವಾ ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ.',
      cta: 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    },
  },
};
