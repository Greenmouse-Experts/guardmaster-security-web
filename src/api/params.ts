/** Strip empty values so URLs and Axios query strings stay clean. */
export function cleanParams(params: object): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(params).filter(([, value]) => {
      if (value === undefined || value === null || value === '') return false
      if (Array.isArray(value) && value.length === 0) return false
      return true
    }),
  )
}

export interface NormalizedList<T> {
  items: T[]
  page?: number
  limit?: number
  totalItems?: number
  totalPages?: number
}

/**
 * List unwrapping for the probed envelopes (2026-12-21):
 * - Public lists are bare arrays (`GET /public/services` → `[ ... ]`).
 * - Authenticated paginated lists are `{ items, meta: { page, limit, total, totalPages } }`
 *   (probed on `GET /client/requests?page=1&limit=20`).
 * Other common shapes are still accepted defensively for unprobed domains.
 */
export function unwrapList<T>(response: unknown): NormalizedList<T> {
  if (Array.isArray(response)) return { items: response as T[] }
  if (response && typeof response === 'object') {
    const r = response as Record<string, unknown>
    const arr = (r.items ?? r.data ?? r.results ?? r.content) as T[] | undefined
    if (Array.isArray(arr)) {
      const meta = (r.meta ?? {}) as Record<string, unknown>
      const num = (v: unknown) => (typeof v === 'number' ? v : undefined)
      return {
        items: arr,
        page: num(meta.page) ?? num(r.page),
        limit: num(meta.limit) ?? num(r.limit),
        totalItems: num(meta.total) ?? num(r.totalItems) ?? num(r.total),
        totalPages: num(meta.totalPages),
      }
    }
  }
  return { items: [] }
}
