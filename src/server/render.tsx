// Turns a page into complete HTML. Used at build time for fixed pages and per request for the blog.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { AppRoutes } from '../AppRoutes'
import { InitialDataContext, type InitialData } from '../lib/initialData'
import { metaToHtml, type Meta } from '../seo'

export { pages, pageMeta, notFoundMeta, SITE } from '../seo'

/** `template` is the built index.html, with the `<!--seo-->` marker and an empty root. */
export function renderPage(template: string, path: string, meta: Meta, data: InitialData = {}): string {
  const body = renderToString(
    <StrictMode>
      <InitialDataContext.Provider value={data}>
        <StaticRouter location={path}>
          <AppRoutes />
        </StaticRouter>
      </InitialDataContext.Provider>
    </StrictMode>,
  )
  const json = Object.keys(data).length
    ? `<script id="initial-data" type="application/json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`
    : ''
  return shell(template, meta).replace('<div id="root"></div>', () => `<div id="root">${body}</div>${json}`)
}

/** The page with its head filled in but no body; the browser renders the rest. */
export const shell = (template: string, meta: Meta) => template.replace('<!--seo-->', () => metaToHtml(meta))
