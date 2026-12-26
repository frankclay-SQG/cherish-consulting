// Runs after both Vite builds. Pre-renders the fixed pages and lays everything out in Vercel's
// Build Output format (.vercel/output), including the function that renders the blog.
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const OUT = '.vercel/output'
const STATIC = `${OUT}/static`
const FUNC = `${OUT}/functions/render.func`

const { renderPage, shell, pageMeta, pages, notFoundMeta } = await import(pathToFileURL('dist-server/render.js').href)

await rm(OUT, { recursive: true, force: true })
await cp('dist', STATIC, { recursive: true })
await mkdir(FUNC, { recursive: true })

const template = await readFile('dist/index.html', 'utf8')
for (const marker of ['<!--seo-->', '<div id="root"></div>']) {
  if (template.split(marker).length !== 2) throw new Error(`index.html must contain ${marker} exactly once`)
}

const overrides = {}
for (const path of Object.keys(pages)) {
  if (path === '/blog') continue // rendered per request
  const file = path === '/' ? 'index.html' : `${path.slice(1)}.html`
  const html = renderPage(template, path, pageMeta(path))
  if (!html.includes('<h1')) throw new Error(`${path} rendered without a heading`)
  await writeFile(`${STATIC}/${file}`, html)
  if (path !== '/') overrides[file] = { path: path.slice(1), contentType: 'text/html; charset=utf-8' }
}
await writeFile(`${STATIC}/404.html`, renderPage(template, '/404', notFoundMeta))
await writeFile(
  `${STATIC}/studio.html`,
  shell(template, { title: 'Blog Review | Cherich Consulting', description: 'Staff only.', noindex: true }),
)

await cp('dist-server/blogHandler.js', `${FUNC}/handler.mjs`)
await writeFile(
  `${FUNC}/index.mjs`,
  `import { createHandler } from './handler.mjs'\nexport default createHandler(${JSON.stringify(template)})\n`,
)
await writeFile(
  `${FUNC}/.vc-config.json`,
  JSON.stringify({ runtime: 'nodejs22.x', handler: 'index.mjs', launcherType: 'Nodejs', shouldAddHelpers: false, maxDuration: 15 }),
)

const redirect = (src, Location, extra = {}) => ({ src, headers: { Location }, status: 308, ...extra })
await writeFile(
  `${OUT}/config.json`,
  JSON.stringify(
    {
      version: 3,
      routes: [
        // The practice is "Cherich"; the main domain is spelled "cherish". Send one to the other.
        redirect('^/(.*)$', 'https://www.cherishconsulting.com/$1', {
          has: [{ type: 'host', value: '(?:www\\.)?cherichconsulting\\.com' }],
        }),
        redirect('^/admin(?:/.*)?$', '/'),
        redirect('^/contact/?$', '/#contact'),
        redirect('^/(.+)/$', '/$1'),
        { src: '^/assets/.*$', headers: { 'Cache-Control': 'public, max-age=31536000, immutable' }, continue: true },
        { handle: 'filesystem' },
        { src: '^(/blog|/sitemap\\.xml)$', dest: '/render?p=$1' },
        { src: '^(/blog/[^/]+)$', dest: '/render?p=$1' },
        { src: '^/studio(?:/.*)?$', dest: '/studio.html' },
        { handle: 'error' },
        { src: '^/.*$', status: 404, dest: '/404.html' },
      ],
      overrides,
    },
    null,
    2,
  ),
)
console.log(`Pre-rendered ${Object.keys(overrides).length + 1} pages into ${OUT}`)
