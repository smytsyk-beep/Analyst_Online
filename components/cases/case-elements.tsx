import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CONTACT_LINKS } from '@/content/site.copy';
import type { CasesCopy } from '@/content/cases.copy';
import { multiCalendarSlug, type CaseSummary } from '@/content/cases/multicalendar';
import { dateLocale, type Locale } from '@/lib/i18n';
import { casePath } from '@/sanity/case-studies';
import { sanityImageUrl } from '@/sanity/image';
import { MultiCalendarExample } from './multicalendar-example';

export function CaseByline({ study }: { study: CaseSummary }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted-foreground">
      {study.industry && <span className="font-semibold text-primary">{study.industry}</span>}
      <time dateTime={study.publishedAt} className="sm:border-l sm:border-border sm:pl-3">
        {new Intl.DateTimeFormat(dateLocale(study.locale), {
          month: 'long',
          year: 'numeric',
          timeZone: 'UTC',
        }).format(new Date(study.publishedAt))}
      </time>
    </p>
  );
}

export function CaseVisual({ study }: { study: CaseSummary }) {
  const src = sanityImageUrl(study.coverImage, { width: 900 });
  if (src)
    return (
      <Image
        src={src}
        width={900}
        height={600}
        sizes="(min-width: 768px) 430px, 90vw"
        className="h-auto w-full rounded-2xl"
        alt={study.coverImage?.alt || study.title}
      />
    );
  return study.slug.current === multiCalendarSlug ? (
    <MultiCalendarExample locale={study.locale} />
  ) : null;
}

export function CaseMetrics({ metrics }: Pick<CaseSummary, 'metrics'>) {
  if (!metrics?.length) return null;
  return (
    <dl className="grid gap-4 border-t border-border bg-muted/25 px-5 py-5 min-[420px]:grid-cols-3 sm:px-8">
      {metrics.map((metric) => (
        <div
          key={metric._key}
          className="flex min-w-0 items-center gap-x-3 min-[420px]:flex-col min-[420px]:items-start"
        >
          <dt className="order-2 text-sm leading-snug text-muted-foreground [overflow-wrap:anywhere]">
            {metric.label}
          </dt>
          <dd className="order-1 min-w-10 text-3xl font-bold tracking-tight tabular-nums text-foreground sm:text-4xl">
            {metric.value}
          </dd>
          {metric.description && (
            <dd className="order-3 text-sm text-muted-foreground">{metric.description}</dd>
          )}
        </div>
      ))}
    </dl>
  );
}

export function CaseCard({ study, copy }: { study: CaseSummary; copy: CasesCopy }) {
  const hasVisual = study.coverImage?.asset || study.slug.current === multiCalendarSlug;
  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card/95 shadow-sm">
      <div
        className={`grid items-center gap-6 p-5 sm:p-8 ${hasVisual ? 'md:grid-cols-[1.1fr_1fr]' : ''}`}
      >
        <div className="min-w-0">
          <CaseByline study={study} />
          <h2 className="mb-3 mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
            <Link
              href={casePath(study.locale, study.slug.current)}
              className="rounded-sm hover:text-primary focus-visible:outline-primary"
            >
              {study.title}
            </Link>
          </h2>
          <p className="max-w-prose leading-relaxed text-muted-foreground">{study.summary}</p>
          <p className="mt-4 text-sm font-medium">
            {[study.client, study.statusLabel].filter(Boolean).join(' · ')}
          </p>
          <Button asChild className="mt-6">
            <Link href={casePath(study.locale, study.slug.current)}>
              {copy.readCase}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        {hasVisual && <CaseVisual study={study} />}
      </div>
      <CaseMetrics metrics={study.metrics} />
    </article>
  );
}

export function CaseContact({ locale, copy }: { locale: Locale; copy: CasesCopy }) {
  return (
    <section className="flex flex-wrap items-center justify-between gap-5 rounded-xl border-l-4 border-primary bg-card/85 p-5 sm:p-7">
      <div className="max-w-xl">
        <h2 className="text-xl font-bold">{copy.ctaTitle}</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{copy.ctaText}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button asChild>
          <Link href={`/${locale}/contact?purpose=question`}>
            {copy.ctaTelegram}
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild variant="ghost">
          <a href={CONTACT_LINKS.email}>
            <Mail aria-hidden="true" />
            {copy.ctaEmail}
          </a>
        </Button>
      </div>
    </section>
  );
}
