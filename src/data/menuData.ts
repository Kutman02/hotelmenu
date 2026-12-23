import supportedLanguages from './supportedLanguages.json';
import restaurantInfo from './restaurants/main/info.json';
import restaurantAllergens from './restaurants/main/allergens.json';
import restaurantCategories from './restaurants/main/categories.json';
import type {
  Allergen,
  Language,
  MenuCategory,
  MenuData,
  RestaurantConfig,
} from '../types/menu';

type RestaurantInfoWithoutCollections = Omit<RestaurantConfig, 'allergens' | 'categories'>;

const assembledMenuData: MenuData = {
  version: '1.0.0',
  supportedLanguages: supportedLanguages as Language[],
  restaurants: [
    {
      ...(restaurantInfo as RestaurantInfoWithoutCollections),
      allergens: restaurantAllergens as Allergen[],
      categories: restaurantCategories as MenuCategory[],
    },
  ],
};

export default assembledMenuData;
