import { cache } from 'react';
import { casesCopy, type CasesCopy } from '@/content/cases.copy';
import {
  multiCalendarCase,
  multiCalendarSlug,
  type CaseStudy,
  type CaseSummary,
} from '@/content/cases/multicalendar';
import { languageTag, LOCALES, type Locale } from '@/lib/i18n';
import { sanityClient } from './client';
import { isSanityConfigured } from './config';
import { parseJsonPageContent, sanityFetchOptions } from './fetch';
import type { SanityImageValue } from './image';
import {
  allCasesForSitemapQuery,
  casesPageQuery,
  caseStudiesListQuery,
  caseStudyQuery,
} from './queries';

type CatalogPage = {
  title?: string;
  description?: string;
  seoTitle?: string;
  seoDescription?: string;
  socialImage?: SanityImageValue;
  content?: unknown;
};

export const getCaseCatalog = cache(async (locale: Locale) => {
  const defaults = casesCopy[locale];
  const page = isSanityConfigured()
    ? await sanityClient
        .fetch<CatalogPage | null>(casesPageQuery, { locale }, sanityFetchOptions('page'))
        .catch(() => {
          console.warn('Using the local case catalog copy.');
          return null;
        })
    : null;
  const copy = {
    ...defaults,
    ...parseJsonPageContent<CasesCopy>(page?.content, 'case catalog'),
    pageTitle: page?.title ?? defaults.pageTitle,
    pageSubtitle: page?.description ?? defaults.pageSubtitle,
  };
  return {
    copy,
    seoTitle: page?.seoTitle ?? `${copy.pageTitle} — Analyst Online`,
    seoDescription: page?.seoDescription ?? copy.pageSubtitle,
    socialImage: page?.socialImage,
  };
});

const publishedOptions = { ...sanityFetchOptions('caseStudy'), perspective: 'published' as const };

export async function getCases(locale: Locale): Promise<CaseSummary[]> {
  if (!isSanityConfigured()) return [multiCalendarCase(locale)];
  return sanityClient.fetch(caseStudiesListQuery, { locale }, publishedOptions);
}

export const getCaseStudy = cache(
  async (locale: Locale, slug: string): Promise<CaseStudy | null> => {
    if (!isSanityConfigured()) return slug === multiCalendarSlug ? multiCalendarCase(locale) : null;
    return sanityClient.fetch(caseStudyQuery, { locale, slug }, publishedOptions);
  },
);

type CaseRoute = { slug: string; locale: Locale; publishedAt: string; _updatedAt?: string };

export const getCaseRoutes = cache(async (): Promise<CaseRoute[]> => {
  if (!isSanityConfigured())
    return LOCALES.map((locale) => ({
      locale,
      slug: multiCalendarSlug,
      publishedAt: multiCalendarCase(locale).publishedAt,
    }));
  return sanityClient.fetch(allCasesForSitemapQuery, { locales: [...LOCALES] }, publishedOptions);
});

export function casePath(locale: Locale, slug: string) {
  return `/${locale}/cases/${encodeURIComponent(slug)}`;
}

export function caseLanguages(routes: CaseRoute[], slug: string) {
  return Object.fromEntries(
    routes
      .filter((route) => route.slug === slug)
      .map((route) => [
        languageTag(route.locale),
        `https://analyst-online.com${casePath(route.locale, slug)}`,
      ]),
  );
}
