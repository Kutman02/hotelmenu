import type { Language } from '../../types/menu';

export const cuisineSectionTitle: Record<Language, string> = {
  en: 'Cuisine',
  ru: 'Кухня',
  tr: 'Mutfak',
  de: 'Küche',
  ky: 'Ашкана',
};

export const languageSectionTitle: Record<Language, string> = {
  en: 'Language',
  ru: 'Язык',
  tr: 'Dil',
  de: 'Sprache',
  ky: 'Тил',
};

export const drawerTitle: Record<Language, string> = {
  en: 'Menu',
  ru: 'Меню',
  tr: 'Menü',
  de: 'Speisekarte',
  ky: 'Меню',
};

export const swipeToCloseHint: Record<Language, string> = {
  en: 'Swipe left to close',
  ru: 'Смахните влево, чтобы закрыть',
  tr: 'Kapatmak için sola kaydırın',
  de: 'Zum Schließen nach links wischen',
  ky: 'Жабуу үчүн солго сүрүңүз',
};

export const DRAWER_CLOSE_THRESHOLD = 90;
export const DRAWER_MAX_TRANSLATE = 260;
export const DRAWER_DRAG_RESISTANCE = 0.95;
