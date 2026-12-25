import { useEffect } from 'react'
import { fullAddress, pages } from '../data/seo.js'
import { useLanguage } from '../i18n/useLanguage.js'

// Keeps the browser tab, and the address that phones share, right for each page.
export default function usePageInfo(page) {
  const { t, lang } = useLanguage()
  const { title, description } = t.meta[page]
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    if (page in pages) document.querySelector('link[rel="canonical"]')?.setAttribute('href', fullAddress(page, lang))
  }, [page, lang, title, description])
}
