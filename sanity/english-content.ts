import { homeCopy } from '../content/home.copy';
import { servicesCopy } from '../content/services.copy';
import { contactCopy } from '../content/contact.copy';
import { casesCopy } from '../content/cases.copy';
import { privacyCopy } from '../content/privacy.copy';
import { omniDashCopy } from '../content/omnidash.copy';
import { offerPages } from '../content/offer-pages.copy';

export type SeedDocument = { _id: string; _type: string; locale: 'en'; [key: string]: unknown };

// Sanity object arrays need stable keys; page JSON is stored as a string.
function withArrayKeys(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item, index) =>
      item && typeof item === 'object' && !Array.isArray(item)
        ? { ...(withArrayKeys(item) as Record<string, unknown>), _key: `item-${index}` }
        : withArrayKeys(item),
    );
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, withArrayKeys(item)]),
    );
  }
  return value;
}

function page(
  path: string,
  pageType: string,
  title: string,
  description: string,
  copy?: unknown,
): SeedDocument {
  return {
    _id: `page.en.${path.replaceAll('/', '.') || 'home'}`,
    _type: 'page',
    locale: 'en',
    slug: { _type: 'slug', current: path.split('/').at(-1) || 'home' },
    routePath: path,
    pageType,
    status: 'published',
    title,
    description,
    seoTitle: `${title} — Analyst Online`,
    seoDescription: description,
    ...(copy ? { content: { data: JSON.stringify(copy, null, 2) } } : {}),
  };
}

export function englishContentDocuments(): SeedDocument[] {
  const home = homeCopy.en;
  const services = servicesCopy.en;
  const contact = contactCopy.en;
  const cases = casesCopy.en;
  const privacy = privacyCopy.en;
  const omni = omniDashCopy.en;
  const documents: SeedDocument[] = [
    { ...page('', 'home', home.heroTitle, home.heroSubtitle, home), seoTitle: home.metaTitle },
    page('services', 'services', services.pageTitle, services.pageSubtitle, services),
    page('contact', 'contact', contact.pageTitle, contact.pageSubtitle),
    page('cases', 'cases', cases.pageTitle, cases.pageSubtitle, cases),
    page('privacy', 'privacy', privacy.pageTitle, privacy.pageSubtitle, privacy),
    page(
      'blog',
      'blog',
      'Blog',
      'Practical articles on AI, analytics, automation, reports and dashboards for business.',
    ),
    page(
      'omnidash',
      'omnidash',
      'OmniDash',
      'E-commerce reporting with advertising, sales and expenses in one dashboard.',
    ),
    ...Object.values(offerPages.en).map((offer) => ({
      ...page(offer.path, 'offer', offer.title, offer.description, offer),
      seoTitle: offer.metaTitle,
    })),
    {
      _id: 'contactInfo.en',
      _type: 'contactInfo',
      locale: 'en',
      ...(withArrayKeys(contact) as Record<string, unknown>),
    },
    ...services.services.map((service, index) => ({
      _id: `service.en.${service.id}`,
      _type: 'service',
      locale: 'en' as const,
      ...service,
      slug: { _type: 'slug', current: service.id },
      order: index,
      featured: service.highlighted ?? false,
    })),
  ];
  const blocks = [
    {
      blockType: 'hero',
      content: {
        badge: omni.heroBadge,
        title: omni.heroTitle,
        subtitle: omni.heroSubtitle,
        ctaPrimary: omni.heroCtaPrimary,
        ctaSecondary: omni.heroCtaSecondary,
        stats: omni.heroStats,
      },
    },
    {
      blockType: 'painPoints',
      content: { title: omni.painTitle, subtitle: omni.painSubtitle, pains: omni.pains },
    },
    {
      blockType: 'features',
      content: {
        title: omni.featuresTitle,
        subtitle: omni.featuresSubtitle,
        features: omni.features,
        advancedTitle: omni.featuresAdvancedTitle,
        advanced: omni.featuresAdvanced,
      },
    },
    {
      blockType: 'howItWorks',
      content: { title: omni.howTitle, subtitle: omni.howSubtitle, steps: omni.steps },
    },
    {
      blockType: 'pricing',
      content: {
        title: omni.pricingTitle,
        subtitle: omni.pricingSubtitle,
        note: omni.pricingNote,
        plans: omni.plans,
      },
    },
    {
      blockType: 'ctaBottom',
      content: {
        title: omni.ctaTitle,
        subtitle: omni.ctaSubtitle,
        ctaPrimary: omni.ctaPrimary,
        ctaSecondary: omni.ctaSecondary,
      },
    },
  ];
  documents.push(
    ...blocks.map((block, index) => ({
      _id: `omnidashBlock.en.${block.blockType}`,
      _type: 'omnidashBlock',
      locale: 'en' as const,
      ...(withArrayKeys(block) as Record<string, unknown>),
      order: index,
    })),
  );
  documents.push(
    ...omni.faqs.map((faq, index) => ({
      _id: `faq.en.omnidash.${index}`,
      _type: 'faq',
      locale: 'en' as const,
      question: faq.q,
      answer: faq.a,
      category: 'omnidash',
      order: index,
    })),
  );
  return documents;
}
