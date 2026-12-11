import type { Branch } from '@/types/content'

/** Coordinates as "lat,lng" when set, otherwise the text search query */
function location(branch: Branch): string {
  return branch.coordinates ? `${branch.coordinates.lat},${branch.coordinates.lng}` : branch.mapQuery
}

const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY?.trim() || undefined

/** True when a Maps key is configured (Frontend/.env.local). Without one, maps fall back to a link. */
export const hasMapsKey = Boolean(apiKey)

/** Maps Embed API "place" URL for a branch, or undefined when no key is configured. */
export function mapEmbedUrl(branch: Branch): string | undefined {
  if (!apiKey) return undefined
  const q = branch.placeId ? `place_id:${branch.placeId}` : location(branch)
  const params = new URLSearchParams({ key: apiKey, q, zoom: '16' })
  return `https://www.google.com/maps/embed/v1/place?${params}`
}

/** Google Maps directions to a branch (from the visitor's current location). Needs no key. */
export function directionsUrl(branch: Branch): string {
  const params = new URLSearchParams({ api: '1', destination: location(branch) })
  if (branch.placeId) params.set('destination_place_id', branch.placeId)
  return `https://www.google.com/maps/dir/?${params}`
}

/**
 * "Write a review" on Google for a branch: Google's write-a-review form when a Place ID is set,
 * else the branch's own Maps listing on its reviews tab (`reviewLink`), else a Maps search.
 */
export function reviewUrl(branch: Branch): string {
  if (branch.placeId) return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(branch.placeId)}`
  return branch.reviewLink ?? mapSearchUrl(branch)
}

/** Opens the branch on Google Maps. Needs no key. */
export function mapSearchUrl(branch: Branch): string {
  const params = new URLSearchParams({ api: '1', query: location(branch) })
  if (branch.placeId) params.set('query_place_id', branch.placeId)
  return `https://www.google.com/maps/search/?${params}`
}
