'use client';

import { useEffect } from 'react';
import { languageTag, type Locale } from '@/lib/i18n';

// The root layout persists across client navigation between language routes.
export default function DocumentLanguage({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = languageTag(locale);
  }, [locale]);

  return null;
}
