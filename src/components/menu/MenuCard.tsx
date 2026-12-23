import { memo } from 'react';
import type { MenuItem, Language } from '../../types/menu';
import { formatPortion, formatPrice, getItemName } from '../../utils/menuFormat';
import fallbackDishImage from '../../assets/zag.png';

const FALLBACK_MENU_IMAGE = fallbackDishImage;

export interface MenuCardProps {
  item: MenuItem;
  language: Language;
  currency: string;
  onClick?: (item: MenuItem) => void;
  isPopular?: boolean;
}

export const MenuCard = memo(function MenuCard({
  item,
  language,
  currency,
  onClick,
  isPopular = false,
}: MenuCardProps) {
  const name = getItemName(item, language);
  const description = item.description[language] || item.description.en || '';
  const imageSrc = item.thumbnail?.trim() || item.image?.trim() || FALLBACK_MENU_IMAGE;
  const labels = {
    popular: { en: 'Popular', ru: 'Популярное', tr: 'Popüler', de: 'Beliebt', ky: 'Популярдуу' },
    notAvailable: { en: 'Not Available', ru: 'Недоступно', tr: 'Mevcut Değil', de: 'Nicht verfügbar', ky: 'Жеткиликсиз' },
    complimentary: { en: 'Free', ru: 'Бесплатно', tr: 'Ücretsiz', de: 'Gratis', ky: 'Акысыз' },
  } as const;

  return (
    <button
      type="button"
      onClick={() => onClick?.(item)}
      className={`group relative flex w-full cursor-pointer items-stretch gap-2.5 text-left rounded-2xl border border-emerald-200/70 bg-linear-to-br from-white via-emerald-50/70 to-emerald-100/60 p-1.5 shadow-[0_6px_16px_rgba(6,78,59,0.10)] transition-all duration-220 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-[0_12px_24px_rgba(6,78,59,0.16)] active:scale-[0.995] ${
        isPopular ? 'ring-2 ring-emerald-200/90 border-emerald-300' : ''
      }`}
    >
      {/* Badge for Popular */}
      {isPopular && (
        <div className="absolute top-1.5 right-1.5 z-10 rounded-full border border-emerald-700/60 bg-emerald-900 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-50">
          ⭐ {labels.popular[language]}
        </div>
      )}

      {/* Image Container */}
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-emerald-100/70 ring-1 ring-emerald-300/70 sm:h-[72px] sm:w-[72px]">
        <img
          src={imageSrc}
          alt=""
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src = FALLBACK_MENU_IMAGE;
          }}
        />

        {/* Availability Badge */}
        {!item.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-emerald-950/45">
            <span className="px-2 text-center text-xs font-bold text-white">
              {labels.notAvailable[language]}
            </span>
          </div>
        )}

      </div>

      {/* Content */}
      <div className="flex min-w-0 grow flex-col justify-center pr-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="line-clamp-2 text-[14px] leading-tight font-semibold text-emerald-950 sm:text-[15px]">
            {name}
          </h3>
          <span className="shrink-0 text-[14px] font-bold whitespace-nowrap text-emerald-800 tabular-nums sm:text-[15px]">
            {item.isComplimentary
              ? labels.complimentary[language]
              : formatPrice(item.price, currency, language)}
          </span>
        </div>

        <p className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-slate-600">{description}</p>

        <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-500">
          {item.portion && <span>{formatPortion(item.portion, language)}</span>}
          {(item.vegan || item.vegetarian) && <span aria-hidden>{item.vegan ? '🌿' : '🌱'}</span>}
          {!!item.spicy && <span aria-hidden>{'🌶️'.repeat(item.spicy)}</span>}
        </p>
      </div>
    </button>
  );
});

MenuCard.displayName = 'MenuCard';
