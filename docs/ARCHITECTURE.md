# Architecture

HotelMenu is a single-page React app without a backend. The menu lives in JSON files that are bundled at build time. Changing the menu means changing those files and deploying again.

## Data flow

```
src/data/restaurants/main/*.json
        │  assembled in src/data/menuData.ts
        ▼
src/services/dataService.ts      typed access to the menu
        │  loaded on demand by useRestaurant
        ▼
src/pages/HomePage.tsx           guest menu
src/pages/AdminPage.tsx          admin panel (separate chunk)
```

`App.tsx` picks the page by path: anything under `/admin` opens the admin panel, everything else opens the menu.

## Folders

| Path | Contents |
| --- | --- |
| `src/pages/home` | Guest menu: sections, details sheet, hooks for navigation and gestures |
| `src/pages/admin` | Admin panel: sections, editors, save and export actions |
| `src/components` | Shared parts: header, drawer, dish card, category section |
| `src/hooks` | Menu loading and the low-end device mode |
| `src/services` | `dataService` and its selectors |
| `src/data` | Menu JSON files |
| `src/constants/languages.ts` | List of languages with flags and labels |
| `src/utils/menuFormat.ts` | Names, prices and portions in the guest's language |
| `src/types/menu.ts` | Types for the menu data |
| `public/images/menu` | Dish photos (800×800) and `thumbs` (224×224), both WebP |

## Menu data

Files in `src/data/restaurants/main`:

- `info.json`: restaurant name, description, contacts, currency
- `categories.json`: categories with their dishes
- `allergens.json`: allergens that dishes refer to by `id`

A dish looks like this (translations shortened):

```json
{
  "id": "hummus",
  "name": "Hummus",
  "displayName": { "en": "Hummus", "ru": "Хумус" },
  "description": { "en": "Chickpea and tahini cream…", "ru": "Паста из нута и тахини…" },
  "price": 8,
  "image": "/images/menu/hummus.webp",
  "thumbnail": "/images/menu/thumbs/hummus.webp",
  "available": true,
  "vegetarian": true,
  "vegan": true,
  "spicy": 0,
  "portion": "200 g",
  "allergens": ["sesame"],
  "calories": 350
}
```

- A missing translation falls back to English; a missing name falls back to `name`.
- `available: false` hides the dish from guests.
- A category's `group` decides where it appears: `your_selections` under Food, `beverages` under Drinks, `served_to_table` in a separate block at the top.
- Prices are formatted with `Intl.NumberFormat` using `settings.currency` from `info.json`.

`src/data/menu.json` is a full snapshot written by the admin panel. The app does not read it.

## Saving from the admin panel

In development, a small Vite plugin in `vite.config.ts` accepts `POST /__admin/menu-data` and writes the JSON files. The plugin does not run in production builds, so on the live site the admin panel opens in read-only mode. It has no login, and anyone who knows the address can view it.

## Low-end device mode

`usePerformanceMode` checks CPU cores, memory, connection type, data saver and the reduced-motion setting. On weak devices it adds the `perf-mode-lite` class to `<html>`, and `src/index.css` turns off blur, shadows and animations.

## Adding a language

1. Add the code to `Language` and `FieldTranslations` in `src/types/menu.ts`.
2. Add its flag and label to `src/constants/languages.ts`.
3. Run `npm run build`. TypeScript reports most of the interface texts that need a translation.
4. Update the places TypeScript does not report:
   - item counts and empty states in `src/components/menu/MenuCategory.tsx`
   - portion units in `src/utils/menuFormat.ts`
   - the calorie unit in `ItemDetailsModal.tsx`
   - the prompt in `LanguageSelectionPrompt.tsx`
   - fallbacks in `useRelatedItemsForSelected.ts` and `src/pages/admin/utils.ts`
5. Add the code to `src/data/supportedLanguages.json`. The new fields then appear in the admin panel.
6. Translate the category names, dishes, allergens and restaurant description.

## Known limitations

- `npm run lint` reports one error in `useItemImageCrop.ts` (`react-hooks/set-state-in-effect`). It does not affect the build.
- `settings.defaultLanguage` is editable in the admin panel but the guest menu does not use it: new guests always choose a language on the first screen.
- There are no automated tests.
