import { useEffect, useMemo, useState } from 'react'
import ar from './ar.js'
import en from './en.js'
import { LanguageContext } from './useLanguage.js'

const dictionaries = { en, ar }
const STORAGE_KEY = 'nassercell-language'

function initialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved in dictionaries) return saved
  } catch {
    // Storage can be blocked. Fall back to the browser language.
  }
  return navigator.language?.startsWith('ar') ? 'ar' : 'en'
}

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLanguage)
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

  const value = useMemo(
    () => ({ lang, dir, t: dictionaries[lang], toggle: () => setLang((l) => (l === 'en' ? 'ar' : 'en')) }),
    [lang, dir],
  )
  return <LanguageContext value={value}>{children}</LanguageContext>
}
