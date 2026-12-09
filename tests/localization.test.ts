import assert from 'node:assert/strict';
import test from 'node:test';
import { NextRequest } from 'next/server';
import proxy from '../proxy';
import { getI18nPolicy, languageTag, LOCALES, replaceLocalePrefix } from '../lib/i18n';
import { getOfferPage } from '../content/offer-pages.copy';
import { homeCopy } from '../content/home.copy';
import { servicesCopy } from '../content/services.copy';
import { contactCopy } from '../content/contact.copy';
import { privacyCopy } from '../content/privacy.copy';
import { omniDashCopy } from '../content/omnidash.copy';
import { englishContentDocuments } from '../sanity/english-content';

test('English training links round-trip through every translated route', () => {
  const routes = {
    ru: '/ru/obuchenie-ai',
    ua: '/ua/navchannia-ai',
    ro: '/ro/curs-ai',
    en: '/en/ai-training',
  };
  for (const path of Object.values(routes)) {
    for (const locale of LOCALES) assert.equal(replaceLocalePrefix(path, locale), routes[locale]);
  }
});

test('service links use translated slugs rather than changing only the locale prefix', () => {
  assert.equal(
    replaceLocalePrefix('/ru/services/ai-dlya-biznesa', 'en'),
    '/en/services/ai-for-business',
  );
  assert.equal(
    replaceLocalePrefix('/en/services/ai-automation', 'ro'),
    '/ro/services/automatizare-ai',
  );
  assert.equal(
    replaceLocalePrefix('/ua/services/avtomatyzatsiya-ai', 'en'),
    '/en/services/ai-automation',
  );
  assert.equal(replaceLocalePrefix('/en/contact', 'ru'), '/ru/contact');
});

test('English offer pages and navigation destinations exist', () => {
  for (const path of [
    'ai-training',
    'services/ai-for-business',
    'services/ai-automation',
    'services/ai-google-sheets-excel',
  ]) {
    const page = getOfferPage('en', path);
    assert.ok(page, path);
    assert.equal(page.path, path);
    assert.ok(page.included.length > 0);
  }
  for (const copy of [
    homeCopy.en,
    servicesCopy.en,
    contactCopy.en,
    privacyCopy.en,
    omniDashCopy.en,
  ]) {
    const text = JSON.stringify(copy);
    assert.doesNotMatch(text, /[А-Яа-яЁёІіЇїЄє]|TODO/);
    assert.ok(text.length > 100);
  }
});

test('English is selectable without changing existing country defaults', () => {
  assert.ok(getI18nPolicy('MD').allowedLocales.includes('en'));
  assert.ok(getI18nPolicy('RO').allowedLocales.includes('en'));
  assert.equal(getI18nPolicy('RO').defaultLocale, 'ro');
  assert.equal(getI18nPolicy('MD').defaultLocale, 'ru');
  assert.deepEqual(getI18nPolicy('UA').allowedLocales, ['ua']);
  assert.equal(languageTag('ua'), 'uk');
  assert.equal(languageTag('en'), 'en');
});

test('country redirect translates the English offer slug and preserves the query', () => {
  const response = proxy(
    new NextRequest('https://analyst-online.com/en/ai-training?source=test', {
      headers: { 'cf-ipcountry': 'UA' },
    }),
  );
  assert.equal(response.status, 307);
  assert.equal(
    response.headers.get('location'),
    'https://analyst-online.com/ua/navchannia-ai?source=test',
  );
});

test('HTML locale is derived from the route instead of a supplied locale header', () => {
  const response = proxy(
    new NextRequest('https://analyst-online.com/en/contact', {
      headers: { 'x-analyst-locale': 'ru', 'cf-ipcountry': 'MD' },
    }),
  );
  assert.equal(response.headers.get('x-middleware-request-x-analyst-locale'), 'en');
});

test('CMS import contains only English content with stable unique document IDs', () => {
  const documents = englishContentDocuments();
  assert.equal(documents.length, 34);
  assert.equal(new Set(documents.map((doc) => doc._id)).size, documents.length);
  for (const doc of documents) assert.equal(doc.locale, 'en');
  const pages = documents.filter((doc) => doc._type === 'page');
  assert.equal(pages.length, 11);
  assert.ok(pages.some((doc) => doc.routePath === 'ai-training'));
  assert.equal(documents.filter((doc) => doc._type === 'service').length, 8);
  assert.equal(documents.filter((doc) => doc._type === 'contactInfo').length, 1);
  assert.doesNotMatch(JSON.stringify(documents), /[А-Яа-яЁёІіЇїЄє]|TODO/);
});
