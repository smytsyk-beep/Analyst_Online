import { tagProjection } from './tagProjection';
// sanity/queries.ts
import { groq } from 'next-sanity';

// ============================================================================
// Page queries
// ============================================================================

export const homePageQuery = groq`
  *[_type == "page" && slug.current == "home" && locale == $locale && coalesce(status, "published") == "published"][0] {
    _id,
    title,
    description,
    seoTitle,
    seoDescription,
    socialImage {
      asset->{
        _id,
        url
      },
      alt
    },
    content,
    heroImage {
      asset->{
        _id,
        url
      },
      alt
    },
    media[] {
      key,
      title,
      image {
        asset->{
          _id,
          url
        },
        alt
      }
    },
    sections,
    cta,
    faq,
    body,
    locale
  }
`;

export const pageByPathQuery = groq`
  *[_type == "page" && routePath == $path && locale == $locale && coalesce(status, "published") == "published"][0] {
    _id,
    title,
    description,
    seoTitle,
    seoDescription,
    socialImage {
      asset->{
        _id,
        url
      },
      alt
    },
    routePath,
    pageType,
    content,
    heroImage {
      asset->{
        _id,
        url
      },
      alt
    },
    media[] {
      key,
      title,
      image {
        asset->{
          _id,
          url
        },
        alt
      }
    },
    sections,
    cta,
    faq,
    locale
  }
`;

export const privacyPageQuery = groq`
  *[_type == "page" && slug.current == "privacy" && locale == $locale && coalesce(status, "published") == "published"][0] {
    _id,
    title,
    description,
    seoTitle,
    seoDescription,
    socialImage {
      asset->{
        _id,
        url
      },
      alt
    },
    content,
    body,
    locale
  }
`;

export const contactPageQuery = groq`
  *[_type == "page" && slug.current == "contact" && locale == $locale && coalesce(status, "published") == "published"][0] {
    _id,
    title,
    description,
    seoTitle,
    seoDescription,
    socialImage {
      asset->{
        _id,
        url
      },
      alt
    },
    body,
    locale
  }
`;

export const contactInfoQuery = groq`
  *[_type == "contactInfo" && locale == $locale][0] {
    _id,
    locale,
    pageTitle,
    pageSubtitle,
    channelsTitle,
    channels[] {
      id,
      label,
      value,
      href,
      description
    },
    formTitle,
    formSubtitle,
    formPurposeLabel,
    formPurposeOptions,
    formNameLabel,
    formNamePlaceholder,
    formEmailLabel,
    formEmailPlaceholder,
    formMessengerLabel,
    formMessengerPlaceholder,
    formContactHint,
    formMessageLabel,
    formMessagePlaceholder,
    formSubmit,
    formSending,
    formSuccessTitle,
    formSuccessMessage,
    formAgain,
    formErrorTitle,
    formErrorMessage
  }
`;

export const casesPageQuery = groq`
  *[_type == "page" && slug.current == "cases" && locale == $locale && coalesce(status, "published") == "published"][0] {
    _id,
    title,
    description,
    seoTitle,
    seoDescription,
    socialImage {
      asset->{
        _id,
        url
      },
      alt
    },
    content,
    body,
    locale
  }
`;

// ============================================================================
// Services queries
// ============================================================================

export const servicesQuery = groq`
  *[_type == "service" && locale == $locale] | order(order asc) {
    _id,
    slug,
    locale,
    title,
    description,
    icon,
    bullets,
    cta,
    href,
    highlighted,
    featured,
    order
  }
`;

export const serviceBySlugQuery = groq`
  *[_type == "service" && slug.current == $slug && locale == $locale][0] {
    _id,
    slug,
    locale,
    title,
    description,
    icon,
    bullets,
    cta,
    href,
    highlighted,
    featured,
    order
  }
`;

// ============================================================================
// OmniDash queries
// ============================================================================

export const omnidashBlocksQuery = groq`
  *[_type == "omnidashBlock" && locale == $locale] | order(order asc) {
    _id,
    locale,
    blockType,
    content,
    order
  }
`;

// ============================================================================
// FAQ queries
// ============================================================================

export const faqQuery = groq`
  *[_type == "faq" && locale == $locale && category == $category] | order(order asc) {
    _id,
    locale,
    question,
    answer,
    category,
    order
  }
`;

export const allFaqQuery = groq`
  *[_type == "faq" && locale == $locale] | order(category asc, order asc) {
    _id,
    locale,
    question,
    answer,
    category,
    order
  }
`;

// ============================================================================
// Case Studies queries
// ============================================================================

// All public case views use the same publication cutoff.
const publishedCase = groq`_type == "caseStudy" && defined(slug.current) && dateTime(publishedAt) <= dateTime(now())`;
const caseSummaryFields = groq`title, slug, locale, client, industry, statusLabel, coverImage, metrics, publishedAt,
  "summary": coalesce(summary, challenge)`;

export const caseStudiesListQuery = groq`
  *[${publishedCase} && locale == $locale] | order(publishedAt desc, slug.current asc) {
    ${caseSummaryFields}
  }
`;

export const featuredCasesQuery = groq`
  *[_type == "caseStudy" && locale == $locale && featured == true] 
  | order(publishedAt desc)[0...3] {
    _id,
    title,
    slug,
    client,
    industry,
    coverImage,
    metrics,
    publishedAt
  }
`;

export const caseStudyQuery = groq`
  *[${publishedCase} && slug.current == $slug && locale == $locale][0] {
    ${caseSummaryFields}, challenge, solution, features, results, audience, ${tagProjection}, seoTitle, seoDescription
  }
`;

// ============================================================================
// Blog queries
// ============================================================================

export const blogListQuery = groq`
  *[_type == "blogPost" && locale == $locale && defined(publishedAt)]
  | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    coverImage {
      asset->{
        _id,
        url
      },
      alt
    },
    publishedAt,
    ${tagProjection}
  }
`;

export const blogPostQuery = groq`
  *[_type == "blogPost" && slug.current == $slug && locale == $locale && defined(publishedAt)][0] {
    _id,
    title,
    slug,
    locale,
    excerpt,
    coverImage {
      asset->{
        _id,
        url
      },
      alt
    },
    body,
    publishedAt,
    ${tagProjection},
    seoTitle,
    seoDescription
  }
`;

// ============================================================================
// Sitemap queries
// ============================================================================

export const allPagesForSitemapQuery = groq`
  *[_type == "page" && defined(slug) && coalesce(status, "published") == "published"] {
    "slug": slug.current,
    routePath,
    locale,
    pageType,
    _updatedAt
  }
`;

export const allServicesForSitemapQuery = groq`
  *[_type == "service" && defined(slug)] {
    "slug": slug.current,
    locale,
    _updatedAt
  }
`;

export const allCasesForSitemapQuery = groq`
  *[${publishedCase} && locale in $locales] {
    "slug": slug.current,
    locale,
    publishedAt,
    _updatedAt
  }
`;

export const allBlogPostsForSitemapQuery = groq`
  *[_type == "blogPost" && defined(slug) && defined(publishedAt)] {
    "slug": slug.current,
    locale,
    publishedAt,
    _updatedAt
  }
`;
