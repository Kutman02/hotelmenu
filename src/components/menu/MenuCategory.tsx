import { memo, useMemo } from 'react';
import { MenuCard } from './MenuCard';
import type { MenuCategory as MenuCategoryType, MenuItem, Language } from '../../types/menu';

export interface MenuCategoryProps {
  category: MenuCategoryType;
  language: Language;
  currency: string;
  onItemClick?: (item: MenuItem) => void;
}

const getRussianPluralForm = (
  value: number,
  forms: readonly [one: string, few: string, many: string]
) => {
  const normalizedValue = Math.abs(value) % 100;
  const lastDigit = normalizedValue % 10;

  if (normalizedValue >= 11 && normalizedValue <= 14) return forms[2];
  if (lastDigit === 1) return forms[0];
  if (lastDigit >= 2 && lastDigit <= 4) return forms[1];
  return forms[2];
};

const getCountLabel = (count: number, language: Language, group?: MenuCategoryType['group']) => {
  const isBeverageCategory = group === 'beverages';

  if (language === 'ru') {
    const word = isBeverageCategory
      ? getRussianPluralForm(count, ['напиток', 'напитка', 'напитков'])
      : getRussianPluralForm(count, ['позиция', 'позиции', 'позиций']);
    return `${count} ${word}`;
  }

  if (language === 'en') {
    if (isBeverageCategory) return `${count} ${count === 1 ? 'drink' : 'drinks'}`;
    return `${count} ${count === 1 ? 'item' : 'items'}`;
  }

  if (language === 'de') {
    if (isBeverageCategory) return `${count} ${count === 1 ? 'Getränk' : 'Getränke'}`;
    return `${count} ${count === 1 ? 'Gericht' : 'Gerichte'}`;
  }

  if (language === 'ky') {
    return isBeverageCategory ? `${count} суусундук` : `${count} тамак`;
  }

  return isBeverageCategory ? `${count} içecek` : `${count} ürün`;
};

const getEmptyLabel = (language: Language, group?: MenuCategoryType['group']) => {
  const isBeverageCategory = group === 'beverages';

  if (language === 'ru') {
    return isBeverageCategory
      ? 'В этой категории пока нет доступных напитков'
      : 'В этой категории пока нет доступных позиций';
  }

  if (language === 'en') {
    return isBeverageCategory
      ? 'No drinks available in this category'
      : 'No items available in this category';
  }

  if (language === 'de') {
    return isBeverageCategory
      ? 'Derzeit keine Getränke in dieser Kategorie'
      : 'Derzeit keine Gerichte in dieser Kategorie';
  }

  if (language === 'ky') {
    return isBeverageCategory
      ? 'Бул категорияда азырынча суусундук жок'
      : 'Бул категорияда азырынча тамак жок';
  }

  return isBeverageCategory
    ? 'Bu kategoride şu an içecek yok'
    : 'Bu kategoride şu an ürün yok';
};

export const MenuCategory = memo(function MenuCategory({
  category,
  language,
  currency,
  onItemClick,
}: MenuCategoryProps) {
  const availableItems = useMemo(() => category.items.filter((item) => item.available), [category.items]);

  return (
    <section
      id={`cat-${category.id}`}
      className="mb-6 scroll-mt-24 sm:scroll-mt-28 sm:mb-8"
      style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 420px' }}
    >
      {/* Category Header */}
      <div className="mb-2.5 flex items-center gap-2.5 px-0.5">
        {category.icon && (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100/90 text-lg ring-1 ring-emerald-200/80">
            {category.icon}
          </span>
        )}
        <h2 className="min-w-0 truncate text-lg font-semibold tracking-tight text-emerald-950 sm:text-xl">
          {category.displayName[language] || category.displayName.en}
        </h2>
        <p className="ml-auto shrink-0 text-xs font-medium text-emerald-700/85">
          {getCountLabel(availableItems.length, language, category.group)}
        </p>
      </div>

      {/* Compact list for faster scanning */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {availableItems.map((item) => (
          <MenuCard
            key={item.id}
            item={item}
            language={language}
            currency={currency}
            onClick={onItemClick}
          />
        ))}
      </div>

      {availableItems.length === 0 && (
        <div className="rounded-2xl border border-emerald-100 bg-linear-to-br from-white to-emerald-50/60 py-10 text-center shadow-sm">
          <p className="text-lg text-emerald-800/80">{getEmptyLabel(language, category.group)}</p>
        </div>
      )}
    </section>
  );
});

MenuCategory.displayName = 'MenuCategory';
