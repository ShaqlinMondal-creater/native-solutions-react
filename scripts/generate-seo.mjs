import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const root = resolve(fileURLToPath(new URL('..', import.meta.url)))
const dist = resolve(root, 'dist')
const startMarker = '<!-- NATIVE_SEO_START -->'
const endMarker = '<!-- NATIVE_SEO_END -->'
const includeSitemap = process.argv.includes('--sitemap')

const server = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
})

try {
  const seo = await server.ssrLoadModule('/src/data/seo.ts')
  const template = await readFile(resolve(dist, 'index.html'), 'utf8')
  const start = template.indexOf(startMarker)
  const end = template.indexOf(endMarker, start)
  if (start < 0 || end < 0) {
    throw new Error('The built index.html is missing the SEO head markers.')
  }

  const routes = seo.getPublicSeoPaths()
  const siteUrl = seo.getSiteUrl(process.env.VITE_SITE_URL)
  for (const route of routes) {
    const metadata = seo.getSeoMetadata(route, siteUrl)
    const html = `${template.slice(0, start + startMarker.length)}\n    ${seo.renderSeoHead(metadata)}\n    ${template.slice(end)}`
    const routeDirectory = route === '/'
      ? dist
      : resolve(dist, ...route.slice(1).split('/'))
    await mkdir(routeDirectory, { recursive: true })
    await writeFile(resolve(routeDirectory, 'index.html'), html, 'utf8')
    if (route !== '/') {
      const flatHtmlPath = resolve(dist, `${route.slice(1)}.html`)
      await mkdir(dirname(flatHtmlPath), { recursive: true })
      await writeFile(flatHtmlPath, html, 'utf8')
    }
  }

  if (includeSitemap) {
    const entries = routes.map((route) => {
      const location = seo.getSeoMetadata(route, siteUrl).canonical
      return `  <url><loc>${location.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</loc></url>`
    })
    const sitemap = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...entries,
      '</urlset>',
      '',
    ].join('\n')
    await writeFile(resolve(dist, 'sitemap.xml'), sitemap, 'utf8')
  }

  console.log(`Generated route metadata for ${routes.length} published pages${includeSitemap ? ' and dist/sitemap.xml' : ''}.`)
} finally {
  await server.close()
}
