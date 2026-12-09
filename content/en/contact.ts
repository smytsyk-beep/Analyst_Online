import type { ContactCopy } from '../contact.copy';
import { CONTACT_LINKS } from '../site.copy';

export const englishContactCopy: ContactCopy = {
  pageTitle: 'Contact',
  pageSubtitle: 'Tell us what you need. Our team will review your task and suggest the next step.',
  channelsTitle: 'Get in touch',
  channels: [
    {
      id: 'telegram',
      label: 'Telegram',
      value: '@omnidash_ai',
      href: CONTACT_LINKS.telegram,
      description: 'A convenient way to discuss your task with our team.',
    },
    {
      id: 'email',
      label: 'Email',
      value: 's.mytsyk@gmail.com',
      href: CONTACT_LINKS.email,
      description: 'For enquiries, project details and documents.',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'Pavlo Mytsyk',
      href: CONTACT_LINKS.linkedin,
      description: 'Professional background and business connections.',
    },
  ],
  formTitle: 'Or leave us a message',
  formSubtitle:
    'Choose the purpose of your enquiry and describe your task. We will reply within 24 hours.',
  formPurposeLabel: 'How can we help?',
  formPurposeOptions: {
    price: 'Request a quote',
    question: 'Ask a question',
    consultation: 'Get a free consultation',
  },
  formNameLabel: 'Name',
  formNamePlaceholder: 'What should we call you?',
  formEmailLabel: 'Email',
  formEmailPlaceholder: 'you@example.com',
  formMessengerLabel: 'Phone / messenger',
  formMessengerPlaceholder: 'Phone number, Telegram or WhatsApp',
  formContactHint: 'Please provide an email address or a phone / messenger contact.',
  formMessageLabel: 'Message',
  formMessagePlaceholder: 'Describe your task or question...',
  formSubmit: 'Send message',
  formSending: 'Sending...',
  formSuccessTitle: 'Thank you!',
  formSuccessMessage: 'Your message has been sent. Our team will reply within 24 hours.',
  formAgain: 'Send another message',
  formErrorTitle: 'Unable to send your message',
  formErrorMessage: 'Please try again or contact us directly on Telegram.',
};
