// Titles, descriptions, canonical URLs, sharing tags and structured data for every page.
// Used by the build and the blog renderer (raw HTML) and by the browser (in-site navigation).
import { dotFaqs, supervisionFaqs, type Faq } from './app/content/faqs'
import type { Post } from './lib/posts'

export const SITE = 'https://www.cherishconsulting.com'
const NAME = 'Cherich Consulting'
const DOCTOR = 'Dr. Carol J. Cherich, PhD, LPC-MHSP, LADAC'
const SHARE_IMAGE = `${SITE}/images/share-card.jpg`
const BUSINESS_ID = `${SITE}/#business`
const PERSON_ID = `${SITE}/#dr-cherich`

export type Meta = {
  title: string
  description: string
  /** Omitted for pages that should not be indexed. */
  canonical?: string
  image?: string
  type?: 'website' | 'article'
  noindex?: boolean
  jsonLd?: object[]
}

const areaServed = [
  { '@type': 'State', name: 'Tennessee' },
  { '@type': 'State', name: 'Virginia' },
]

const business = {
  '@type': 'ProfessionalService',
  '@id': BUSINESS_ID,
  name: NAME,
  // The web address spells it "cherish"; this ties the two spellings together.
  alternateName: 'Cherish Consulting',
  url: `${SITE}/`,
  logo: `${SITE}/cherich-logo.png`,
  image: SHARE_IMAGE,
  telephone: '+1-301-956-3185',
  email: 'drcarol@cherishconsulting.com',
  description:
    'Veteran-owned mental health and wellness counseling practice offering VA claim evaluations, DOT SAP evaluations, clinical supervision and guided labyrinth walks.',
  areaServed,
  founder: { '@id': PERSON_ID },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: [
      ['VA claim mental health evaluations', '/veterans-evaluations'],
      ['DOT SAP evaluations', '/dot-evaluations'],
      ['Assessments and evaluations', '/assessments'],
      ['Clinical supervision', '/clinical-supervision'],
      ['Labyrinth walks and workshops', '/labyrinths'],
    ].map(([name, path]) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name, url: SITE + path },
    })),
  },
}

const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Dr. Carol J. Cherich',
  alternateName: 'Carol Cherich',
  honorificSuffix: 'PhD, LPC-MHSP, LADAC',
  jobTitle: 'Licensed Professional Counselor and DOT Substance Abuse Professional',
  url: `${SITE}/#about`,
  image: `${SITE}/images/cherich-portrait-800.jpg`,
  worksFor: { '@id': BUSINESS_ID },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Capella University' },
}

const service = (name: string, path: string, description: string) => ({
  '@type': 'Service',
  name,
  description,
  url: SITE + path,
  provider: { '@id': BUSINESS_ID },
  areaServed,
})

const faqPage = (faqs: Faq[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
})

type Page = { title: string; description: string; updated: string; service?: string; faqs?: Faq[]; hidden?: boolean }

/** Every fixed page. Change `updated` when a page's content changes; it feeds the sitemap. */
export const pages: Record<string, Page> = {
  '/': {
    title: 'VA Claim & DOT SAP Evaluations | Dr. Carol J. Cherich, PhD',
    description: `${DOCTOR}: independent VA claim and DOT SAP evaluations by telehealth in Tennessee and Virginia. Veteran-owned. Call 301-956-3185.`,
    updated: '2026-11-26',
  },
  '/veterans-evaluations': {
    title: 'VA Claim Mental Health Evaluations, TN & VA | Cherich Consulting',
    description:
      'Independent mental health evaluations, nexus letters and medical opinions for VA disability claims, by telehealth in Tennessee and Virginia.',
    updated: '2026-11-26',
    service: 'VA claim mental health evaluations',
  },
  '/dot-evaluations': {
    title: 'DOT SAP Evaluations for CDL Drivers | Cherich Consulting',
    description:
      'DOT-qualified SAP evaluations for CDL drivers in Tennessee and Virginia, in person or remote, with Clearinghouse reporting. Call 301-956-3185 to schedule.',
    updated: '2026-12-26',
    service: 'DOT SAP evaluations',
    faqs: dotFaqs,
  },
  '/labyrinths': {
    title: 'Labyrinth Walks & Free Printables | Dr. Carol J. Cherich',
    description:
      'Learn to walk a labyrinth with Dr. Carol J. Cherich: seven guided movements, free printable finger labyrinths, videos, and group walks and workshops.',
    updated: '2026-11-26',
    service: 'Labyrinth walks and workshops',
  },
  '/assessments': {
    title: 'Mental Health Assessments, TN & VA | Cherich Consulting',
    description:
      'One-time clinical assessments for legal, employment, veterans and mental health purposes in Tennessee and Virginia. Call Dr. Cherich at 301-956-3185.',
    updated: '2026-11-26',
    service: 'Assessments and evaluations',
  },
  '/clinical-supervision': {
    title: 'LPC Clinical Supervision, TN & VA | Cherich Consulting',
    description:
      'Individual and group clinical supervision for counseling interns and LPC candidates in Tennessee and Virginia, in person or by telehealth. Apply online.',
    updated: '2026-11-26',
    service: 'Clinical supervision',
    faqs: supervisionFaqs,
  },
  '/books': {
    title: 'Books by Dr. Carol J. Cherich | Cherich Consulting',
    description:
      'Books and e-books by Dr. Carol J. Cherich on stress management, addiction recovery, chair yoga and breast cancer support, all available on Amazon.',
    updated: '2026-06-20',
  },
  '/blog': {
    title: 'Mental Health & Wellness Blog | Cherich Consulting',
    description: `Articles on mental health, veterans' evaluations, the DOT SAP process and labyrinth walking, written by ${DOCTOR}.`,
    updated: '2026-11-26',
  },
  '/tos': {
    title: 'Terms of Service | Cherich Consulting',
    description: 'Terms of service for the Cherich Consulting website.',
    updated: '2026-11-26',
  },
  '/privacy': {
    title: 'Privacy Policy | Cherich Consulting',
    description: 'How Cherich Consulting collects, uses and protects information submitted through this website.',
    updated: '2026-11-26',
  },
  // Not linked from the site. Reachable by direct link, but kept out of search until Dr. Cherich confirms them.
  '/esa': {
    title: 'Emotional Support Animal Letters | Cherich Consulting',
    description: 'Emotional support animal evaluations and letters.',
    updated: '2026-11-26',
    hidden: true,
  },
  '/resources': {
    title: 'Resources & Guides | Cherich Consulting',
    description: 'Guides from Dr. Carol J. Cherich.',
    updated: '2026-11-26',
    hidden: true,
  },
}

export const notFoundMeta: Meta = {
  title: 'Page Not Found | Cherich Consulting',
  description: 'That page could not be found.',
  noindex: true,
}

/** Meta for a fixed page, or the not-found meta for anything unknown. */
export function pageMeta(path: string): Meta {
  const page = pages[path]
  if (!page) return notFoundMeta
  const { title, description, hidden } = page
  if (hidden) return { title, description, noindex: true }
  const jsonLd: object[] = [business, person]
  if (path === '/') jsonLd.push({ '@type': 'WebSite', name: NAME, url: `${SITE}/`, publisher: { '@id': BUSINESS_ID } })
  if (page.service) jsonLd.push(service(page.service, path, description))
  if (page.faqs) jsonLd.push(faqPage(page.faqs))
  return { title, description, canonical: SITE + path, jsonLd }
}

export function postMeta(post: Post): Meta {
  const canonical = `${SITE}/blog/${post.slug.current}`
  const source = post.mainImage?.asset?.url
  const image = source ? `${source}?w=1200&h=630&fit=crop&fm=jpg` : SHARE_IMAGE
  const description = post.excerpt || `${post.title}, from the ${NAME} blog.`
  return {
    title: `${post.title} | ${NAME}`,
    description,
    canonical,
    image,
    type: 'article',
    jsonLd: [
      business,
      person,
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description,
        image,
        url: canonical,
        mainEntityOfPage: canonical,
        datePublished: post.publishedAt,
        dateModified: post._updatedAt ?? post.publishedAt,
        author: { '@id': PERSON_ID },
        publisher: { '@id': BUSINESS_ID },
      },
    ],
  }
}

type Tag = { tag: 'meta' | 'link'; attrs: Record<string, string> }

function tags(meta: Meta): Tag[] {
  const m = (key: 'name' | 'property', k: string, content: string): Tag => ({ tag: 'meta', attrs: { [key]: k, content } })
  const list = [m('name', 'description', meta.description)]
  if (meta.noindex) list.push(m('name', 'robots', 'noindex'))
  if (meta.canonical) {
    const image = meta.image ?? SHARE_IMAGE
    list.push(
      { tag: 'link', attrs: { rel: 'canonical', href: meta.canonical } },
      m('property', 'og:site_name', NAME),
      m('property', 'og:type', meta.type ?? 'website'),
      m('property', 'og:title', meta.title),
      m('property', 'og:description', meta.description),
      m('property', 'og:url', meta.canonical),
      m('property', 'og:image', image),
      m('property', 'og:image:width', '1200'),
      m('property', 'og:image:height', '630'),
      m('name', 'twitter:card', 'summary_large_image'),
    )
  }
  return list
}

const jsonLdText = (meta: Meta) =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': meta.jsonLd }).replace(/</g, '\\u003c')

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Head markup for server-rendered HTML. `data-seo` marks tags the browser replaces on navigation. */
export function metaToHtml(meta: Meta): string {
  const lines = [`<title>${escapeHtml(meta.title)}</title>`]
  for (const { tag, attrs } of tags(meta)) {
    lines.push(`<${tag} data-seo ${Object.entries(attrs).map(([k, v]) => `${k}="${escapeHtml(v)}"`).join(' ')} />`)
  }
  if (meta.jsonLd) lines.push(`<script data-seo type="application/ld+json">${jsonLdText(meta)}</script>`)
  return lines.join('\n    ')
}

/** Updates the document head in the browser when the visitor moves between pages. */
export function applyMeta(meta: Meta) {
  document.title = meta.title
  document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove())
  for (const { tag, attrs } of tags(meta)) {
    const el = document.createElement(tag)
    el.setAttribute('data-seo', '')
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
    document.head.append(el)
  }
  if (meta.jsonLd) {
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.setAttribute('data-seo', '')
    el.textContent = jsonLdText(meta)
    document.head.append(el)
  }
}
