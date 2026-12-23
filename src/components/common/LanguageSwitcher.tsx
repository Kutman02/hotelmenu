import { LANGUAGE_META, LANGUAGES } from '../../constants/languages';
import type { Language } from '../../types/menu';

export interface LanguageSwitcherProps {
  currentLanguage: Language;
  onLanguageChange: (language: Language) => void;
  className?: string;
}

export function LanguageSwitcher({
  currentLanguage,
  onLanguageChange,
  className = '',
}: LanguageSwitcherProps) {
  return (
    <div className={`flex gap-2 ${className}`}>
      {LANGUAGES.map((lang) => (
        <button
          key={lang}
          onClick={() => onLanguageChange(lang)}
          className={`px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
            currentLanguage === lang
              ? 'bg-purple-600 text-white shadow-md'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
          title={LANGUAGE_META[lang].label}
        >
          {LANGUAGE_META[lang].flag} {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
