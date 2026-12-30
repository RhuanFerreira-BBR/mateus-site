import { SITE_CONFIG } from '../config/site';
import { absoluteUrl, HREFLANG, type Locale } from './urls';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface DefinedTermSchemaEntry {
  name: string;
  description: string;
  termCode?: string;
}

export interface SchemaOptions {
  locale: Locale;
  pagePath: string;
  title: string;
  description: string;
  site?: URL;
  breadcrumbs?: BreadcrumbItem[];
  faq?: FaqEntry[];
  service?: {
    name: string;
    description: string;
    serviceType: string;
  };
  article?: {
    headline: string;
    description: string;
    datePublished: string;
    dateModified: string;
    about?: string[];
  };
  definedTerms?: {
    name: string;
    description: string;
    terms: DefinedTermSchemaEntry[];
  };
}

const LEGAL_SERVICE_NAME: Record<Locale, string> = {
  pt: 'Mateus Szczepanski S. Merlo — Consultoria Jurídica e Advocacia',
  en: 'Mateus Szczepanski S. Merlo — Legal Advisory and Law Practice',
  ru: 'Матеуш Щепаньский С. Мерло — Юридические консультации и адвокатская практика',
};

const JOB_TITLE: Record<Locale, string> = {
  pt: 'Advogado — OAB/RS 117.903',
  en: 'Attorney at Law — OAB/RS 117.903 (Brazil)',
  ru: 'Адвокат в Бразилии — OAB/RS 117.903',
};

const PRACTICE_DESCRIPTION: Record<Locale, string> = {
  pt: 'Atuação jurídica judicial e extrajudicial no Sul do Brasil para estrangeiros, profissionais remotos e empreendedores: consultoria imigratória, contratos, direito imobiliário, empresas e direito de família.',
  en: 'Judicial and extrajudicial legal advisory in Southern Brazil for foreigners, remote professionals, and entrepreneurs: immigration, contracts, real estate, business structuring, and family law.',
  ru: 'Судебная и внесудебная правовая поддержка на юге Бразилии для иностранцев, удалённых специалистов и предпринимателей: иммиграция, договоры, недвижимость, бизнес и семейное право.',
};

export function buildSchemaGraph(opts: SchemaOptions): Record<string, unknown> {
  const { locale, pagePath, title, description, site, breadcrumbs, faq, service, article, definedTerms } = opts;
  const rootUrl = absoluteUrl('/', site);
  const pageUrl = absoluteUrl(pagePath, site);
  const portraitUrl = absoluteUrl(SITE_CONFIG.portraitPath, site);
  const crestUrl = absoluteUrl(SITE_CONFIG.crestPath, site);
  const langTag = HREFLANG[locale];

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': `${rootUrl}#website`,
      url: rootUrl,
      name: SITE_CONFIG.shortName,
      inLanguage: ['pt-BR', 'en', 'ru'],
      publisher: { '@id': `${rootUrl}#legal-service` },
    },
    {
      '@type': 'Attorney',
      '@id': `${rootUrl}#attorney`,
      name: SITE_CONFIG.legalName,
      alternateName: [SITE_CONFIG.shortName, SITE_CONFIG.russianName],
      jobTitle: JOB_TITLE[locale],
      identifier: SITE_CONFIG.oab,
      url: rootUrl,
      image: portraitUrl,
      address: {
        '@type': 'PostalAddress',
        addressLocality: SITE_CONFIG.city,
        addressRegion: SITE_CONFIG.state,
        addressCountry: SITE_CONFIG.country,
      },
      alumniOf: [
        {
          '@type': 'CollegeOrUniversity',
          name: 'Pontifícia Universidade Católica do Rio Grande do Sul (PUCRS)',
        },
        {
          '@type': 'EducationalOrganization',
          name: 'Fundação Escola Superior do Ministério Público (FMP)',
        },
      ],
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'Bar Registration',
          name: SITE_CONFIG.oab,
          recognizedBy: {
            '@type': 'Organization',
            name: 'Ordem dos Advogados do Brasil — Seccional Rio Grande do Sul (OAB/RS)',
          },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'Postgraduate Specialization',
          name: 'Pós-graduação Lato Sensu em Direito Civil e Processo Civil (FMP)',
        },
      ],
      knowsAbout: [
        'Brazilian Immigration Law',
        'Civil Law and Civil Procedure',
        'Real Estate Law and Land Registry (Cartórios)',
        'Commercial Contracts and Business Structuring',
        'Family Law and Succession Planning',
        'Remote Work and Digital Nomad Legal Advisory',
      ],
      knowsLanguage: ['pt-BR', 'en', 'ru'],
      sameAs: [...SITE_CONFIG.sameAs],
      worksFor: { '@id': `${rootUrl}#legal-service` },
    },
    {
      '@type': 'LegalService',
      '@id': `${rootUrl}#legal-service`,
      name: LEGAL_SERVICE_NAME[locale],
      description: PRACTICE_DESCRIPTION[locale],
      url: rootUrl,
      logo: crestUrl,
      image: portraitUrl,
      address: {
        '@type': 'PostalAddress',
        addressLocality: SITE_CONFIG.city,
        addressRegion: SITE_CONFIG.state,
        addressCountry: SITE_CONFIG.country,
      },
      founder: { '@id': `${rootUrl}#attorney` },
      areaServed: SITE_CONFIG.areaServed.map((name) => ({
        '@type': name === 'Brazil' ? 'Country' : name === 'Porto Alegre' ? 'City' : 'State',
        name,
      })),
      availableLanguage: [
        { '@type': 'Language', name: 'Portuguese', alternateName: 'pt-BR' },
        { '@type': 'Language', name: 'English', alternateName: 'en' },
        { '@type': 'Language', name: 'Russian', alternateName: 'ru' },
      ],
      sameAs: [...SITE_CONFIG.sameAs],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'legal consultation screening',
        url: SITE_CONFIG.telegramUrl,
        availableLanguage: ['Portuguese', 'English', 'Russian'],
      },
    },
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: langTag,
      isPartOf: { '@id': `${rootUrl}#website` },
      about: { '@id': `${rootUrl}#legal-service` },
      author: { '@id': `${rootUrl}#attorney` },
    },
  ];

  if (breadcrumbs && breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        item: absoluteUrl(item.path, site),
      })),
    });
  }

  if (service) {
    graph.push({
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: service.name,
      serviceType: service.serviceType,
      description: service.description,
      url: pageUrl,
      provider: { '@id': `${rootUrl}#legal-service` },
      areaServed: SITE_CONFIG.areaServed.map((name) => ({
        '@type': name === 'Brazil' ? 'Country' : 'State',
        name,
      })),
      availableLanguage: ['pt-BR', 'en', 'ru'],
    });
  }

  if (article) {
    graph.push({
      '@type': 'Article',
      '@id': `${pageUrl}#article`,
      headline: article.headline,
      description: article.description,
      inLanguage: langTag,
      datePublished: article.datePublished,
      dateModified: article.dateModified,
      mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
      author: { '@id': `${rootUrl}#attorney` },
      publisher: { '@id': `${rootUrl}#legal-service` },
      image: portraitUrl,
      ...(article.about && article.about.length > 0 ? { about: article.about } : {}),
    });
  }

  if (definedTerms && definedTerms.terms.length > 0) {
    graph.push({
      '@type': 'DefinedTermSet',
      '@id': `${pageUrl}#glossary`,
      name: definedTerms.name,
      description: definedTerms.description,
      url: pageUrl,
      inLanguage: langTag,
      hasDefinedTerm: definedTerms.terms.map((term) => ({
        '@type': 'DefinedTerm',
        name: term.name,
        description: term.description,
        ...(term.termCode ? { termCode: term.termCode } : {}),
        inDefinedTermSet: { '@id': `${pageUrl}#glossary` },
      })),
    });
  }

  if (faq && faq.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      inLanguage: langTag,
      mainEntity: faq.map((entry) => ({
        '@type': 'Question',
        name: entry.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: entry.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
