import type { OmniDashCopy } from '../omnidash.copy';

export const englishOmniDashCopy: OmniDashCopy = {
  heroBadge: 'E-commerce analytics',
  heroTitle: 'You can see revenue. Can you see profit?',
  heroSubtitle:
    'OmniDash brings advertising, sales and expenses into one dashboard, so you can see what works and where your budget is going.',
  heroCtaPrimary: 'Discuss on Telegram',
  heroCtaSecondary: 'View the demo',
  heroStats: [
    { value: '1–2 weeks', label: 'typical setup' },
    { value: '€49/month', label: 'subscription' },
    { value: '€99', label: 'setup' },
  ],
  painTitle: 'Does this sound familiar?',
  painSubtitle: 'Common reporting challenges for small e-commerce businesses.',
  pains: [
    {
      title: 'Ad spend is clear. Its return is not.',
      text: 'Money goes to Meta and Google, but it is hard to tell which campaigns are paying off.',
    },
    {
      title: 'Different platforms show different numbers',
      text: 'Your advertising accounts, CRM and store each show part of the picture.',
    },
    {
      title: 'Revenue does not tell you the profit',
      text: 'Product costs, shipping, fees and returns can change the result considerably.',
    },
    {
      title: 'Reporting takes hours of manual work',
      text: 'Your team copies numbers into spreadsheets every week instead of acting on them.',
    },
    {
      title: 'Problems become visible too late',
      text: 'A campaign may have been losing money for days before it appears in your report.',
    },
    {
      title: 'There is no shared view of the business',
      text: 'Sales, advertising, expenses and profit are spread across separate systems.',
    },
  ],
  featuresTitle: 'What is included in OmniDash',
  featuresSubtitle: 'A configured reporting system for your business.',
  features: [
    {
      title: 'One business dashboard',
      text: 'A Looker Studio dashboard with key indicators for sales, advertising and profitability.',
    },
    {
      title: 'Advertising integrations',
      text: 'Connect agreed advertising sources, such as Meta Ads and Google Ads.',
    },
    {
      title: 'Store and sales platform integration',
      text: 'Shopify, WooCommerce, eMAG or another agreed source within your project scope.',
    },
    {
      title: 'A net profit model',
      text: 'Account for product costs, shipping, fees, returns and taxes as well as revenue.',
    },
    {
      title: 'Campaign-level detail',
      text: 'Review campaigns, ads or product groups to understand where performance differs.',
    },
    {
      title: 'Visible data freshness',
      text: 'See when data was last updated so you can judge how current the report is.',
    },
  ],
  featuresAdvancedTitle: 'Available on request',
  featuresAdvanced: [
    'Cohort analysis and repeat purchases',
    'Funnel and abandoned cart analysis',
    'Alerts for agreed problem areas',
    'BigQuery / data warehouse setup',
    'Customisation for your business model',
  ],
  howTitle: 'How it works',
  howSubtitle: 'Four steps from the first conversation to your dashboard.',
  steps: [
    {
      number: '01',
      title: 'Brief audit',
      text: 'We review your business model, sales channels and advertising sources, then agree the most useful indicators.',
    },
    {
      number: '02',
      title: 'Connect sources',
      text: 'We connect agreed accounts and sales data, then set up collection and calculation rules.',
    },
    {
      number: '03',
      title: 'Build OmniDash',
      text: 'We configure the dashboard, key metrics, profitability model and reporting views.',
    },
    {
      number: '04',
      title: 'Launch and hand over',
      text: 'You receive access, an explanation of the figures and a practical guide to using the dashboard.',
    },
  ],
  pricingTitle: 'Pricing',
  pricingSubtitle: 'Clear prices with the scope agreed before work starts.',
  pricingNote: 'All prices are in EUR. Setup is charged once at the start.',
  plans: [
    {
      label: 'Setup',
      price: '€99',
      period: 'one-time',
      note: 'Charged once at the start',
      items: [
        'Connect advertising sources',
        'Integrate the sales platform',
        'Build the Looker Studio dashboard',
        'Configure the net profit model',
        'Handover and explanation',
      ],
      cta: 'Get started',
      highlighted: false,
    },
    {
      label: 'Subscription',
      price: '€49',
      period: 'per month',
      note: 'Keep the reporting system working',
      items: [
        'Maintain integrations',
        'Update the dashboard when sources change',
        'Answer questions about the data',
        'Minor improvements on request',
      ],
      cta: 'Discuss a subscription',
      highlighted: true,
    },
    {
      label: 'Campaign review',
      price: '€150',
      period: 'per month',
      note: 'Four reviews per month, one each week',
      items: [
        'Weekly advertising campaign review',
        'Recommendations for optimisation',
        'Channel-level ROAS / ROI analysis',
        'Identify underperforming campaigns',
      ],
      cta: 'Find out more',
      highlighted: false,
    },
  ],
  faqTitle: 'Frequently asked questions',
  faqs: [
    {
      q: 'What access do you need?',
      a: 'We agree the required access in advance and request the minimum permissions needed, using read-only access where possible.',
    },
    {
      q: 'Is this suitable for a small store?',
      a: 'Yes. We can agree a manageable reporting scope for a small e-commerce business.',
    },
    {
      q: 'Do I receive just a dashboard?',
      a: 'The work includes agreed source connections, calculation rules, a dashboard and a handover.',
    },
    {
      q: 'How does this differ from Shopify or Meta Ads analytics?',
      a: 'Each platform covers its own part of the business. OmniDash combines advertising, sales and costs into a shared view.',
    },
    {
      q: 'How long does setup take?',
      a: 'Typically a few days to one or two weeks, depending on the number of sources and the quality of the available data.',
    },
    {
      q: 'Can we start without a CRM or complete expense records?',
      a: 'Yes. We can start with a simpler model and improve its accuracy as more data becomes available.',
    },
    {
      q: 'What do you need to get started?',
      a: 'A short brief, access to the agreed systems and information about product costs, shipping and fees.',
    },
    {
      q: 'Who owns the data and dashboard?',
      a: 'Your business data remains yours. We agree dashboard access and ownership as part of the project scope.',
    },
  ],
  ctaTitle: 'Get a clearer view of your e-commerce business',
  ctaSubtitle:
    'Bring advertising, sales and expenses together to understand the result behind the revenue.',
  ctaPrimary: 'Discuss on Telegram',
  ctaSecondary: 'Send an email',
};
