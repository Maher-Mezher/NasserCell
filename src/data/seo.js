import { shop } from './shop.js'
import { googleReviewsLink } from './reviews.js'
import ar from '../i18n/ar.js'
import en from '../i18n/en.js'
import { localPath } from '../i18n/paths.js'

// The site's address. If it gets its own domain, change it here only.
export const SITE = 'https://nassercell.pages.dev'

// The pages search engines should list. Their titles and descriptions
// are under `meta` in src/i18n/en.js and src/i18n/ar.js.
export const pages = { home: '/', products: '/products', privacy: '/privacy' }

const texts = { en, ar }
export const fullAddress = (page, lang) => SITE + localPath(pages[page], lang)

// Tells Google what the shop is, where it is and how to reach it.
const shopDetails = (lang) => ({
  '@context': 'https://schema.org',
  '@type': 'MobilePhoneStore',
  '@id': `${SITE}/#shop`,
  name: 'Nasser Cell',
  alternateName: 'ناصر سيل',
  description: texts[lang].meta.home.description,
  url: fullAddress('home', lang),
  image: `${SITE}/images/share.png`,
  telephone: shop.phones.map((p) => p.tel),
  address: { '@type': 'PostalAddress', addressLocality: lang === 'ar' ? 'الناعمة' : 'Naameh', addressCountry: 'LB' },
  geo: { '@type': 'GeoCoordinates', latitude: shop.location[1], longitude: shop.location[0] },
  hasMap: googleReviewsLink,
  sameAs: shop.social.map((s) => s.url),
})

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// The tags for the <head> of one page.
export function headTags(page, lang) {
  const { title, description } = texts[lang].meta[page]
  const name = (key, value) => `<meta name="${key}" content="${escape(value)}" />`
  const property = (key, value) => `<meta property="${key}" content="${escape(value)}" />`
  const tags = [`<title>${escape(title)}</title>`, name('description', description)]
  if (!(page in pages)) return [...tags, name('robots', 'noindex')].join('\n    ')

  const address = fullAddress(page, lang)
  tags.push(
    `<link rel="canonical" href="${address}" />`,
    ...languageLinks(page).map(([code, href]) => `<link rel="alternate" hreflang="${code}" href="${href}" />`),
    // Shown when someone shares the link.
    property('og:type', 'website'),
    property('og:site_name', 'Nasser Cell'),
    property('og:url', address),
    property('og:locale', lang === 'ar' ? 'ar_LB' : 'en_US'),
    property('og:title', title),
    property('og:description', description),
    property('og:image', `${SITE}/images/share.png`),
    property('og:image:width', '1200'),
    property('og:image:height', '630'),
    name('twitter:card', 'summary_large_image'),
  )
  if (page === 'home') tags.push(`<script type="application/ld+json">${JSON.stringify(shopDetails(lang)).replace(/</g, '\\u003c')}</script>`)
  return tags.join('\n    ')
}

// The same page in each language. `x-default` is for everyone else.
const languageLinks = (page) => [['en', fullAddress(page, 'en')], ['ar', fullAddress(page, 'ar')], ['x-default', fullAddress(page, 'en')]]

export function sitemap() {
  const urls = Object.keys(pages).flatMap((page) => ['en', 'ar'].map((lang) => [
    '  <url>',
    `    <loc>${fullAddress(page, lang)}</loc>`,
    ...languageLinks(page).map(([code, href]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${href}" />`),
    '  </url>',
  ].join('\n')))
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
}

export const robots = () => `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`
