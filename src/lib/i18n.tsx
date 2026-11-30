import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'pt' | 'en';
const KEY = 'adrl-lang';

type Ctx = { lang: Lang; setLang: (l: Lang) => void };
const LangContext = createContext<Ctx>({ lang: 'pt', setLang: () => {} });

function initial(): Lang {
  try {
    return localStorage.getItem(KEY) === 'en' ? 'en' : 'pt';
  } catch {
    return 'pt';
  }
}

/** Portuguese is the default; a visitor's choice is remembered. */
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial);

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-PT';
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(KEY, l);
    } catch {
      // private browsing: the switch still works for this visit
    }
  }, []);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

/**
 * Interface text is written in both languages where it is used:
 *   const t = useT();  t('Ver notícias', 'See news')
 */
export function useT() {
  const { lang } = useLang();
  return useCallback((pt: string, en: string) => (lang === 'en' ? en : pt), [lang]);
}
