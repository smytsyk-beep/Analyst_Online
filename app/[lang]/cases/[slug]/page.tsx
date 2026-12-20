import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { PortableText } from '@portabletext/react';
import { CaseByline, CaseContact, CaseMetrics, CaseVisual } from '@/components/cases/case-elements';
import JsonLd from '@/components/seo/json-ld';
import { multiCalendarSlug } from '@/content/cases/multicalendar';
import { isLocale, type Locale } from '@/lib/i18n';
import { breadcrumbSchema } from '@/lib/schema';
import { socialPreviewMetadata } from '@/lib/seo-metadata';
import {
  caseLanguages,
  casePath,
  getCaseCatalog,
  getCaseRoutes,
  getCaseStudy,
} from '@/sanity/case-studies';

type Props = { params: Promise<{ lang: Locale; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const [study, routes] = await Promise.all([getCaseStudy(lang, slug), getCaseRoutes()]);
  if (!study) notFound();
  const title = study.seoTitle || `${study.title} — Analyst Online`;
  const description = study.seoDescription || study.summary;
  const url = `https://analyst-online.com${casePath(lang, slug)}`;
  const social = socialPreviewMetadata({
    title,
    description,
    url,
    locale: lang,
    image: study.coverImage,
  });
  return {
    title,
    description,
    alternates: { canonical: url, languages: caseLanguages(routes, slug) },
    ...social,
    openGraph: { ...social.openGraph, type: 'article', publishedTime: study.publishedAt },
  };
}

export default async function CasePage({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const [study, { copy }] = await Promise.all([getCaseStudy(lang, slug), getCaseCatalog(lang)]);
  if (!study) notFound();
  const hasVisual = study.coverImage?.asset || slug === multiCalendarSlug;
  const sections: { id: string; title: string; body: ReactNode }[] = [
    { id: 'challenge', title: copy.challenge, body: <p>{study.challenge}</p> },
    { id: 'solution', title: copy.solution, body: <p>{study.solution}</p> },
  ];
  if (study.features?.length)
    sections.push({
      id: 'features',
      title: copy.features,
      body: (
        <ul className="list-disc space-y-2 pl-5 marker:text-primary">
          {study.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      ),
    });
  if (study.results?.length)
    sections.push({
      id: 'results',
      title: copy.results,
      body: <PortableText value={study.results} />,
    });
  if (study.audience)
    sections.push({ id: 'audience', title: copy.audience, body: <p>{study.audience}</p> });
  if (study.tags?.length)
    sections.push({
      id: 'technologies',
      title: copy.technologies,
      body: (
        <ul className="flex flex-wrap gap-2">
          {study.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-border bg-card px-2.5 py-1 text-sm font-medium text-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>
      ),
    });

  return (
    <article className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 pb-12 pt-20 sm:gap-8 sm:px-6 sm:pb-16 sm:pt-24">
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Analyst Online', href: `/${lang}` },
          { name: copy.pageTitle, href: `/${lang}/cases` },
          { name: study.title, href: casePath(lang, slug) },
        ])}
      />
      <Link
        href={`/${lang}/cases`}
        className="inline-flex min-h-10 items-center gap-2 self-start text-sm font-semibold text-primary underline-offset-4 hover:underline"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        {copy.back}
      </Link>
      <header className="overflow-hidden rounded-2xl border border-border bg-card/95">
        <div
          className={`grid items-center gap-6 p-5 sm:p-8 ${hasVisual ? 'md:grid-cols-[1.15fr_1fr]' : ''}`}
        >
          <div className="min-w-0">
            <CaseByline study={study} />
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              {study.title}
            </h1>
            <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted-foreground">
              {study.summary}
            </p>
            <p className="mt-5 text-sm font-medium">
              {[study.client, study.statusLabel].filter(Boolean).join(' · ')}
            </p>
          </div>
          {hasVisual && <CaseVisual study={study} />}
        </div>
        <CaseMetrics metrics={study.metrics} />
      </header>
      <div className="grid items-start gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12">
        <nav
          aria-label={copy.contents}
          className="rounded-xl border border-border bg-card/90 p-5 lg:sticky lg:top-20"
        >
          <p className="mb-3 text-sm font-bold">{copy.contents}</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 lg:flex-col">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  className="inline-block py-1 text-sm text-primary underline-offset-4 hover:underline"
                  href={`#${section.id}`}
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0 divide-y divide-border rounded-xl border border-border bg-card/95 px-5 sm:px-8">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24 py-6 sm:py-8">
              <h2 className="mb-3 text-2xl font-bold tracking-tight">{section.title}</h2>
              <div className="max-w-prose space-y-3 leading-relaxed text-foreground/85">
                {section.body}
              </div>
            </section>
          ))}
        </div>
      </div>
      <CaseContact locale={lang} copy={copy} />
    </article>
  );
}
