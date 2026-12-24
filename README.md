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
Run `npm run build`, then upload the `dist` folder to Cloudflare Pages. If the address is not `nassercell.pages.dev`, change it in `index.html` first, so shared links show their picture.

This site has more than one page address, so the host must send every address to `index.html` (a "single-page app" rewrite).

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
