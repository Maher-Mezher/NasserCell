# Nasser Cell website

Showcase site for the Nasser Cell phone shop in Naameh, in English and Arabic. Built with React and Vite.

## Run it
- `npm run dev` starts the site on your computer
- `npm run build` creates the final files in `dist/`
- `npm run lint` checks the code

## Change the content
| To change | Edit |
|---|---|
| Phone numbers, social links | `src/data/shop.js` |
| Products and categories | `src/data/products.js` |
| Google reviews | `src/data/reviews.js` |
| Texts, services and privacy policy | `src/i18n/en.js` and `src/i18n/ar.js` |
| Colors and sizes | `src/styles/variables.css` |
| Logo symbol | `src/components/ui/SignalMark.jsx` and `public/favicon.svg` |

## Replace the pictures
Put your photos in `public/images/products/`, then change the file name in `src/data/products.js`. Portrait photos (4:5, such as 960 × 1200) fit best.

## Put it online
Every change sent to GitHub is built and put online by Cloudflare Pages (build command `npm run build`, output folder `dist`).

## Search engines
The build saves each page as a ready HTML file, in English and in Arabic (`/ar`), and writes `sitemap.xml` and `robots.txt` (`scripts/prerender.js`).
- Titles and descriptions for Google: `meta` in `src/i18n/en.js` and `src/i18n/ar.js`
- If the site gets its own domain: change `SITE` in `src/data/seo.js`
- A new page needs a route in `src/App.jsx`, a line in `pages` in `src/data/seo.js`, and its texts in `meta`

## Animations
| Animation | File |
|---|---|
| Curved category panels (stacked on phones and tablets) | `src/components/ui/CategoryAccordion.jsx` |
| Curved edges of the rose section | `src/sections/Channel.css` |
| Opening screen (first visit, refresh, pressing the logo) | `src/components/layout/Loader.jsx` |
| Map that flies to the shop | `src/components/ui/ShopMap.jsx` |
| Footer uncovered by the page | `src/components/layout/Footer.css` |
| Words that fill in while scrolling | `src/sections/About.css` |
| Color wipe and stacked logo between pages | `src/components/layout/PageWipe.jsx` |
| Smooth scrolling (Lenis) | `src/hooks/useSmoothScroll.js` |
| Pause and glide after pressing a link | `src/data/motion.js` |
| Looping review cards | `src/components/ui/ReviewSlider.jsx` |

They are switched off for visitors who ask their device for reduced motion.
