import { SITE_CONFIG } from '../config/site';

export type Locale = 'pt' | 'en' | 'ru';

export type PageKey = 'home' | 'about' | 'faq' | 'contact' | 'privacy' | 'glossary';

export type ServiceKey =
  | 'immigration'
  | 'contracts'
  | 'real-estate'
  | 'entrepreneur'
  | 'family'
  | 'remote';

export type GuideKey =
  | 'digital-nomad'
  | 'family-reunion'
  | 'foreign-property'
  | 'foreign-company';

export const LOCALES: readonly Locale[] = ['pt', 'en', 'ru'] as const;

export const HREFLANG: Record<Locale, string> = {
  pt: 'pt-BR',
  en: 'en',
  ru: 'ru',
};

export const OG_LOCALE: Record<Locale, string> = {
  pt: 'pt_BR',
  en: 'en_US',
  ru: 'ru_RU',
};

export const LOCALE_LABEL: Record<Locale, string> = {
  pt: 'PT-BR',
  en: 'EN',
  ru: 'RU',
};

export const SERVICE_ORDER: readonly ServiceKey[] = [
  'immigration',
  'contracts',
  'real-estate',
  'entrepreneur',
  'family',
  'remote',
] as const;

export const GUIDE_ORDER: readonly GuideKey[] = [
  'digital-nomad',
  'family-reunion',
  'foreign-property',
  'foreign-company',
] as const;

export const PAGE_ROUTES: Record<Locale, Record<PageKey, string>> = {
  pt: {
    home: '/',
    about: '/sobre/',
    faq: '/faq/',
    contact: '/contato/',
    privacy: '/privacidade/',
    glossary: '/glossario/',
  },
  en: {
    home: '/en/',
    about: '/en/about/',
    faq: '/en/faq/',
    contact: '/en/contact/',
    privacy: '/en/privacy/',
    glossary: '/en/glossary/',
  },
  ru: {
    home: '/ru/',
    about: '/ru/about/',
    faq: '/ru/faq/',
    contact: '/ru/contact/',
    privacy: '/ru/privacy/',
    glossary: '/ru/glossary/',
  },
};

export const SERVICE_SLUGS: Record<Locale, Record<ServiceKey, string>> = {
  pt: {
    immigration: 'consultoria-imigratoria',
    contracts: 'contratos-e-negocios',
    'real-estate': 'direito-imobiliario',
    entrepreneur: 'apoio-ao-empreendedor',
    family: 'direito-de-familia',
    remote: 'profissionais-remotos',
  },
  en: {
    immigration: 'immigration-advisory',
    contracts: 'contracts-and-business',
    'real-estate': 'real-estate-law',
    entrepreneur: 'entrepreneur-support',
    family: 'family-law',
    remote: 'remote-professionals',
  },
  ru: {
    immigration: 'immigration',
    contracts: 'contracts-and-business',
    'real-estate': 'real-estate',
    entrepreneur: 'entrepreneur-support',
    family: 'family-law',
    remote: 'remote-professionals',
  },
};

export const GUIDE_SLUGS: Record<Locale, Record<GuideKey, string>> = {
  pt: {
    'digital-nomad': 'visto-nomade-digital-brasil',
    'family-reunion': 'residencia-uniao-estavel-reuniao-familiar',
    'foreign-property': 'estrangeiro-comprar-alugar-imovel-brasil',
    'foreign-company': 'abrir-empresa-brasil-estrangeiro',
  },
  en: {
    'digital-nomad': 'brazil-digital-nomad-visa',
    'family-reunion': 'family-reunion-residency-brazil',
    'foreign-property': 'buying-renting-property-brazil-foreigners',
    'foreign-company': 'opening-company-brazil-foreigners',
  },
  ru: {
    'digital-nomad': 'brazil-digital-nomad-visa',
    'family-reunion': 'family-reunion-residency-brazil',
    'foreign-property': 'buying-renting-property-brazil-foreigners',
    'foreign-company': 'opening-company-brazil-foreigners',
  },
};

export function getBasePrefix(): string {
  const raw = import.meta.env.BASE_URL || '/';
  if (raw === '/' || raw === '') return '';
  return `/${raw.replace(/^\/+|\/+$/g, '')}`;
}

export function withBase(routePath: string): string {
  const base = getBasePrefix();
  const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`;
  if (!base) return normalized;
  if (normalized === '/') return `${base}/`;
  return `${base}${normalized}`;
}

export function getSiteOrigin(site?: URL): string {
  if (site) {
    return site.toString().replace(/\/+$/, '');
  }
  return 'https://mateusszczepanski.com.br';
}

export function absoluteUrl(routePath: string, site?: URL): string {
  const origin = getSiteOrigin(site);
  const pathWithBase = withBase(routePath);
  if (origin.endsWith(getBasePrefix()) && getBasePrefix() !== '') {
    const cleanRoute = routePath.startsWith('/') ? routePath : `/${routePath}`;
    return `${origin}${cleanRoute}`;
  }
  return `${origin}${pathWithBase}`;
}

export function getPagePath(locale: Locale, page: PageKey): string {
  return PAGE_ROUTES[locale][page];
}

export function getServicePath(locale: Locale, service: ServiceKey): string {
  const slug = SERVICE_SLUGS[locale][service];
  if (locale === 'pt') return `/servicos/${slug}/`;
  return `/${locale}/services/${slug}/`;
}

export function getGuidePath(locale: Locale, guide: GuideKey): string {
  const slug = GUIDE_SLUGS[locale][guide];
  if (locale === 'pt') return `/guias/${slug}/`;
  return `/${locale}/guides/${slug}/`;
}

export interface AlternateLinks {
  pt: string;
  en: string;
  ru: string;
}

export function getPageAlternates(page: PageKey): AlternateLinks {
  return {
    pt: getPagePath('pt', page),
    en: getPagePath('en', page),
    ru: getPagePath('ru', page),
  };
}

export function getServiceAlternates(service: ServiceKey): AlternateLinks {
  return {
    pt: getServicePath('pt', service),
    en: getServicePath('en', service),
    ru: getServicePath('ru', service),
  };
}

export function getGuideAlternates(guide: GuideKey): AlternateLinks {
  return {
    pt: getGuidePath('pt', guide),
    en: getGuidePath('en', guide),
    ru: getGuidePath('ru', guide),
  };
}

export function buildTelegramUrl(message?: string): string {
  if (!message) return SITE_CONFIG.telegramUrl;
  return `${SITE_CONFIG.telegramUrl}?text=${encodeURIComponent(message)}`;
}
