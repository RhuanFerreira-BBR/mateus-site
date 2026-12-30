import type { FaqEntry } from '../../lib/schema';
import type { GuideKey, Locale, ServiceKey } from '../../lib/urls';

export interface GuideTableRow {
  col1: string;
  col2: string;
  col3: string;
}

export interface GuideContent {
  key: GuideKey;
  code: string;
  shortTitle: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  legalBasis: string;
  datePublished: string;
  dateModified: string;
  answerFirst: string;
  comparisonTitle: string;
  tableHeaders: [string, string, string];
  comparisonRows: GuideTableRow[];
  checklistTitle: string;
  checklistItems: {
    title: string;
    detail: string;
  }[];
  pitfallsTitle: string;
  pitfalls: string[];
  relatedServices: ServiceKey[];
  faqTitle: string;
  faqs: FaqEntry[];
  telegramPrefill: string;
  oabNote: string;
}

export interface GlossaryTerm {
  id: string;
  termCode: string;
  term: string;
  localLabel: string;
  category: string;
  definition: string;
  practicalNote: string;
  relatedService: ServiceKey;
  relatedGuide?: GuideKey;
}

export interface GlossaryContent {
  seoTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  answerFirst: string;
  categoriesLabel: string;
  practicalLabel: string;
  relatedLinkLabel: string;
  terms: GlossaryTerm[];
}

export interface GuidesBundle {
  locale: Locale;
  hubHeading: string;
  hubLead: string;
  guideReadLabel: string;
  glossaryNavLabel: string;
  glossaryCardTitle: string;
  glossaryCardDesc: string;
  glossaryCardCta: string;
  updatedPrefix: string;
  legalBasisLabel: string;
  relatedGuidesHeading: string;
  relatedServicesHeading: string;
  guides: Record<GuideKey, GuideContent>;
  glossary: GlossaryContent;
}
