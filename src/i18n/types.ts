export interface TranslationSchema {
  breadcrumbHome: string;
  breadcrumbAria: string;
  nav: {
    links: { label: string; href: string }[];
    cta: string;
    mobileCta: string;
    readingMode: string;
    darkName: string;
    lightName: string;
    openMenu: string;
    closeMenu: string;
    switchLanguageLabel: string;
    languageMenuTitle: string;
    primaryAria: string;
    mobileAria: string;
  };
  hero: {
    city: string;
    tagline: string;
    themeDark: string;
    themeLight: string;
    themeAriaPrefix: string;
    h1Line1: string;
    h1Line2Prefix: string;
    h1Highlight: string;
    subtitle: string;
    primaryCta: string;
    primaryWhatsappMsg: string;
    secondaryCta: string;
    imageAlt: string;
    imageKicker: string;
    imageCaption: string;
    imageLocation: string;
    stats: {
      value: string;
      label: string;
      detail: string;
    }[];
  };
  marquee: {
    ariaLabel: string;
    headingPrefix: string;
    clients: {
      id: string;
      name: string;
      segment: string;
      mark: 'diamond' | 'crest' | 'shield' | 'arch' | 'frame' | 'compass';
    }[];
  };
  about: {
    kicker: string;
    title: string;
    paragraph1Prefix: string;
    paragraph1Brand: string;
    paragraph1Suffix: string;
    paragraph2: string;
    cta: string;
    ctaWhatsappMsg: string;
    differentials: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  metrics: {
    kicker: string;
    title: string;
    subtitle: string;
    stats: {
      id: string;
      target: number;
      prefix?: string;
      suffix?: string;
      label: string;
      context: string;
    }[];
  };
  services: {
    kicker: string;
    title: string;
    topCta: string;
    cardFooterNote: string;
    cardCta: string;
    items: {
      id: string;
      number: string;
      subtitle: string;
      title: string;
      description: string;
      deliverables: string[];
      whatsappMessage: string;
      featured?: boolean;
    }[];
  };
  portfolio: {
    kicker: string;
    title: string;
    filterAria: string;
    categories: {
      all: string;
      sites: string;
      branding: string;
      instagram: string;
    };
    showing: string;
    projectSingular: string;
    projectPlural: string;
    inCategory: string;
    resetFilter: string;
    openProjectAriaPrefix: string;
    viewDetails: string;
    readDetails: string;
    closeModalAria: string;
    challengeHeading: string;
    solutionHeading: string;
    outcomeLabel: string;
    modalCta: string;
    modalWhatsappTemplate: string;
    projects: {
      id: string;
      title: string;
      client: string;
      location: string;
      categoryKey: 'sites' | 'branding' | 'instagram';
      categoryLabel: string;
      deliveryTime: string;
      outcome: string;
      summary: string;
      challenge: string;
      solution: string;
      image: string;
      imageAlt: string;
    }[];
  };
  caseStudies: {
    kicker: string;
    title: string;
    prevAria: string;
    nextAria: string;
    tabListAria: string;
    caseLabel: string;
    problemHeading: string;
    solutionHeading: string;
    implementedHeading: string;
    resultsHeading: string;
    cta: string;
    ctaWhatsappTemplate: string;
    items: {
      id: string;
      number: string;
      segment: string;
      client: string;
      location: string;
      deliveryTime: string;
      headlineMetric: string;
      headline: string;
      problem: string;
      solution: string;
      deliverables: string[];
      resultsSummary: string;
      metrics: { value: string; label: string }[];
      image: string;
    }[];
  };
  testimonials: {
    kicker: string;
    title: string;
    items: {
      id: string;
      service: string;
      city: string;
      quote: string;
      author: string;
      role: string;
      company: string;
    }[];
  };
  pricing: {
    kicker: string;
    title: string;
    helper: string;
    mostPopular: string;
    selected: string;
    addonsKicker: string;
    addonsTitle: string;
    addonsCta: string;
    addonIncluded: string;
    addonSelect: string;
    planSelectedLabel: string;
    addonsEmptyPrompt: string;
    addonsSelectedHeading: string;
    addonsClearSelection: string;
    addonsIncludeInQuote: string;
    addonsQuoteWithPlanTemplate: string;
    addonsQuoteOnlyTemplate: string;
    plans: {
      id: string;
      name: string;
      target: string;
      delivery: string;
      pricePrefix: string;
      priceRange: string;
      highlighted?: boolean;
      features: string[];
      ctaLabel: string;
      whatsappMessage: string;
    }[];
    additionalServices: {
      id: string;
      name: string;
      pricePrefix: string;
      priceRange: string;
      description: string;
    }[];
  };
  trust: {
    kicker: string;
    title: string;
    subtitle: string;
    badges: {
      id: 'secure-payment' | 'support-12h' | 'satisfaction-guarantee';
      title: string;
      subtitle: string;
      description: string;
    }[];
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    whatsappLabel: string;
    instagramLabel: string;
    locationLabel: string;
    locationValue: string;
    successTitle: string;
    successDesc: string;
    sendWhatsAppBtn: string;
    editInfoBtn: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    nameError: string;
    companyLabel: string;
    companyPlaceholder: string;
    companyError: string;
    phoneLabel: string;
    phonePlaceholder: string;
    phoneError: string;
    serviceLabel: string;
    serviceOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    directCallLink: string;
    whatsappLabels: {
      greetingPrefix: string;
      from: string;
      interest: string;
      phone: string;
      details: string;
      closing: string;
    };
  };
  footer: {
    summary: string;
    navAria: string;
    themeToLight: string;
    themeToDark: string;
    themeLightLabel: string;
    themeDarkLabel: string;
    copyrightSuffix: string;
  };
  floating: {
    tooltipHighlight: string;
    tooltipSuffix: string;
    ariaLabel: string;
    ctaLabel: string;
    message: string;
    scrollToTopAria: string;
  };
}
