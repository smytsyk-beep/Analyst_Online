// components/site/language-switcher.tsx
'use client';

import { ChevronDown } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { type Locale, languageTag, LOCALE_LABEL, replaceLocalePrefix } from '@/lib/i18n';

type LanguageSwitcherProps = {
  currentLang: Locale;
  availableLocales: readonly Locale[];
};

const languageNames: Record<Locale, string> = {
  ua: 'Українська',
  ru: 'Русский',
  ro: 'Română',
  en: 'English',
};

const selectorLabels: Record<Locale, string> = {
  ua: 'Вибрати мову',
  ru: 'Выбрать язык',
  ro: 'Alege limba',
  en: 'Choose language',
};

export default function LanguageSwitcher({ currentLang, availableLocales }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="relative shrink-0">
      <select
        name="language"
        value={replaceLocalePrefix(pathname, currentLang)}
        onChange={(event) => router.push(event.currentTarget.value)}
        aria-label={selectorLabels[currentLang]}
        title={languageNames[currentLang]}
        disabled={availableLocales.length < 2}
        className="h-9 w-[4.5rem] cursor-pointer appearance-none rounded-md border border-border/70 bg-card/70 pl-2.5 pr-6 text-sm font-medium text-foreground transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-default"
      >
        {availableLocales.map((locale) => (
          <option
            key={locale}
            value={replaceLocalePrefix(pathname, locale)}
            lang={languageTag(locale)}
            aria-label={languageNames[locale]}
            className="bg-card text-foreground"
          >
            {LOCALE_LABEL[locale]}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        size={14}
        className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-foreground/70"
      />
    </div>
  );
}
