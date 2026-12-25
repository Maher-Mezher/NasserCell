import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import LanguageProvider from './i18n/LanguageProvider.jsx'

export { headTags, pages, robots, sitemap } from './data/seo.js'
export { localPath } from './i18n/paths.js'

// One page as plain HTML. Used by scripts/prerender.js, not by the browser.
export const render = (address) => renderToString(
  <StaticRouter location={address}>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StaticRouter>,
).replace(/^(<link rel="preload"[^>]*>)+/, '') // Pictures further down the page can wait.
