import type { Locale } from './i18n';

// Keep navigation, language switching, redirects and hreflang on the same routes.
export const OFFER_ROUTE_GROUPS: Record<Locale, string>[] = [
  { ru: 'obuchenie-ai', ua: 'navchannia-ai', ro: 'curs-ai', en: 'ai-training' },
  {
    ru: 'services/ai-dlya-biznesa',
    ua: 'services/ai-dlya-biznesu',
    ro: 'services/ai-pentru-business',
    en: 'services/ai-for-business',
  },
  {
    ru: 'services/avtomatizatsiya-ai',
    ua: 'services/avtomatyzatsiya-ai',
    ro: 'services/automatizare-ai',
    en: 'services/ai-automation',
  },
  {
    ru: 'services/ai-google-sheets-excel',
    ua: 'services/ai-google-sheets-excel',
    ro: 'services/ai-google-sheets-excel',
    en: 'services/ai-google-sheets-excel',
  },
];

export function translateOfferPath(path: string, locale: Locale): string {
  return OFFER_ROUTE_GROUPS.find((group) => Object.values(group).includes(path))?.[locale] ?? path;
}

export function trainingPath(locale: Locale): string {
  return '/' + OFFER_ROUTE_GROUPS[0][locale];
}
