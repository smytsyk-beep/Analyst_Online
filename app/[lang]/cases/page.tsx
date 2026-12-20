import type { Metadata } from 'next';
import { CaseCard, CaseContact } from '@/components/cases/case-elements';
import JsonLd from '@/components/seo/json-ld';
import { languageTag, LOCALES, type Locale } from '@/lib/i18n';
import { breadcrumbSchema } from '@/lib/schema';
import { socialPreviewMetadata } from '@/lib/seo-metadata';
import { getCaseCatalog, getCases } from '@/sanity/case-studies';

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const {
    copy,
    seoTitle: title,
    seoDescription: description,
    socialImage,
  } = await getCaseCatalog(lang);
  const url = `https://analyst-online.com/${lang}/cases`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(
        LOCALES.map((locale) => [languageTag(locale), `/${locale}/cases`]),
      ),
    },
    ...socialPreviewMetadata({
      title,
      description,
      url,
      locale: lang,
      image: socialImage,
      imageAlt: copy.pageTitle,
    }),
  };
}

export default async function CasesPage({ params }: Props) {
  const { lang } = await params;
  const [{ copy }, studies] = await Promise.all([getCaseCatalog(lang), getCases(lang)]);
  return (
    <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-4 pb-12 pt-24 sm:gap-10 sm:px-6 sm:pb-16 sm:pt-28">
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Analyst Online', href: `/${lang}` },
          { name: copy.pageTitle, href: `/${lang}/cases` },
        ])}
      />
      <header className="max-w-3xl">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">{copy.pageTitle}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {copy.pageSubtitle}
        </p>
      </header>
      {studies.length > 0 ? (
        <div className="grid gap-6">
          {studies.map((study) => (
            <CaseCard key={study.slug.current} study={study} copy={copy} />
          ))}
        </div>
      ) : (
        <p>{copy.empty}</p>
      )}
      <CaseContact locale={lang} copy={copy} />
    </div>
  );
}
