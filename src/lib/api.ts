// Backwards-compatible re-export. The API layer now lives in `src/api/`
// (see docs/api/README.md); this module existed before that move.
export { api, apiClient, createApiClient } from '#/api/client'
export { extractMessage } from '#/api/extract-message'
export { cleanParams } from '#/api/params'

import { extractMessage } from '#/api/extract-message'

/** @deprecated Use `extractMessage(error).message` from `#/api/extract-message`. */
export function getApiErrorMessage(error: unknown): string {
  return extractMessage(error).message
}
