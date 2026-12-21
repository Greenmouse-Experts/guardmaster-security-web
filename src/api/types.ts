/**
 * Shared API types, probed against the live backend on 2026-12-21
 * (docs/api/README.md): authenticated lists use `{ items, meta }`, public
 * lists are bare arrays — both normalized by `unwrapList` in `../params`.
 */
export interface ApiEntity {
  id: string
  [key: string]: unknown
}

export interface PaginatedResponse<T> {
  items?: T[]
  data?: T[]
  results?: T[]
  content?: T[]
  meta?: {
    page?: number
    limit?: number
    total?: number
    totalPages?: number
  }
  page?: number
  limit?: number
  totalItems?: number
  total?: number
  totalPages?: number
  [key: string]: unknown
}

export interface MutationResponse {
  message?: string
  [key: string]: unknown
}

/** Base search shape shared by list endpoints (page/limit per Postman). */
export interface BaseSearch {
  page?: number
  limit?: number
  search?: string
  status?: string
}
