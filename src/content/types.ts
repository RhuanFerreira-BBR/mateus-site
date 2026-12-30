import type { FaqEntry } from '../lib/schema';
import type { Locale, ServiceKey } from '../lib/urls';

export interface ServiceScenarioRow {
  scenario: string;
  pathway: string;
  focus: string;
}

export interface ServiceContent {
  key: ServiceKey;
  code: string;
  shortTitle: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  serviceType: string;
  scopeTag: string;
  summary: string;
  answerFirst: string;
  routerPreview: string;
  telegramPrefill: string;
  audienceBullets: string[];
  tableHeaders: {
    scenario: string;
    pathway: string;
    focus: string;
  };
  scenarios: ServiceScenarioRow[];
  processTitle: string;
  processSteps: {
    step: string;
    title: string;
    description: string;
  }[];
  oabScopeNote: string;
  faqTitle: string;
  faqs: FaqEntry[];
}

export interface SiteDictionary {
  locale: Locale;
  langTag: string;
  attorneyDisplayName: string;
  brandSubtitle: string;
  regionLabel: string;
  skipToContent: string;
  nav: {
    home: string;
    services: string;
    about: string;
    faq: string;
    contact: string;
    privacy: string;
    ctaPrimary: string;
    menuLabel: string;
    languageLabel: string;
    activeTrackPrefix: string;
  };
  home: {
    seoTitle: string;
    metaDescription: string;
    heroH1: string;
    heroLead: string;
    heroScope: string;
    routerHeading: string;
    routerSubnote: string;
    routerTelegramCtaPrefix: string;
    routerFormCta: string;
    routerGuideLink: string;
    oabShortNotice: string;
    portraitPlateLabel: string;
    portraitCaptionRole: string;
    channelTelegramLabel: string;
    channelInstagramLabel: string;
    stripItems: [string, string, string];
    servicesHeading: string;
    servicesLead: string;
    serviceOpenLabel: string;
    commitmentHeading: string;
    commitmentParagraphs: string[];
    commitmentPrinciples: {
      title: string;
      description: string;
    }[];
    commitmentLinkLabel: string;
    howItWorksHeading: string;
    howItWorksLead: string;
    howItWorksSteps: {
      step: string;
      title: string;
      description: string;
    }[];
    faqHeading: string;
    faqLead: string;
    faqAllLink: string;
    faqItems: FaqEntry[];
    triageHeading: string;
    triageLead: string;
    triageEthicalNote: string;
  };
  services: Record<ServiceKey, ServiceContent>;
  about: {
    seoTitle: string;
    metaDescription: string;
    h1: string;
    lead: string;
    answerFirst: string;
    paragraphs: string[];
    credentialsHeading: string;
    credentials: {
      label: string;
      value: string;
    }[];
    educationHeading: string;
    education: {
      period: string;
      title: string;
      institution: string;
      detail: string;
    }[];
    trajectoryHeading: string;
    trajectory: {
      period: string;
      role: string;
      summary: string;
    }[];
    linkedinLabel: string;
    ethicsHeading: string;
    ethicsBody: string;
    coverageHeading: string;
    coverageBody: string;
    ctaHeading: string;
    ctaBody: string;
  };
  faqPage: {
    seoTitle: string;
    metaDescription: string;
    h1: string;
    lead: string;
    answerFirst: string;
    categories: {
      id: string;
      label: string;
      items: FaqEntry[];
    }[];
  };
  contactPage: {
    seoTitle: string;
    metaDescription: string;
    h1: string;
    lead: string;
    directChannelsHeading: string;
    directChannelsLead: string;
    telegramCardTitle: string;
    telegramCardDesc: string;
    telegramCardCta: string;
    instagramCardTitle: string;
    instagramCardDesc: string;
    instagramCardCta: string;
    oabBoxTitle: string;
    oabBoxBody: string;
  };
  privacyPage: {
    seoTitle: string;
    metaDescription: string;
    h1: string;
    lead: string;
    sections: {
      heading: string;
      body: string;
    }[];
  };
  form: {
    areaLabel: string;
    profileLabel: string;
    profiles: { value: string; label: string }[];
    channelLabel: string;
    channels: { value: 'telegram' | 'email' | 'instagram'; label: string }[];
    contactPlaceholders: {
      telegram: string;
      email: string;
      instagram: string;
    };
    channelHints: {
      telegram: string;
      emailDirect: string;
      emailViaFallback: string;
      instagram: string;
    };
    channelSubmitLabels: {
      telegram: string;
      emailDirect: string;
      emailViaFallback: string;
      instagram: string;
    };
    channelResult: {
      telegram: {
        title: string;
        body: string;
        primaryCta: string;
      };
      emailDirect: {
        title: string;
        body: string;
        primaryCta: string;
        subjectPrefix: string;
      };
      emailViaFallback: {
        title: string;
        body: string;
        primaryCta: string;
      };
      instagram: {
        title: string;
        body: string;
        primaryCta: string;
        secondaryTelegramCta: string;
      };
    };
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    summaryLabel: string;
    summaryPlaceholder: string;
    consentLabel: string;
    submitLabel: string;
    telegramFallbackLabel: string;
    submittingLabel: string;
    successTitle: string;
    successBody: string;
    fallbackReadyTitle: string;
    fallbackReadyBody: string;
    openTelegramPrepared: string;
    copySummaryLabel: string;
    copiedLabel: string;
    errorTitle: string;
    errorBody: string;
    validationMissing: string;
  };
  footer: {
    navHeading: string;
    servicesHeading: string;
    channelsHeading: string;
    oabLine: string;
    copyright: string;
    ipNotice: string;
    ethicsNotice: string;
  };
  common: {
    breadcrumbHome: string;
    breadcrumbServices: string;
    relatedServicesHeading: string;
    chatTelegram: string;
    chatInstagram: string;
    startTriage: string;
    readMore: string;
    defaultTelegramPrefill: string;
  };
}
