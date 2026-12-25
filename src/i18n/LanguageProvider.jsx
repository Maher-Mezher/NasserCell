import { useEffect, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import ar from './ar.js'
import en from './en.js'
import { languageOf, localPath } from './paths.js'
import { STORAGE_KEY } from './preferredLanguage.js'
import { LanguageContext } from './useLanguage.js'

const dictionaries = { en, ar }

// The address decides the language.
export default function LanguageProvider({ children }) {
  const lang = languageOf(useLocation().pathname)
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // The choice just won't be remembered.
    }
  }, [lang, dir])

  const value = useMemo(() => ({ lang, dir, t: dictionaries[lang], path: (to) => localPath(to, lang) }), [lang, dir])
  return <LanguageContext value={value}>{children}</LanguageContext>
}
