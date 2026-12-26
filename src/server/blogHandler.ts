// Vercel function for /blog, /blog/<slug> and /sitemap.xml. These follow the CMS, so approved
// posts appear on their scheduled date without a redeploy. Responses are cached for 5 minutes.
import type { IncomingMessage, ServerResponse } from 'node:http'
import { fetchPost, fetchPosts } from '../lib/posts'
import { pageMeta, pages, postMeta, notFoundMeta, SITE } from '../seo'
import { renderPage, shell } from './render'

const FRESH = 'public, max-age=0, s-maxage=300, stale-while-revalidate=600'

const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

async function sitemap() {
  const posts = await fetchPosts()
  const day = (iso?: string) => iso?.slice(0, 10)
  const latest = posts.map((p) => day(p.publishedAt) ?? '').sort().pop()
  const urls = [
    ...Object.entries(pages)
      .filter(([, page]) => !page.hidden)
      .map(([path, page]) => ({ loc: SITE + path, lastmod: path === '/blog' && latest ? latest : page.updated })),
    ...posts.map((p) => ({
      loc: `${SITE}/blog/${encodeURIComponent(p.slug.current)}`,
      // A post approved ahead of time was last edited before it went live.
      lastmod: [day(p.publishedAt), day(p._updatedAt)].filter(Boolean).sort().pop(),
    })),
  ]
  const body = urls.map((u) => `  <url><loc>${xml(u.loc)}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
}

export function createHandler(template: string) {
  return async (req: IncomingMessage, res: ServerResponse) => {
    const url = new URL(req.url ?? '/', SITE)
    // The route passes the page in `p`; the path is the fallback.
    const path = url.searchParams.get('p') ?? url.pathname
    const send = (status: number, body: string, cache: string, type = 'text/html; charset=utf-8') => {
      res.statusCode = status
      res.setHeader('Content-Type', type)
      res.setHeader('Cache-Control', cache)
      res.end(body)
    }
    try {
      if (path === '/sitemap.xml') return send(200, await sitemap(), FRESH, 'application/xml; charset=utf-8')
      if (path === '/blog') {
        const posts = await fetchPosts()
        return send(200, renderPage(template, path, pageMeta(path), { posts }), FRESH)
      }
      const slug = decodeURIComponent(path.replace(/^\/blog\//, ''))
      const post = await fetchPost(slug)
      if (!post) return send(404, renderPage(template, path, notFoundMeta, { missingPost: slug }), 'public, max-age=0, s-maxage=60')
      return send(200, renderPage(template, path, postMeta(post), { post }), FRESH)
    } catch (err) {
      console.error(err)
      if (path === '/sitemap.xml') return send(503, 'Temporarily unavailable', 'no-store', 'text/plain')
      // CMS unreachable: tell crawlers to come back, and let the visitor's browser try for itself.
      res.setHeader('Retry-After', '300')
      return send(503, shell(template, { ...pageMeta('/blog'), canonical: undefined, jsonLd: undefined }), 'no-store')
    }
  }
}
