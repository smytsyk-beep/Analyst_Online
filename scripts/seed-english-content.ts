import { createClient, type SanityDocument } from '@sanity/client';
import { englishContentDocuments, type SeedDocument } from '../sanity/english-content';

function matchesSeed(existing: SanityDocument, seed: SeedDocument): boolean {
  if (existing._type !== seed._type) return false;
  if (seed._type === 'page') return existing.routePath === seed.routePath;
  if (seed._type === 'service') {
    return (
      (existing.slug as { current?: string } | undefined)?.current ===
      (seed.slug as { current: string }).current
    );
  }
  if (seed._type === 'omnidashBlock') return existing.blockType === seed.blockType;
  if (seed._type === 'faq')
    return existing.category === seed.category && existing.question === seed.question;
  return seed._type === 'contactInfo';
}

async function main() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const token = process.env.SANITY_API_TOKEN;
  if (!projectId || !token)
    throw new Error('Configure Sanity project ID and a write token in .env.local.');
  const client = createClient({
    projectId,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
    apiVersion: '2024-01-01',
    token,
    useCdn: false,
  });
  const existing = await client.fetch<SanityDocument[]>('*[locale == "en"]');
  const missing = englishContentDocuments().filter(
    (seed) => !existing.some((doc) => matchesSeed(doc, seed)),
  );
  console.log(
    JSON.stringify(
      {
        mode: process.argv.includes('--write') ? 'write' : 'dry-run',
        locale: 'en',
        existing: existing.length,
        create: missing.map((doc) => doc._id),
      },
      null,
      2,
    ),
  );
  if (!process.argv.includes('--write') || missing.length === 0) return;
  let transaction = client.transaction();
  for (const document of missing) transaction = transaction.createIfNotExists(document);
  await transaction.commit();
  const published = await client.fetch<number>(
    'count(*[locale == "en" && !(_id in path("drafts.**"))])',
  );
  console.log(`English content created. Published EN documents: ${published}.`);
}

main().catch((error: unknown) => {
  const status = (error as { statusCode?: number }).statusCode;
  // API errors can carry credential-bearing request details; never print the whole error.
  console.error(
    `English content seed failed${status ? ` (HTTP ${status})` : ''}. Check Sanity configuration and write permissions.`,
  );
  process.exitCode = 1;
});
