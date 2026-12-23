import { useEffect, useState } from 'react';
import { DEFAULT_LANGUAGE, LANGUAGES } from '../../../constants/languages';
import type { Language } from '../../../types/menu';

const STORAGE_KEY = 'preferredLanguage';

const isLanguage = (value: string | null): value is Language =>
  value !== null && LANGUAGES.includes(value as Language);

const readSavedLanguage = (): Language | null => {
  if (typeof window === 'undefined') return null;
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return isLanguage(saved) ? saved : null;
};

export function usePreferredLanguage(defaultLanguage: Language = DEFAULT_LANGUAGE) {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(
    () => readSavedLanguage() ?? defaultLanguage
  );
  const [hasSelectedLanguage, setHasSelectedLanguage] = useState(
    () => readSavedLanguage() !== null
  );

  useEffect(() => {
    document.documentElement.lang = currentLanguage;
    if (hasSelectedLanguage) window.localStorage.setItem(STORAGE_KEY, currentLanguage);
  }, [currentLanguage, hasSelectedLanguage]);

  const selectLanguage = (language: Language) => {
    setCurrentLanguage(language);
    setHasSelectedLanguage(true);
  };

  return {
    currentLanguage,
    setCurrentLanguage,
    hasSelectedLanguage,
    selectLanguage,
  };
}
