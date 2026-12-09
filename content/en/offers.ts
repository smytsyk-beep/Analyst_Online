import type { OfferPageCopy } from '../offer-pages.copy';

export const englishOfferPages: Record<string, OfferPageCopy> = {
  'ai-training': {
    path: 'ai-training',
    title: 'AI / ChatGPT training for business',
    metaTitle: 'AI training for business — Analyst Online',
    description: 'Practical live online AI and ChatGPT training for employees, managers and teams.',
    badge: 'AI training',
    ctaPrimary: 'Get a free consultation',
    ctaSecondary: 'Request a quote',
    intro:
      'Our team helps you understand where AI can save time, how to use it in daily work and what implementation will cost.',
    includedTitle: 'What is included',
    included: [
      'A review of your tasks and current level of AI experience.',
      'Practical workflows for documents, emails, analysis, sales and marketing.',
      'Individual or group live online sessions.',
      'Materials, prompts and working instructions tailored to your situation.',
    ],
    whyTitle: 'Why train with our team',
    why: [
      'Current information and tools, without outdated recordings.',
      'Live online meetings with room for your questions.',
      'Your choice of topics in individual sessions.',
      'Group sessions matched to experience and learning goals.',
      'An explanation of model usage costs and project economics.',
    ],
    processTitle: 'How training works',
    process: [
      { title: 'Discovery', text: 'We review roles, tasks, experience and expectations.' },
      { title: 'Programme', text: 'We choose topics based on your business needs.' },
      { title: 'Practice', text: 'Live online sessions with exercises, examples and questions.' },
      {
        title: 'Next steps',
        text: 'We document useful workflows, estimate costs and identify opportunities for automation.',
      },
    ],
    faqTitle: 'Frequently asked questions',
    faqs: [
      {
        q: 'Can you train just one employee?',
        a: 'Yes. Individual sessions are useful for specific questions and tasks.',
      },
      {
        q: 'Are the sessions recorded lessons?',
        a: 'No. We meet live online to work with current tools and your real questions.',
      },
    ],
  },
  'services/ai-for-business': {
    path: 'services/ai-for-business',
    title: 'AI for businesses and employees',
    metaTitle: 'AI for businesses and employees — Analyst Online',
    description: 'Practical AI implementation for the daily work of employees and managers.',
    badge: 'AI implementation',
    ctaPrimary: 'Get a free consultation',
    ctaSecondary: 'Ask a question',
    intro:
      'We help your team turn occasional ChatGPT experiments into clear workflows, guidelines and working instructions.',
    includedTitle: 'What we set up',
    included: [
      'AI workflows for management, sales, marketing, finance and operations.',
      'Internal guidelines and prompts for specific roles.',
      'A review of where AI provides value and where it does not.',
      'An estimate of tool and model usage costs before implementation.',
    ],
    whyTitle: 'How this helps',
    why: [
      'Employees get practical workflows they can use consistently.',
      'Your team understands limitations, risks and running costs.',
      'AI becomes part of an agreed business process.',
    ],
    processTitle: 'How we work',
    process: [
      { title: 'Review tasks', text: 'We identify recurring processes and manual work.' },
      { title: 'Choose workflows', text: 'We select useful AI applications for your team.' },
      { title: 'Set up', text: 'We prepare prompts, instructions and templates.' },
      { title: 'Hand over', text: 'We explain how to use the workflows responsibly.' },
    ],
    faqTitle: 'Frequently asked questions',
    faqs: [
      {
        q: 'Can we start with a small project?',
        a: 'Yes. A short audit and one pilot workflow are often enough to assess the approach.',
      },
    ],
  },
  'services/ai-automation': {
    path: 'services/ai-automation',
    title: 'Business process automation with AI',
    metaTitle: 'AI automation for business — Analyst Online',
    description:
      'Automated reports, notifications, documents and internal workflows using AI where it adds value.',
    badge: 'AI automation',
    ctaPrimary: 'Request a quote',
    ctaSecondary: 'Ask a question',
    intro:
      'We reduce repetitive work with solutions whose implementation and ongoing costs you can understand.',
    includedTitle: 'What we can automate',
    included: [
      'Recurring reports and summaries.',
      'Telegram and email notifications.',
      'Documents, emails and meeting summaries.',
      'Data collection from spreadsheets, APIs and agreed sources.',
    ],
    whyTitle: 'How we assess the project',
    why: [
      'We estimate the time spent on manual work and the expected benefit.',
      'We choose tools suited to the scope of your task.',
      'We explain model, API and support costs.',
    ],
    processTitle: 'Project stages',
    process: [
      { title: 'Review', text: 'We describe the existing process and how often it runs.' },
      { title: 'Estimate', text: 'We agree implementation and operating costs.' },
      { title: 'Build', text: 'We configure the automation and test it with relevant data.' },
      { title: 'Launch', text: 'We hand over instructions and agree monitoring.' },
    ],
    faqTitle: 'Frequently asked questions',
    faqs: [
      {
        q: 'Which automation tools do you use?',
        a: 'We choose tools to fit your process and budget. Options may include Apps Script, APIs, n8n or Make where appropriate.',
      },
    ],
  },
  'services/ai-google-sheets-excel': {
    path: 'services/ai-google-sheets-excel',
    title: 'AI + Google Sheets / Excel',
    metaTitle: 'AI, Google Sheets and Excel automation — Analyst Online',
    description:
      'Organise spreadsheets, formulas and reports, with AI added where it provides a practical benefit.',
    badge: 'Spreadsheets + AI',
    ctaPrimary: 'Request a quote',
    ctaSecondary: 'Ask a question',
    intro:
      'We help turn difficult spreadsheets into reliable reports, templates and a foundation for automation.',
    includedTitle: 'What is included',
    included: [
      'An audit of existing spreadsheets and formulas.',
      'Data cleaning, report templates and error checks.',
      'AI assistance with text, classification and analysis.',
      'Preparation for Google Apps Script automation.',
    ],
    whyTitle: 'When this helps',
    why: [
      'Files have become too complex and break during updates.',
      'Your team spends time copying data and checking it manually.',
      'You need a useful management report without a large BI project.',
    ],
    processTitle: 'Project stages',
    process: [
      { title: 'File audit', text: 'We identify issues in the structure and formulas.' },
      {
        title: 'Data structure',
        text: 'We simplify the logic and separate inputs, calculations and outputs.',
      },
      {
        title: 'AI and automation',
        text: 'We add AI or Apps Script where the benefit justifies it.',
      },
      { title: 'Hand over', text: 'We document the working process for your team.' },
    ],
    faqTitle: 'Frequently asked questions',
    faqs: [
      {
        q: 'Can you improve an existing spreadsheet?',
        a: 'Yes. We usually start with your current files and build on the process your team already uses.',
      },
    ],
  },
};
