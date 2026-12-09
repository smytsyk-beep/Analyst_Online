import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtemp, mkdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { gunzipSync } from 'node:zlib';
import test from 'node:test';

test('updated Sanity CLI can export a dataset into a readable archive', async () => {
  const fixture = { _id: 'fixture-document', _type: 'page', title: 'Compatibility fixture' };
  const server = createServer((request, response) => {
    assert.equal(new URL(request.url!, 'http://localhost').pathname, '/data/export/fixture');
    response.writeHead(200, { 'Content-Type': 'application/x-ndjson' });
    response.end(JSON.stringify(fixture) + '\n');
  });
  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  try {
    const address = server.address();
    assert.ok(address && typeof address !== 'string');
    const base = `http://127.0.0.1:${address.port}`;
    const consumer = createRequire(
      path.join(process.cwd(), 'node_modules/@sanity/cli/package.json'),
    );
    const { exportDataset } = await import(pathToFileURL(consumer.resolve('@sanity/export')).href);
    const cache = path.join(process.cwd(), '.cache');
    await mkdir(cache, { recursive: true });
    const output = path.join(await mkdtemp(path.join(cache, 'export-test-')), 'fixture.tar.gz');
    const result = await exportDataset({
      client: { getUrl: (url: string) => base + url, config: () => ({ token: 'fixture-token' }) },
      dataset: 'fixture',
      outputPath: output,
      assets: false,
      raw: true,
      mode: 'stream',
    });
    assert.equal(result.documentCount, 1);
    const archive = gunzipSync(await readFile(output));
    assert.ok(archive.includes(Buffer.from('data.ndjson')));
    assert.ok(archive.includes(Buffer.from('Compatibility fixture')));
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});
