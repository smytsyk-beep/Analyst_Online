import type { PortableTextBlock } from '@portabletext/types';
import type { Locale } from '@/lib/i18n';
import type { SanityImageValue } from '@/sanity/image';

export type CaseSummary = {
  title: string;
  slug: { current: string };
  locale: Locale;
  summary: string;
  client: string;
  industry?: string;
  statusLabel?: string;
  publishedAt: string;
  coverImage?: SanityImageValue;
  metrics?: { _key: string; value: string; label: string; description?: string }[];
};

export type CaseStudy = CaseSummary & {
  challenge: string;
  solution: string;
  features?: string[];
  results?: PortableTextBlock[];
  audience?: string;
  tags?: string[];
  seoTitle?: string;
  seoDescription?: string;
};

export const multiCalendarSlug = 'telegram-multicalendar';

type StoryCopy = Pick<
  CaseStudy,
  | 'summary'
  | 'industry'
  | 'client'
  | 'statusLabel'
  | 'challenge'
  | 'solution'
  | 'features'
  | 'audience'
  | 'seoTitle'
  | 'seoDescription'
> & {
  metricLabels: [string, string, string];
  result: string;
};

const stories: Record<Locale, StoryCopy> = {
  ua: {
    industry: 'Автоматизація розкладу',
    client: 'Власний проєкт Analyst Online',
    statusLabel: 'Робочий MVP',
    summary:
      'Telegram-бот збирає зустрічі з кількох Google-календарів в одному чаті, надсилає розклад на день і повідомляє, коли з’являється нова зустріч.',
    challenge:
      'Робочі зустрічі кількох проєктів були розподілені між різними Google-акаунтами. Щоб спланувати день або помітити щойно додану зустріч, доводилося відкривати календарі по черзі.',
    solution:
      'MultiCalendar Bot отримує події через Google Calendar API, упорядковує їх за часом і надсилає єдиний розклад у Telegram. Біля кожної зустрічі видно час, назву й календар-джерело. Якщо в події є посилання на відеозустріч, до неї можна приєднатися з чату.',
    features: [
      'Щоденна розсилка розкладу та перегляд планів на сьогодні або завтра за запитом.',
      'Сповіщення про нову зустріч на сьогодні та оновлений список подій.',
      'Часовий пояс розкладу та статус актуальності підключених календарів.',
    ],
    metricLabels: ['підключених календарів', 'чат у Telegram', 'днів особистого тестування'],
    result:
      'Станом на 20 грудня 2026 року автор користувався ботом у своїй роботі протягом 20 днів. Під час тестування всі сім календарів були актуальними. Розклад на завтра й повідомлення про нову зустріч надходили в той самий чат, тож для щоденного планування достатньо було відкрити Telegram.',
    audience:
      'Бот корисний консультантам, керівникам і фахівцям, які ведуть кілька проєктів у різних Google-акаунтах. Такий підхід можна адаптувати й для сервісних команд, що ведуть записи клієнтів у Google Calendar.',
    seoTitle: 'Telegram MultiCalendar — автоматизація Google Calendar | Analyst Online',
    seoDescription:
      'Кейс автоматизації: Telegram-бот об’єднує Google-календарі, надсилає щоденний розклад та повідомляє про нові зустрічі.',
  },
  ru: {
    industry: 'Автоматизация расписания',
    client: 'Собственный проект Analyst Online',
    statusLabel: 'Рабочий MVP',
    summary:
      'Telegram-бот собирает встречи из нескольких Google-календарей в одном чате, присылает расписание на день и сообщает, когда появляется новая встреча.',
    challenge:
      'Встречи по нескольким проектам хранились в разных Google-аккаунтах. Чтобы спланировать день или заметить только что добавленную встречу, приходилось открывать календари по очереди.',
    solution:
      'MultiCalendar Bot получает события через Google Calendar API, сортирует их по времени и отправляет единое расписание в Telegram. У каждой встречи видны время, название и исходный календарь. Если в событии есть ссылка на видеозвонок, к нему можно подключиться прямо из чата.',
    features: [
      'Ежедневная рассылка расписания и просмотр планов на сегодня или завтра по запросу.',
      'Уведомление о новой встрече на сегодня и обновлённый список событий.',
      'Часовой пояс расписания и статус обновления подключённых календарей.',
    ],
    metricLabels: ['подключённых календарей', 'чат в Telegram', 'дней личного тестирования'],
    result:
      'К 20 декабря 2026 года автор пользовался ботом в своей работе 20 дней. Во время тестирования все семь календарей были актуальны. Расписание на завтра и уведомление о новой встрече приходили в тот же чат, так что для ежедневного планирования было достаточно открыть Telegram.',
    audience:
      'Бот полезен консультантам, руководителям и специалистам, которые ведут несколько проектов в разных Google-аккаунтах. Такой подход можно адаптировать и для сервисных команд, которые ведут запись клиентов в Google Calendar.',
    seoTitle: 'Telegram MultiCalendar — автоматизация Google Calendar | Analyst Online',
    seoDescription:
      'Как MultiCalendar Bot объединяет семь Google-календарей в Telegram, отправляет ежедневное расписание и сообщает о новых встречах.',
  },
  ro: {
    industry: 'Automatizarea agendei',
    client: 'Proiect propriu Analyst Online',
    statusLabel: 'MVP funcțional',
    summary:
      'Botul adună întâlnirile din mai multe calendare Google într-o singură conversație pe Telegram, trimite agenda zilnică și anunță întâlnirile nou adăugate.',
    challenge:
      'Întâlnirile pentru mai multe proiecte erau împărțite între conturi Google diferite. Pentru a planifica ziua sau a observa o întâlnire adăugată recent, autorul trebuia să deschidă fiecare calendar pe rând.',
    solution:
      'MultiCalendar Bot preia evenimentele prin Google Calendar API, le ordonează cronologic și trimite o agendă comună pe Telegram. Fiecare întâlnire include ora, titlul și calendarul de origine. Dacă evenimentul conține un link pentru apelul video, acesta poate fi accesat direct din conversație.',
    features: [
      'Agenda zilei trimisă automat și programul de azi sau de mâine disponibil la cerere.',
      'Notificare când se adaugă o întâlnire pentru ziua curentă, urmată de agenda actualizată.',
      'Afișarea fusului orar și a stării de actualizare a calendarelor conectate.',
    ],
    metricLabels: ['calendare conectate', 'conversație pe Telegram', 'zile de testare în lucru'],
    result:
      'La 20 decembrie 2026, autorul folosise botul timp de 20 de zile în activitatea sa. În timpul testării, toate cele șapte calendare erau la zi. Atât agenda pentru mâine, cât și notificarea despre o întâlnire nouă au ajuns în aceeași conversație, astfel că autorul își putea planifica ziua direct din Telegram.',
    audience:
      'Soluția este utilă consultanților, managerilor și specialiștilor care lucrează la mai multe proiecte din conturi Google diferite. Poate fi adaptată și pentru echipe care gestionează programările clienților în Google Calendar.',
    seoTitle: 'Telegram MultiCalendar — automatizarea agendei Google Calendar | Analyst Online',
    seoDescription:
      'Cum reunește MultiCalendar Bot șapte calendare Google pe Telegram, trimite agenda zilnică și anunță întâlnirile noi.',
  },
  en: {
    industry: 'Schedule automation',
    client: 'An Analyst Online project',
    statusLabel: 'Working MVP',
    summary:
      'A Telegram bot brings meetings from several Google calendars into one chat. It sends the daily agenda and flags new meetings as they are added.',
    challenge:
      'Meetings for different projects lived in separate Google accounts. Planning the day or spotting a newly added meeting meant opening each calendar in turn.',
    solution:
      'MultiCalendar Bot reads events through the Google Calendar API, sorts them by time and sends a single agenda to Telegram. Each entry shows the time, title and source calendar. When an event includes a video call link, the user can join directly from the chat.',
    features: [
      'An automatic daily agenda, with today’s or tomorrow’s schedule available on request.',
      'A notification when a meeting is added for the current day, followed by the updated agenda.',
      'The agenda’s time zone and the sync status of the connected calendars.',
    ],
    metricLabels: ['connected calendars', 'Telegram chat', 'days of personal testing'],
    result:
      'By 20 December 2026, the project owner had used the bot for 20 days at work. All seven calendars were up to date during testing. Tomorrow’s agenda and a notification about a newly added meeting arrived in the same chat, so the owner could plan the day from Telegram.',
    audience:
      'Consultants, managers and specialists who work across projects in separate Google accounts can use this approach. Service teams that keep customer appointments in Google Calendar could adapt it to their own schedules.',
    seoTitle: 'Telegram MultiCalendar — Google Calendar automation | Analyst Online',
    seoDescription:
      'How MultiCalendar Bot brings seven Google calendars into one Telegram chat, sends a daily agenda and alerts the user to new meetings.',
  },
};

export function multiCalendarCase(locale: Locale): CaseStudy {
  const { metricLabels, result, ...story } = stories[locale];
  return {
    ...story,
    locale,
    slug: { current: multiCalendarSlug },
    title: 'MultiCalendar Bot',
    publishedAt: '2026-12-20T00:00:00Z',
    tags: ['Google Calendar API', 'Telegram Bot API'],
    metrics: ['7', '1', '20'].map((value, i) => ({
      _key: ['calendars', 'chat', 'days'][i],
      value,
      label: metricLabels[i],
    })),
    results: [
      {
        _key: 'observations',
        _type: 'block',
        style: 'normal',
        markDefs: [],
        children: [{ _type: 'span', _key: 'text', text: result, marks: [] }],
      },
    ],
  };
}
