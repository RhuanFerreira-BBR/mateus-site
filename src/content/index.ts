import type { Locale } from '../lib/urls';
import { en } from './en';
import { pt } from './pt';
import { ru } from './ru';
import type { SiteDictionary } from './types';

export const DICTIONARIES: Record<Locale, SiteDictionary> = {
  pt,
  en,
  ru,
};

export function getDictionary(locale: Locale): SiteDictionary {
  return DICTIONARIES[locale];
}

export type { ServiceContent, ServiceScenarioRow, SiteDictionary } from './types';
