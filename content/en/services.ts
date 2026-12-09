import type { ServicesCopy } from '../services.copy';

export const englishServicesCopy: ServicesCopy = {
  heroBadge: 'Practical support for your team',
  pageTitle: 'AI, automation and analytics for business',
  pageSubtitle:
    'Our team helps you put AI to work, automate reporting and handle recurring analytics tasks without a full-time hire.',
  heroPrimaryCta: 'Explore AI training',
  heroSecondaryCta: 'Browse services',
  primarySectionTitle: 'Find the right AI service',
  primarySectionSubtitle:
    'Live training, practical implementation, workflow automation and help with Google Sheets / Excel.',
  supportSectionTitle: 'Implementation and ongoing support',
  supportSectionSubtitle:
    'Keep your reports, dashboards and business processes working as your needs change.',
  services: [
    {
      id: 'ai-training',
      title: 'AI / ChatGPT training for business',
      description: 'Practical live online training for business owners, employees and teams.',
      bullets: [
        'Individual and group sessions',
        'Topics matched to your tasks and experience',
        'Current tools and live practice',
        'AI usage costs and implementation economics',
      ],
      cta: 'Get a consultation',
      href: '/ai-training',
      highlighted: true,
    },
    {
      id: 'ai-business',
      title: 'AI for businesses and employees',
      description:
        'Introduce AI into documents, communication, analysis, sales, marketing and everyday operations.',
      bullets: [
        'Workflows for specific roles and departments',
        'Internal guidelines and playbooks',
        'Responsible use of AI in business processes',
        'A practical approach beyond one-off prompts',
      ],
      cta: 'Discuss implementation',
      href: '/services/ai-for-business',
    },
    {
      id: 'ai-automation',
      title: 'Business process automation with AI',
      description:
        'Reduce repetitive work with automated reports, notifications, document generation and internal workflows.',
      bullets: [
        'Recurring report automation',
        'Telegram and email notifications',
        'Document and summary generation',
        'Implementation and support costs agreed in advance',
      ],
      cta: 'Request a quote',
      href: '/services/ai-automation',
    },
    {
      id: 'ai-sheets-excel',
      title: 'AI + Google Sheets / Excel',
      description:
        'Organise your spreadsheets, formulas and reports, then add AI where it provides a practical benefit.',
      bullets: [
        'Formulas, data cleaning and report templates',
        'AI assistance for spreadsheets and documents',
        'Preparation for Apps Script automation',
        'Clear management reporting',
      ],
      cta: 'Review your spreadsheets',
      href: '/services/ai-google-sheets-excel',
    },
    {
      id: 'apps-script',
      title: 'Google Sheets / Apps Script automation',
      description:
        'Scripts, data imports, checks and notifications built around your Google spreadsheets.',
      bullets: [
        'Scheduled imports and recurring updates',
        'Email and Telegram notifications',
        'Document and spreadsheet workflows',
        'Support for existing files and scripts',
      ],
      cta: 'Ask a question',
    },
    {
      id: 'dashboards-reports',
      title: 'Dashboards and reports',
      description:
        'Useful reports in Looker Studio, Power BI and Google Sheets for sales, marketing, finance and management.',
      bullets: [
        'KPIs based on your business model',
        'Marketing, sales, finance and operations reports',
        'Data from multiple sources',
        'A clear handover to your team',
      ],
      cta: 'Request a quote',
    },
    {
      id: 'analyst-outstaff',
      title: 'Part-time analyst support',
      description:
        'Project-based or recurring analytics support matched to your workload and budget.',
      bullets: [
        'Regular reporting and analysis',
        'Support for managers and teams',
        'Dashboard and process improvements',
        'A flexible scope based on your needs',
      ],
      cta: 'Discuss your needs',
    },
    {
      id: 'omnidash',
      title: 'OmniDash — e-commerce dashboards',
      description:
        'A specialised dashboard offering bringing advertising, sales, costs and profit into one view.',
      bullets: [
        'Looker Studio with Google Sheets / BigQuery',
        'Advertising, sales and expenses in one place',
        'A net profit model',
        'An option for e-commerce reporting projects',
      ],
      cta: 'Explore OmniDash',
      href: '/omnidash',
    },
  ],
  ctaTitle: 'Not sure where to start?',
  ctaSubtitle:
    'Describe your task. We will suggest a practical first step: a consultation, audit, training or automation estimate.',
  ctaPrimary: 'Get a free consultation',
};
