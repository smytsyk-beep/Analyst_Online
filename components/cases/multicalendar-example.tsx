import { Bell, CalendarDays, CheckCheck, Send } from 'lucide-react';
import type { Locale } from '@/lib/i18n';

const captions = {
  ua: {
    tomorrow: 'На завтра',
    planning: 'Планування тижня',
    review: 'Огляд проєкту',
    update: 'Додано зустріч на сьогодні',
    synced: 'актуальні календарі',
    example: 'Приклад розкладу з вигаданими подіями',
  },
  ru: {
    tomorrow: 'На завтра',
    planning: 'Планирование недели',
    review: 'Обзор проекта',
    update: 'Добавлена встреча на сегодня',
    synced: 'актуальные календари',
    example: 'Пример расписания с вымышленными событиями',
  },
  ro: {
    tomorrow: 'Pentru mâine',
    planning: 'Planificarea săptămânii',
    review: 'Analiza proiectului',
    update: 'Întâlnire nouă pentru azi',
    synced: 'calendare la zi',
    example: 'Exemplu de agendă cu evenimente fictive',
  },
  en: {
    tomorrow: 'Tomorrow',
    planning: 'Weekly planning',
    review: 'Project review',
    update: 'New meeting added for today',
    synced: 'calendars up to date',
    example: 'Example agenda with fictional events',
  },
};

export function MultiCalendarExample({ locale }: { locale: Locale }) {
  const t = captions[locale];
  return (
    <figure className="relative isolate overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-accent/15 p-4 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-30 [background-image:radial-gradient(hsl(var(--primary)/.45)_1px,transparent_1px)] [background-size:14px_14px]"
      />
      <div className="mx-auto max-w-sm">
        <div className="flex items-center gap-2.5 text-sm font-semibold">
          <span className="grid size-8 place-items-center rounded-lg border border-primary/20 bg-card text-primary">
            <CalendarDays size={17} aria-hidden="true" />
          </span>
          Google Calendar
          <span className="ml-auto inline-flex items-center gap-1 rounded-md bg-card px-2 py-1 font-mono text-xs text-foreground">
            <CheckCheck size={14} className="text-primary" aria-hidden="true" />
            7/7 <span className="sr-only">{t.synced}</span>
          </span>
        </div>
        <div className="ml-4 h-4 border-l-2 border-dashed border-primary/45" aria-hidden="true" />
        <div className="rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5">
          <div className="flex items-center gap-2 border-b border-border pb-3 text-sm font-bold">
            <Send size={16} className="text-primary" aria-hidden="true" />
            Telegram
          </div>
          <p className="mb-2 mt-3 text-xs font-semibold text-muted-foreground">{t.tomorrow}</p>
          <ul className="space-y-2 text-sm">
            <li className="flex gap-3">
              <span className="font-mono text-primary">09:30</span>
              {t.planning}
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-primary">14:00</span>
              {t.review}
            </li>
          </ul>
          <p className="mt-4 flex items-center gap-2 border-t border-border pt-3 text-xs font-medium">
            <Bell size={14} className="shrink-0 text-primary" aria-hidden="true" />
            {t.update}
          </p>
        </div>
        <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
          {t.example}
        </figcaption>
      </div>
    </figure>
  );
}
