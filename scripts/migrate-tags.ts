import { mkdirSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createClient } from 'next-sanity';
import { sanityConfig } from '../sanity/config';
import { tagProjection } from '../sanity/tagProjection';

const labels = ['Google Calendar API', 'Telegram Bot API'];
const dictionary = labels.map((title) => {
  const current = title.toLowerCase().replaceAll(' ', '-');
  return {
    _id: 'tag.' + current,
    _type: 'tag',
    title,
    slug: { _type: 'slug', current },
    active: true,
  };
});
type Doc = {
  _id: string;
  _rev: string;
  locale: string;
  tags?: string[];
  tagRefs?: unknown[];
  tagsMigrated?: boolean;
};
async function main() {
  const token = process.env.SANITY_API_TOKEN;
  assert(token, 'Authenticated raw read required');
  const client = createClient({ ...sanityConfig, token, perspective: 'raw' });
  const query = '*[_type in ["caseStudy","blogPost"]]';
  const docs = await client.fetch<Doc[]>(query);
  const existing = await client.fetch<typeof dictionary>('*[_type=="tag"]');
  const pending = docs.filter((d) => !d.tagsMigrated && d.tags?.length && !d.tagRefs);
  console.log(
    sanityConfig.dataset,
    'pending',
    pending.map((d) => [d._id, d.locale, d.tags]),
  );
  const checks = await client.fetch('$fixtures[]{' + tagProjection + '}', {
    fixtures: [{ tags: labels }, { tags: labels, tagsMigrated: true }, { tagRefs: [] }, {}],
  });
  assert.deepEqual(
    checks.map((d: { tags: string[] }) => d.tags),
    [labels, [], [], []],
  );
  if (pending.length) {
    // Guard the approved production scope and refuse to overwrite subsequent edits.
    assert.deepEqual(pending.map((d) => d.locale).sort(), ['en', 'ro', 'ru', 'ua']);
    assert.equal(existing.length, 0);
    assert.equal(pending.length, docs.length);
    const tx = client.transaction();
    for (const tag of dictionary) tx.create(tag);
    for (const doc of pending) {
      assert.equal((doc as Doc & { _type: string })._type, 'caseStudy');
      assert(!doc._id.includes('drafts.') && !doc._id.startsWith('versions.'));
      assert.deepEqual(doc.tags, labels);
      const tagRefs = dictionary.map((tag) => ({
        _key: tag.slug.current,
        _type: 'reference',
        _ref: tag._id,
      }));
      tx.patch(doc._id, (p) => p.ifRevisionId(doc._rev).set({ tagRefs, tagsMigrated: true }));
    }
    if (!process.argv.includes('--apply')) return console.log('Dry run OK');
    mkdirSync('.backups', { recursive: true });
    const path = '.backups/tags-' + Date.now() + '.json';
    writeFileSync(path, JSON.stringify(docs, null, 2), { flag: 'wx' });
    console.log('Backup', path);
    await tx.commit({ visibility: 'sync' });
    const result = await client.fetch<Array<{ _id: string; tags: string[] }>>(
      query + '{_id,' + tagProjection + '}',
    );
    for (const doc of pending)
      assert.deepEqual(result.find((d) => d._id === doc._id)?.tags, doc.tags);
    console.log('Verified', result.length);
  } else console.log('No pending documents');
}
main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
