// Runs after `vite build`. Saves every page, in both languages, as a ready HTML file,
// so search engines can read it straight away. Also writes the site map.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { createServer } from 'vite'

const OUT = 'dist'
const vite = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true, hmr: false, ws: false, watch: null } })

try {
  const { headTags, localPath, pages, render, robots, sitemap } = await vite.ssrLoadModule('/src/prerender.jsx')
  const template = await readFile(join(OUT, 'index.html'), 'utf8')

  const save = async (file, address, page, lang) => {
    const values = { '<!--head-->': headTags(page, lang), '<!--page-->': render(address), '<html lang="en" dir="ltr">': `<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">` }
    let html = template
    for (const [mark, value] of Object.entries(values)) {
      if (!html.includes(mark)) throw new Error(`index.html has no ${mark}`)
      html = html.replace(mark, () => value)
    }
    await mkdir(dirname(join(OUT, file)), { recursive: true })
    await writeFile(join(OUT, file), html)
    console.log(`${OUT}/${file}`)
  }

  for (const [page, to] of Object.entries(pages)) {
    for (const lang of ['en', 'ar']) {
      const address = localPath(to, lang)
      await save(address === '/' ? 'index.html' : `${address.slice(1)}.html`, address, page, lang)
    }
  }
  await save('404.html', '/404', 'notFound', 'en') // The host shows it for wrong addresses.
  await writeFile(join(OUT, 'sitemap.xml'), sitemap())
  await writeFile(join(OUT, 'robots.txt'), robots())
} finally {
  await vite.close()
}
