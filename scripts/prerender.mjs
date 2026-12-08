import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { mkdir, writeFile } from 'node:fs/promises'
import { preview } from 'vite'
import puppeteer from 'puppeteer'
import { routes, siteUrl } from './routes.mjs'

const projectRoot = fileURLToPath(new URL('..', import.meta.url))
const distDir = join(projectRoot, 'dist')
const port = 4173
const baseUrl = `http://127.0.0.1:${port}`

const server = await preview({
  root: projectRoot,
  preview: { port, strictPort: true, host: '127.0.0.1' },
})

const browser = await puppeteer.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
})

try {
  const page = await browser.newPage()
  page.setDefaultNavigationTimeout(60000)

  for (const route of routes) {
    await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle0' })
    await page.waitForSelector('#main-content h1', { timeout: 60000 })
    await new Promise((resolve) => setTimeout(resolve, 200))

    const html = await page.content()
    const targetDir = route === '/' ? distDir : join(distDir, route)

    await mkdir(targetDir, { recursive: true })
    await writeFile(join(targetDir, 'index.html'), html, 'utf8')
    console.log(`prerendered ${route}`)
  }
} finally {
  await browser.close()
  await new Promise((resolve) => server.httpServer.close(resolve))
}

const today = new Date().toISOString().slice(0, 10)
const entries = routes
  .map((route) => {
    const loc = route === '/' ? `${siteUrl}/` : `${siteUrl}${route}`
    const priority = route === '/' ? '1.0' : '0.8'
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      '    <changefreq>monthly</changefreq>',
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n')
  })
  .join('\n')

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  entries,
  '</urlset>',
  '',
].join('\n')

await writeFile(join(distDir, 'sitemap.xml'), sitemap, 'utf8')
console.log('wrote sitemap.xml')
