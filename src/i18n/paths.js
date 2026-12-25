// English pages are at `/`, Arabic pages at `/ar`, so search engines can find both.
export const languageOf = (pathname) => (/^\/ar(\/|$)/.test(pathname) ? 'ar' : 'en')

// The same page without its language: /ar/products becomes /products.
export const pageOf = (pathname) => pathname.replace(/^\/ar(?=\/|$)/, '').replace(/\/+$/, '') || '/'

// Adds the language to a link: '/products' becomes '/ar/products' in Arabic.
export const localPath = (to, lang) => (lang === 'ar' ? `/ar${to.replace(/^\/(?=$|[#?])/, '')}` : to)
