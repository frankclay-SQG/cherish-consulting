// Public, read-only queries against the Sanity CDN. The dataset is public, so no token is sent.
const ENDPOINT = 'https://glm8iz92.apicdn.sanity.io/v2024-01-01/data/query/production'

export async function sanityQuery<T>(query: string, params: Record<string, string> = {}): Promise<T> {
  const search = new URLSearchParams({ query })
  for (const [key, value] of Object.entries(params)) search.set(`$${key}`, JSON.stringify(value))
  const res = await fetch(`${ENDPOINT}?${search}`)
  if (!res.ok) throw new Error(`Could not load content (${res.status})`)
  return ((await res.json()) as { result: T }).result
}
