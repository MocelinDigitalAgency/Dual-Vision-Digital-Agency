import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export type Language =
  | 'pt'
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'it'
  | 'nl'
  | 'ja'
  | 'zh'
  | 'ko'
  | 'ru'
  | 'ar';

export interface LanguageOption {
  code: Language;
  short: string;
  nativeName: string;
  englishName: string;
  htmlLang: string;
  dir?: 'ltr' | 'rtl';
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'pt', short: 'PT', nativeName: 'Português (Brasil)', englishName: 'Portuguese', htmlLang: 'pt-BR' },
  { code: 'en', short: 'EN', nativeName: 'English', englishName: 'English', htmlLang: 'en' },
  { code: 'es', short: 'ES', nativeName: 'Español', englishName: 'Spanish', htmlLang: 'es' },
  { code: 'fr', short: 'FR', nativeName: 'Français', englishName: 'French', htmlLang: 'fr' },
  { code: 'de', short: 'DE', nativeName: 'Deutsch', englishName: 'German', htmlLang: 'de' },
  { code: 'it', short: 'IT', nativeName: 'Italiano', englishName: 'Italian', htmlLang: 'it' },
  { code: 'nl', short: 'NL', nativeName: 'Nederlands', englishName: 'Dutch', htmlLang: 'nl' },
  { code: 'ja', short: 'JA', nativeName: '日本語', englishName: 'Japanese', htmlLang: 'ja' },
  { code: 'zh', short: 'ZH', nativeName: '中文 (简体)', englishName: 'Chinese (Simplified)', htmlLang: 'zh-CN' },
  { code: 'ko', short: 'KO', nativeName: '한국어', englishName: 'Korean', htmlLang: 'ko' },
  { code: 'ru', short: 'RU', nativeName: 'Русский', englishName: 'Russian', htmlLang: 'ru' },
  { code: 'ar', short: 'AR', nativeName: 'العربية', englishName: 'Arabic', htmlLang: 'ar', dir: 'rtl' },
];

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('pt');

  useEffect(() => {
    const active = LANGUAGE_OPTIONS.find((item) => item.code === lang);
    document.documentElement.lang = active?.htmlLang ?? 'pt-BR';
    document.documentElement.dir = active?.dir ?? 'ltr';
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
