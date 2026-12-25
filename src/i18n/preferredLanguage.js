import { languageOf, localPath } from './paths.js'

export const STORAGE_KEY = 'nassercell-language'

function prefersArabic() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'ar' || saved === 'en') return saved === 'ar'
  } catch {
    // Storage can be blocked. Fall back to the browser language.
  }
  return Boolean(navigator.language?.startsWith('ar'))
}

// Before the site starts: visitors who read Arabic go to the Arabic address.
export function openPreferredLanguage() {
  const { pathname, search, hash } = window.location
  if (languageOf(pathname) === 'en' && prefersArabic()) {
    window.history.replaceState(null, '', localPath(pathname, 'ar') + search + hash)
  }
}
