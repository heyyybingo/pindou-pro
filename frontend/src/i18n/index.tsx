import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import { zh, type TranslationKey } from './zh'
import { en } from './en'

type Lang = 'zh' | 'en'

const translations: Record<Lang, Record<TranslationKey, string>> = { zh, en }

function getInitialLang(): Lang {
  const stored = localStorage.getItem('beadcraft-lang')
  if (stored === 'zh' || stored === 'en') return stored
  const browserLang = navigator.language
  return browserLang.startsWith('zh') ? 'zh' : 'en'
}

export type { Lang }

interface I18nContextValue {
  lang: Lang
  t: (key: TranslationKey) => string
  toggleLang: () => void
  setLang: (lang: Lang) => void
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'zh',
  t: (key) => key,
  toggleLang: () => {},
  setLang: () => {},
})

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(getInitialLang)

  useEffect(() => {
    localStorage.setItem('beadcraft-lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const t = (key: TranslationKey): string => translations[lang][key] ?? key

  const toggleLang = () => setLang((prev) => (prev === 'zh' ? 'en' : 'zh'))

  return (
    <I18nContext.Provider value={{ lang, t, toggleLang, setLang }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  return useContext(I18nContext)
}
