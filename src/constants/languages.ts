import type { Language } from '../types/menu';

export const DEFAULT_LANGUAGE: Language = 'en';

export const LANGUAGE_META: Record<Language, { flag: string; label: string }> = {
  en: { flag: '🇬🇧', label: 'English' },
  ru: { flag: '🇷🇺', label: 'Русский' },
  tr: { flag: '🇹🇷', label: 'Türkçe' },
  de: { flag: '🇩🇪', label: 'Deutsch' },
  ky: { flag: '🇰🇬', label: 'Кыргызча' },
};

export const LANGUAGES = Object.keys(LANGUAGE_META) as Language[];
