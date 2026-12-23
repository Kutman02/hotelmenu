import type { Allergen, Language, MenuItem } from '../types/menu';

export const getItemName = (item: MenuItem, language: Language) =>
  item.displayName?.[language] || item.displayName?.en || item.name;

export const getAllergenName = (allergen: Allergen, language: Language) =>
  allergen.displayName?.[language] || allergen.displayName?.en || allergen.name;

export const formatPrice = (price: number, currency: string, language: Language) =>
  new Intl.NumberFormat(language, {
    style: 'currency',
    currency,
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
  }).format(price);

const PORTION_UNITS: Record<string, Partial<Record<Language, string>>> = {
  g: { ru: 'г', ky: 'г' },
  ml: { ru: 'мл', ky: 'мл' },
  cm: { ru: 'см', ky: 'см' },
  pcs: { ru: 'шт.', tr: 'adet', de: 'Stück', ky: 'даана' },
  'pers.': { ru: 'чел.', tr: 'kişilik', de: 'Pers.', ky: 'киши' },
  scoops: { ru: 'шарика', tr: 'top', de: 'Kugeln', ky: 'шарик' },
};

/** Translates the unit of a portion such as "300 g"; unknown units stay as written. */
export const formatPortion = (portion: string, language: Language) =>
  portion.replace(/^([\d.,]+)\s*(\S+)$/, (_, amount: string, unit: string) =>
    `${amount} ${PORTION_UNITS[unit]?.[language] ?? unit}`
  );
