import { Language } from '../context/LanguageContext';
import { TranslationSchema } from './types';
import { pt, en } from './locales/pt-en';
import { es, fr, de } from './locales/es-fr-de';
import { it, nl, ru } from './locales/it-nl-ru';
import { ja, zh, ko, ar } from './locales/asia-me';

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  pt,
  en,
  es,
  fr,
  de,
  it,
  nl,
  ja,
  zh,
  ko,
  ru,
  ar,
};
