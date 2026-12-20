#!/usr/bin/env node

const baseUrlInput = process.argv[2] || process.env.PRODUCTION_BASE_URL;
if (!baseUrlInput) {
  console.error('Usage: npm run smoke:production -- https://example.com');
  process.exit(2);
}

const baseUrl = new URL(baseUrlInput);
const expectedOrigin = baseUrl.origin;
const locales = ['ua', 'ru', 'ro', 'en'];
const firstCase = '/cases/telegram-multicalendar';
const corePaths = [
  '',
  '/services',
  '/cases',
  firstCase,
  '/blog',
  '/omnidash',
  '/privacy',
  '/contact',
];
const offerPaths = {
  ru: [
    'obuchenie-ai',
    'services/ai-dlya-biznesa',
    'services/avtomatizatsiya-ai',
    'services/ai-google-sheets-excel',
  ],
  ua: [
    'navchannia-ai',
    'services/ai-dlya-biznesu',
    'services/avtomatyzatsiya-ai',
    'services/ai-google-sheets-excel',
  ],
  ro: [
    'curs-ai',
    'services/ai-pentru-business',
    'services/automatizare-ai',
    'services/ai-google-sheets-excel',
  ],
  en: [
    'ai-training',
    'services/ai-for-business',
    'services/ai-automation',
    'services/ai-google-sheets-excel',
  ],
};
const routes = locales.flatMap((locale) => [
  ...corePaths.map((path) => `/${locale}${path}`),
  ...offerPaths[locale].map((path) => `/${locale}/${path}`),
]);

async function fetchChecked(path, init) {
  const response = await fetch(new URL(path, baseUrl), {
    redirect: 'manual',
    signal: AbortSignal.timeout(15_000),
    ...init,
  });

  if (!response.ok) {
    throw new Error(`${path} returned HTTP ${response.status}`);
  }

  return response;
}

async function main() {
  const healthResponse = await fetchChecked('/api/health', { cache: 'no-store' });
  const health = await healthResponse.json();
  if (health.status !== 'ok' || typeof health.revision !== 'string') {
    throw new Error('/api/health returned an invalid payload');
  }

  const rootResponse = await fetch(new URL('/', baseUrl), {
    redirect: 'manual',
    signal: AbortSignal.timeout(15_000),
  });
  const rootLocation = rootResponse.headers.get('location') || '';
  const rootRedirectPath = rootLocation ? new URL(rootLocation, baseUrl).pathname : '';
  if (![307, 308].includes(rootResponse.status) || !/^\/(ru|ua|ro|en)$/.test(rootRedirectPath)) {
    throw new Error(`/ returned ${rootResponse.status} with unexpected location ${rootLocation}`);
  }

  for (const route of routes) {
    const response = await fetchChecked(route);
    const body = await response.text();
    if (body.includes('analyst-online.vercel.app')) {
      throw new Error(`${route} still contains an analyst-online.vercel.app URL`);
    }
    const locale = route.split('/')[1];
    if (route === `/${locale}/cases` && !body.includes(`href="/${locale}${firstCase}"`)) {
      throw new Error(`${route} is missing the published MultiCalendar case card`);
    }
    if (
      route === `/${locale}${firstCase}` &&
      (!/<h1\b[^>]*>MultiCalendar Bot<\/h1>/.test(body) ||
        !body.includes(`href="/${locale}/contact?purpose=question"`))
    ) {
      throw new Error(`${route} is missing the case or its contact link`);
    }
    const htmlLanguage = locale === 'ua' ? 'uk' : locale;
    if (!new RegExp(`<html[^>]*lang="${htmlLanguage}"`).test(body)) {
      throw new Error(`${route} has an incorrect HTML language`);
    }
    const headings = body.match(/<h1\b/g) || [];
    if (headings.length !== 1) throw new Error(`${route} must have exactly one H1`);
    const canonical = body.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1];
    if (canonical !== `https://analyst-online.com${route}`) {
      throw new Error(`${route} has an unexpected canonical URL ${canonical}`);
    }
    const languageSelect = body.match(
      /<select\b[^>]*name="language"[^>]*>([\s\S]*?)<\/select>/,
    )?.[1];
    if (!languageSelect) throw new Error(`${route} does not show the language dropdown`);
    const options = [...languageSelect.matchAll(/<option\b([^>]*)>([\s\S]*?)<\/option>/g)];
    if (options.length !== locales.length) {
      throw new Error(`${route} does not offer all four languages`);
    }
    let selectedPath;
    const offeredLocales = new Set();
    for (const [, attributes, label] of options) {
      const destination = attributes.match(/\bvalue="([^"]+)"/)?.[1];
      if (!routes.includes(destination)) {
        throw new Error(`${route} has an invalid language destination ${destination}`);
      }
      const optionLocale = destination.split('/')[1];
      if (label.trim() !== optionLocale.toUpperCase()) {
        throw new Error(`${route} has an incorrect language label ${label}`);
      }
      offeredLocales.add(optionLocale);
      if (/\bselected(?:=|\s|$)/.test(attributes)) selectedPath = destination;
    }
    if (offeredLocales.size !== locales.length || selectedPath !== route) {
      throw new Error(`${route} has an incorrect language selection`);
    }
  }
  await fetchChecked('/studio');

  const robots = await (await fetchChecked('/robots.txt')).text();
  const sitemap = await (await fetchChecked('/sitemap.xml')).text();

  for (const [name, body] of [
    ['robots.txt', robots],
    ['sitemap.xml', sitemap],
  ]) {
    if (!body.includes('https://analyst-online.com')) {
      throw new Error(`${name} does not contain the production origin`);
    }
    if (body.includes('analyst-online.vercel.app')) {
      throw new Error(`${name} contains the legacy Vercel origin`);
    }
  }

  for (const route of routes) {
    if (!sitemap.includes(`<loc>https://analyst-online.com${route}</loc>`)) {
      throw new Error(`${route} is missing from sitemap.xml`);
    }
  }

  console.log(
    `Production smoke test passed for ${expectedOrigin}: ${routes.length} localized pages (${health.revision}).`,
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
