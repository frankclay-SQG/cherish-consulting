import { sanityQuery } from './sanity'

export interface PostSummary {
  _id: string
  title: string
  slug: { current: string }
  excerpt?: string
  publishedAt?: string
  _updatedAt?: string
  mainImage?: { asset?: { url: string }; alt?: string }
  categories?: { title: string }[]
}

export interface Post extends PostSummary {
  body?: unknown[]
  author?: { name: string }
}

// `publishedAt <= now()` keeps scheduled posts hidden until their date, with no redeploy needed.
// Draft copies are excluded explicitly.
const LIVE = `_type == "post" && defined(slug.current) && publishedAt <= now() && !(_id in path("drafts.**"))`

const SUMMARY = `_id, title, slug, excerpt, publishedAt, _updatedAt,
  "mainImage": mainImage { "asset": asset->{ url }, alt },
  "categories": categories[]->{ title }`

export const fetchPosts = () =>
  sanityQuery<PostSummary[]>(`*[${LIVE}] | order(publishedAt desc) { ${SUMMARY} }`)

export const fetchPost = (slug: string) =>
  sanityQuery<Post | null>(`*[${LIVE} && slug.current == $slug][0] { ${SUMMARY}, body, "author": author->{ name } }`, { slug })
