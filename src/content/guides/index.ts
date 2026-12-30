import type { Locale } from '../../lib/urls';
import { guidesEn } from './en';
import { guidesPt } from './pt';
import { guidesRu } from './ru';
import type { GuidesBundle } from './types';

export const GUIDES_BUNDLES: Record<Locale, GuidesBundle> = {
  pt: guidesPt,
  en: guidesEn,
  ru: guidesRu,
};

export function getGuidesBundle(locale: Locale): GuidesBundle {
  return GUIDES_BUNDLES[locale];
}

export type { GlossaryContent, GlossaryTerm, GuideContent, GuidesBundle, GuideTableRow } from './types';
