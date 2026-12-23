/**
 * Menu system types for Restaurant Menu Application
 */

/**
 * Supported languages
 */
export type Language = 'en' | 'ru' | 'tr' | 'de' | 'ky';

/**
 * Allergen information
 */
export interface Allergen {
  id: string;
  name: string;
  displayName?: FieldTranslations;
  icon?: string;
}

/**
 * Translation for a specific field
 */
export interface FieldTranslations {
  en?: string;
  ru?: string;
  tr?: string;
  de?: string;
  ky?: string;
}

/**
 * Menu item with translated names and descriptions
 */
export interface MenuItem {
  id: string;
  name: string; // Original name, used when a translation is missing
  displayName?: FieldTranslations; // Translated names
  description: FieldTranslations; // Translated descriptions
  price: number;
  image: string;
  thumbnail?: string; // Small image for list cards, falls back to `image`
  available: boolean;
  isComplimentary?: boolean; // Included for all guests
  includedItems?: FieldTranslations[]; // Nested list for set menus
  includedItemIds?: string[]; // Linked items shown inside modal
  vegetarian?: boolean;
  vegan?: boolean;
  spicy?: number; // 0-5 scale
  portion?: string; // e.g., "300g", "2 pieces"
  allergens?: string[]; // allergen IDs
  calories?: number;
}

/**
 * Menu category with translated names
 */
export interface MenuCategory {
  id: string;
  name: string; // Original name
  displayName: FieldTranslations; // Translated display names
  icon?: string;
  isComplimentary?: boolean; // Included meal category
  group?: 'served_to_table' | 'your_selections' | 'beverages';
  hidden?: boolean;
  items: MenuItem[];
}

/**
 * Restaurant configuration
 */
export interface RestaurantConfig {
  id: string;
  name: string; // Original name
  displayName: FieldTranslations; // Translated display names
  description?: FieldTranslations;
  image?: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  cuisineTypes: string[];
  categories: MenuCategory[];
  allergens: Allergen[];
  settings: {
    currency: string;
    defaultLanguage: Language;
  };
}

/**
 * Application data structure
 */
export interface MenuData {
  version: string;
  supportedLanguages: Language[];
  restaurants: RestaurantConfig[];
}

/**
 * Context for current selections
 */
export interface MenuContextType {
  restaurant: RestaurantConfig | null;
  selectedCategory: MenuCategory | null;
  selectedItem: MenuItem | null;
  currentLanguage: Language;
  loading: boolean;
  error: string | null;
}
