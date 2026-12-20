import type { Locale } from '@/lib/i18n';
import { englishCasesCopy } from './en/cases';

export type CasesCopy = {
  pageTitle: string;
  pageSubtitle: string;
  readCase: string;
  back: string;
  contents: string;
  challenge: string;
  solution: string;
  features: string;
  results: string;
  audience: string;
  technologies: string;
  empty: string;
  ctaTitle: string;
  ctaText: string;
  ctaTelegram: string;
  ctaEmail: string;
};

export const casesCopy: Record<Locale, CasesCopy> = {
  en: englishCasesCopy,
  ua: {
    pageTitle: 'Кейси',
    pageSubtitle:
      'Як ми автоматизуємо робочі процеси. У кожному кейсі показуємо початкову задачу, рішення та результат на практиці.',
    readCase: 'Переглянути кейс',
    back: 'Усі кейси',
    contents: 'У цьому кейсі',
    challenge: 'Завдання',
    solution: 'Як це працює',
    features: 'Можливості',
    results: 'Результати',
    audience: 'Для кого це корисно',
    technologies: 'Технології',
    empty: 'Опублікованих кейсів поки немає.',
    ctaTitle: 'Потрібна схожа автоматизація?',
    ctaText: 'Розкажіть, якими сервісами користуєтеся і що доводиться робити вручну.',
    ctaTelegram: 'Обговорити проєкт',
    ctaEmail: 'Написати на пошту',
  },
  ru: {
    pageTitle: 'Кейсы',
    pageSubtitle:
      'Как мы автоматизируем рабочие процессы. В каждом кейсе показываем исходную задачу, решение и результат на практике.',
    readCase: 'Посмотреть кейс',
    back: 'Все кейсы',
    contents: 'В этом кейсе',
    challenge: 'Задача',
    solution: 'Как это работает',
    features: 'Возможности',
    results: 'Результаты',
    audience: 'Кому это полезно',
    technologies: 'Технологии',
    empty: 'Пока нет опубликованных кейсов.',
    ctaTitle: 'Нужна похожая автоматизация?',
    ctaText: 'Расскажите, какими сервисами пользуетесь и что приходится делать вручную.',
    ctaTelegram: 'Обсудить проект',
    ctaEmail: 'Написать на почту',
  },
  ro: {
    pageTitle: 'Studii de caz',
    pageSubtitle:
      'Cum automatizăm activitățile de zi cu zi. Fiecare studiu prezintă problema inițială, soluția și rezultatele observate în practică.',
    readCase: 'Citește studiul de caz',
    back: 'Toate studiile de caz',
    contents: 'În acest studiu',
    challenge: 'Problema',
    solution: 'Cum funcționează',
    features: 'Funcționalități',
    results: 'Rezultate',
    audience: 'Cui îi este util',
    technologies: 'Tehnologii',
    empty: 'Nu există încă studii de caz publicate.',
    ctaTitle: 'Ai nevoie de o automatizare similară?',
    ctaText: 'Spune-ne ce servicii folosești și ce activități faci încă manual.',
    ctaTelegram: 'Discută proiectul',
    ctaEmail: 'Trimite un e-mail',
  },
};
