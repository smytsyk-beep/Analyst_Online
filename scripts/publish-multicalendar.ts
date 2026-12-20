import { createClient, type SanityDocument } from '@sanity/client';
import { casesCopy } from '../content/cases.copy';
import { multiCalendarCase, multiCalendarSlug } from '../content/cases/multicalendar';
import { LOCALES, type Locale } from '../lib/i18n';

// node --env-file=.env.local --import tsx scripts/publish-multicalendar.ts [--write]
async function publish() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const token = process.env.SANITY_API_TOKEN;
  if (!projectId || !token) throw new Error('Missing Sanity configuration');
  const client = createClient({
    projectId,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
    apiVersion: '2024-01-01',
    token,
    useCdn: false,
    perspective: 'raw',
  });
  const current = await client.fetch<{
    studies: { _id: string; locale: Locale }[];
    pages: (SanityDocument & { locale: Locale; content?: { data?: string } })[];
  }>(
    `{
    "studies": *[_type == "caseStudy" && slug.current == $slug]{_id,_rev,locale},
    "pages": *[_type == "page" && slug.current == "cases" && !(_id in path("drafts.**")) && !(_id in path("versions.**"))]{_id,_rev,locale,content}
  }`,
    { slug: multiCalendarSlug },
  );

  const changes: string[] = [];
  const transaction = client.transaction();
  for (const locale of LOCALES) {
    const id = `case-${multiCalendarSlug}-${locale}`;
    const existing = current.studies.filter((study) => study.locale === locale);
    if (existing.some((study) => study._id !== id))
      throw new Error(`Conflicting document for ${locale}`);
    if (!existing.length) {
      const study = multiCalendarCase(locale);
      transaction.create({
        ...study,
        _id: id,
        _type: 'caseStudy',
        slug: { _type: 'slug', ...study.slug },
      });
      changes.push(`create ${id}`);
    }
    // Replace the old placeholder once. Subsequent runs preserve edits in Studio.
    for (const page of current.pages.filter((item) => item.locale === locale)) {
      const content = JSON.parse(page.content?.data || '{}');
      if (!('comingSoonTitle' in content || 'comingSoonText' in content)) continue;
      delete content.comingSoonTitle;
      delete content.comingSoonText;
      const copy = casesCopy[locale];
      transaction.patch(page._id, (patch) =>
        patch.ifRevisionId(page._rev).set({
          title: copy.pageTitle,
          description: copy.pageSubtitle,
          seoTitle: `${copy.pageTitle} — Analyst Online`,
          seoDescription: copy.pageSubtitle,
          'content.data': JSON.stringify({ ...content, ...copy }, null, 2),
        }),
      );
      changes.push(`update ${locale} catalog`);
    }
  }
  console.log(changes.length ? changes.join('\n') : 'No changes needed.');
  if (changes.length && process.argv.includes('--write')) {
    await transaction.commit({ visibility: 'sync' });
    console.log('Published case and catalog updates.');
  }
}

publish().catch((error: unknown) => {
  const err = error as { statusCode?: number; message?: string };
  console.error(
    err.message?.startsWith('Conflicting document')
      ? err.message
      : `Case publication failed (${err.statusCode ?? 'check configuration'}).`,
  );
  process.exitCode = 1;
});
