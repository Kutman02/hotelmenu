import { LANGUAGE_META, LANGUAGES } from '../../../constants/languages';
import type { Language } from '../../../types/menu';

interface LanguageSelectionPromptProps {
  onSelectLanguage: (language: Language) => void;
}

export function LanguageSelectionPrompt({ onSelectLanguage }: LanguageSelectionPromptProps) {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
        <h1 className="mb-2 text-2xl font-bold text-slate-900">Choose language</h1>
        <p className="mb-5 text-sm text-slate-600">Выберите язык · Dil seçin · Sprache wählen · Тилди тандаңыз</p>

        <div className="space-y-2">
          {LANGUAGES.map((language) => (
            <button
              key={language}
              type="button"
              onClick={() => onSelectLanguage(language)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-base font-semibold text-slate-800 transition hover:bg-slate-100"
            >
              {LANGUAGE_META[language].flag} {LANGUAGE_META[language].label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
