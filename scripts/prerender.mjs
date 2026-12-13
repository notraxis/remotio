import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { routes, siteUrl } from './routes.mjs'

const projectRoot = fileURLToPath(new URL('..', import.meta.url))
const distDir = join(projectRoot, 'dist')
const ssrDir = join(projectRoot, '.ssr')

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function resolveUrl(path) {
  const normalized = path === '/' ? '/' : path.replace(/\/$/, '')
  return `${siteUrl}${normalized}`
}

function stripManagedHead(template) {
  return template
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name="description"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="robots"[^>]*>\s*/gi, '')
    .replace(/<meta\s+property="og:[^"]*"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '')
}

function buildHead({ title, description, url, image, siteName, noindex, brandFirst }) {
  const pageTitle = escapeHtml(
    brandFirst ? `${siteName} | ${title}` : `${title} | ${siteName}`,
  )
  return [
    `<title>${pageTitle}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta name="robots" content="${noindex ? 'noindex,follow' : 'index,follow'}" />`,
    noindex ? '' : `<link rel="canonical" href="${escapeHtml(url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(siteName)}" />`,
    `<meta property="og:locale" content="de_DE" />`,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    `<meta property="og:title" content="${pageTitle}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${pageTitle}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${pageTitle}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
  ]
    .filter(Boolean)
    .join('\n    ')
}

function injectHead(template, head) {
  return template.replace('</head>', `    ${head}\n  </head>`)
}

function injectRoot(template, html) {
  return template.replace(
    /<div id="root">\s*<\/div>/,
    `<div id="root">${html}</div>`,
  )
}

const ssrFiles = await readdir(ssrDir)
const entryFile = ssrFiles.find(
  (file) => file.startsWith('entry-server') && file.endsWith('.js'),
)

if (!entryFile) {
  throw new Error(`Kein SSR-Bundle in ${ssrDir} gefunden`)
}

const { render, getMeta, siteInfo } = await import(
  pathToFileURL(join(ssrDir, entryFile)).href
)

const template = stripManagedHead(
  await readFile(join(distDir, 'index.html'), 'utf8'),
)

async function writePage(path, { outputPath }) {
  const meta = getMeta(path)
  const url = resolveUrl(path)
  const head = buildHead({
    ...meta,
    url,
    image: siteInfo.image,
    siteName: siteInfo.name,
  })
  const html = render(path)
  const page = injectRoot(injectHead(template, head), html)
  const targetDir = outputPath === null ? distDir : join(distDir, outputPath)
  await mkdir(targetDir, { recursive: true })
  await writeFile(join(targetDir, 'index.html'), page, 'utf8')
  console.log(`prerendered ${path}`)
}

for (const route of routes) {
  await writePage(route, { outputPath: route === '/' ? null : route })
}

const notFoundMeta = getMeta('/404')
const notFoundPage = injectRoot(
  injectHead(
    template,
    buildHead({
      ...notFoundMeta,
      url: resolveUrl('/404'),
      image: siteInfo.image,
      siteName: siteInfo.name,
      noindex: true,
    }),
  ),
  render('/404'),
)
await writeFile(join(distDir, '404.html'), notFoundPage, 'utf8')
console.log('prerendered /404')

const today = new Date().toISOString().slice(0, 10)
const entries = routes
  .map((route) => {
    const loc = resolveUrl(route)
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
