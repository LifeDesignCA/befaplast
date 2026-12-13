export type ProductCategoryKey =
  | "all"
  | "injection"
  | "thermoforming"
  | "packaging"
  | "custom";

export interface ProductItem {
  id: string;
  category: Exclude<ProductCategoryKey, "all">;
  name: string;
  subtitle: string;
  description: string;
  polymers: string[];
  process: string;
  specs: string[];
  image: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    siteName: string;
  };
  topbar: {
    location: string;
    specialty: string;
    hours: string;
  };
  nav: {
    home: string;
    expertise: string;
    products: string;
    about: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleHighlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: {
      value: string;
      label: string;
      detail: string;
    }[];
  };
  expertise: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewAll: string;
    pillars: {
      id: string;
      number: string;
      tag: string;
      title: string;
      description: string;
      bullets: string[];
      materials: string[];
      image: string;
      imageAlt: string;
    }[];
  };
  sectors: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      id: string;
      title: string;
      description: string;
      applications: string[];
    }[];
  };
  products: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewCatalog: string;
    requestQuoteForProduct: string;
    categories: Record<ProductCategoryKey, string>;
    items: ProductItem[];
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  quality: {
    eyebrow: string;
    title: string;
    subtitle: string;
    imageAlt: string;
    commitments: {
      title: string;
      description: string;
    }[];
    polymersTitle: string;
    polymers: {
      code: string;
      name: string;
      use: string;
    }[];
  };
  advantage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: {
      title: string;
      description: string;
    }[];
  };
  machinePark: {
    eyebrow: string;
    title: string;
    subtitle: string;
    specs: {
      value: string;
      unit: string;
      label: string;
      detail: string;
    }[];
  };
  ctaBand: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  quoteForm: {
    eyebrow: string;
    title: string;
    subtitle: string;
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      company: string;
      companyPlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      process: string;
      processOptions: {
        injection: string;
        thermoforming: string;
        both: string;
        mold: string;
      };
      sector: string;
      sectorOptions: {
        industry: string;
        packaging: string;
        logistics: string;
        agro: string;
        automotive: string;
        other: string;
      };
      volume: string;
      volumeOptions: {
        prototype: string;
        medium: string;
        large: string;
        recurring: string;
      };
      message: string;
      messagePlaceholder: string;
    };
    submit: string;
    submitting: string;
    responseGuarantee: string;
    successTitle: string;
    successBody: string;
    resetButton: string;
  };
  contactInfo: {
    title: string;
    subtitle: string;
    addressLabel: string;
    addressValue: string;
    factoryLabel: string;
    factoryValue: string;
    iceLabel: string;
    iceValue: string;
    phoneLabel: string;
    phoneValue: string;
    emailLabel: string;
    emailValue: string;
    hoursLabel: string;
    hoursValue: string;
    whatsappCta: string;
    mapTitle: string;
    mapSubtitle: string;
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    storyTitle: string;
    storyParagraphs: string[];
    identityTitle: string;
    identityItems: { label: string; value: string }[];
    valuesTitle: string;
    values: { title: string; description: string }[];
  };
  expertisePage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    materialsTableTitle: string;
    materialsTableSubtitle: string;
    tableHeaders: {
      polymer: string;
      process: string;
      properties: string;
      applications: string;
    };
    materialsRows: {
      polymer: string;
      process: string;
      properties: string;
      applications: string;
    }[];
  };
  productsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    customBannerTitle: string;
    customBannerText: string;
    customBannerCta: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  footer: {
    description: string;
    navigationTitle: string;
    expertiseTitle: string;
    contactTitle: string;
    rights: string;
    legal: string;
    madeInMorocco: string;
  };
}
